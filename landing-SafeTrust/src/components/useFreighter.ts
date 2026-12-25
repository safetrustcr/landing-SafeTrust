import freighter from "@stellar/freighter-api";
import { useSyncExternalStore } from "react";
import { track } from "../lib/analytics";

type WalletStatus = "idle" | "connecting" | "connected" | "unavailable";

interface WalletState {
  status: WalletStatus;
  address: string | null;
  network: string | null; // e.g. "TESTNET", "PUBLIC"
  error: string | null;
}

const initialState: WalletState = {
  status: "idle",
  address: null,
  network: null,
  error: null,
};

let walletState = initialState;
let walletWatcher: InstanceType<typeof freighter.WatchWalletChanges> | null = null;
let connectRequestPending = false;
let walletVersion = 0;
let latestRefreshId = 0;
let deferredWatchState: WalletState | null = null;
const listeners = new Set<() => void>();

function getDeferredWatchState(): WalletState | null {
  return deferredWatchState;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return "Could not connect to Freighter. Please try again.";
}

async function readNetwork(): Promise<string | null> {
  try {
    const { network, error } = await freighter.getNetwork();
    return error ? null : network ?? null;
  } catch {
    return null;
  }
}

function applyWalletState(nextState: WalletState) {
  const resolvedState =
    connectRequestPending && nextState.status !== "connecting"
      ? { ...nextState, status: "connecting" as const }
      : nextState;

  if (
    walletState.status === resolvedState.status &&
    walletState.address === resolvedState.address &&
    walletState.network === resolvedState.network &&
    walletState.error === resolvedState.error
  ) {
    return;
  }

  walletState = resolvedState;
  listeners.forEach((listener) => listener());
}

function commitWalletState(nextState: WalletState) {
  walletVersion += 1;
  applyWalletState(nextState);
}

async function refreshWallet() {
  if (connectRequestPending) return;
  const refreshId = ++latestRefreshId;
  const versionAtStart = walletVersion;
  const isCurrent = () =>
    !connectRequestPending &&
    refreshId === latestRefreshId &&
    walletVersion === versionAtStart;

  try {
    const { isConnected, error: connectionError } = await freighter.isConnected();
    if (!isCurrent()) return;
    if (connectionError) {
      commitWalletState({
        status: "idle",
        address: null,
        network: null,
        error: getErrorMessage(connectionError),
      });
      return;
    }

    if (!isConnected) {
      commitWalletState({ status: "unavailable", address: null, network: null, error: null });
      return;
    }

    const { address, error: addressError } = await freighter.getAddress();
    if (!isCurrent()) return;
    if (addressError) {
      commitWalletState({
        status: "idle",
        address: null,
        network: null,
        error: getErrorMessage(addressError),
      });
      return;
    }

    const network = address ? await readNetwork() : null;
    if (!isCurrent()) return;

    commitWalletState({
      status: address ? "connected" : "idle",
      address: address || null,
      network,
      error: null,
    });
  } catch (refreshError) {
    if (!isCurrent()) return;
    commitWalletState({
      status: "idle",
      address: null,
      network: null,
      error: getErrorMessage(refreshError),
    });
  }
}

function startWalletMonitoring() {
  try {
    walletWatcher = new freighter.WatchWalletChanges();
    const { error } = walletWatcher.watch(({ address, network, error: watchError }) => {
      const nextState: WalletState = watchError
        ? {
            status: "idle",
            address: null,
            network: null,
            error: getErrorMessage(watchError),
          }
        : {
            status: address ? "connected" : "idle",
            address: address || null,
            network: address ? network ?? null : null,
            error: null,
          };

      latestRefreshId += 1;
      if (connectRequestPending) {
        deferredWatchState = nextState;
      }
      commitWalletState(nextState);
    });

    if (error) {
      walletWatcher.stop();
      walletWatcher = null;
      latestRefreshId += 1;
      commitWalletState({
        status: "idle",
        address: null,
        network: null,
        error: getErrorMessage(error),
      });
    }
  } catch (watchError) {
    walletWatcher?.stop();
    walletWatcher = null;
    latestRefreshId += 1;
    commitWalletState({
      status: "idle",
      address: null,
      network: null,
      error: getErrorMessage(watchError),
    });
  }

  window.addEventListener("focus", refreshWallet);
  void refreshWallet();
}

function stopWalletMonitoring() {
  walletWatcher?.stop();
  walletWatcher = null;
  window.removeEventListener("focus", refreshWallet);
  latestRefreshId += 1;
  walletVersion += 1;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) startWalletMonitoring();

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stopWalletMonitoring();
  };
}

function getSnapshot() {
  return walletState;
}

async function connect() {
  if (connectRequestPending) return;

  track("wallet_connect_start");
  connectRequestPending = true;
  deferredWatchState = null;
  latestRefreshId += 1;
  const versionAtStart = walletVersion;
  applyWalletState({ ...walletState, status: "connecting", error: null });

  const settleStaleConnect = (expectedVersion: number): boolean => {
    if (walletVersion === expectedVersion) return false;
    connectRequestPending = false;
    const newerState = deferredWatchState;
    deferredWatchState = null;
    if (newerState) {
      applyWalletState(newerState);
    } else if (walletState.status === "connecting") {
      applyWalletState({
        ...walletState,
        status: walletState.address ? "connected" : "idle",
      });
    }
    return true;
  };

  try {
    const { isConnected, error: connectionError } = await freighter.isConnected();
    if (settleStaleConnect(versionAtStart)) return;
    if (connectionError) {
      throw connectionError;
    }
    if (!isConnected) {
      connectRequestPending = false;
      commitWalletState({ status: "unavailable", address: null, network: null, error: null });
      track("wallet_unavailable");
      return;
    }

    const { address, error: accessError } = await freighter.requestAccess();
    if (walletVersion !== versionAtStart && getDeferredWatchState()?.address) {
      settleStaleConnect(versionAtStart);
      track("wallet_connect_success");
      return;
    }
    if (accessError) {
      throw accessError;
    }
    if (!address) {
      connectRequestPending = false;
      commitWalletState({
        status: "idle",
        address: null,
        network: null,
        error: "Freighter did not return a wallet address. Please try again.",
      });
      return;
    }

    const versionAfterAccess = walletVersion;
    const network = await readNetwork();
    if (settleStaleConnect(versionAfterAccess)) {
      if (walletState.status === "connected" && walletState.address) {
        track("wallet_connect_success");
      }
      return;
    }

    connectRequestPending = false;
    commitWalletState({ status: "connected", address, network, error: null });
    track("wallet_connect_success");
  } catch (connectionFailure) {
    if (settleStaleConnect(versionAtStart)) return;
    connectRequestPending = false;
    commitWalletState({
      status: "idle",
      address: null,
      network: null,
      error: getErrorMessage(connectionFailure),
    });
  } finally {
    connectRequestPending = false;
    deferredWatchState = null;
  }
}

export default function useFreighter() {
  const state = useSyncExternalStore(subscribe, getSnapshot, () => initialState);
  return { ...state, connect };
}
