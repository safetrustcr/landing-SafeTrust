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
const listeners = new Set<() => void>();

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

function updateWalletState(nextState: WalletState) {
  if (
    walletState.status === nextState.status &&
    walletState.address === nextState.address &&
    walletState.network === nextState.network &&
    walletState.error === nextState.error
  ) {
    return;
  }

  walletState = connectRequestPending && nextState.status !== "connecting"
    ? { ...nextState, status: "connecting" }
    : nextState;
  listeners.forEach((listener) => listener());
}

async function refreshWallet() {
  try {
    const { isConnected, error: connectionError } = await freighter.isConnected();
    if (connectionError) {
      updateWalletState({
        status: "idle",
        address: null,
        network: null,
        error: getErrorMessage(connectionError),
      });
      return;
    }

    if (!isConnected) {
      updateWalletState({ status: "unavailable", address: null, network: null, error: null });
      return;
    }

    const { address, error: addressError } = await freighter.getAddress();
    if (addressError) {
      updateWalletState({
        status: "idle",
        address: null,
        network: null,
        error: getErrorMessage(addressError),
      });
      return;
    }

    const network = address ? await readNetwork() : null;

    updateWalletState({
      status: address ? "connected" : "idle",
      address: address || null,
      network,
      error: null,
    });
  } catch (refreshError) {
    updateWalletState({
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
      if (watchError) {
        updateWalletState({
          status: "idle",
          address: null,
          network: null,
          error: getErrorMessage(watchError),
        });
        return;
      }

      updateWalletState({
        status: address ? "connected" : "idle",
        address: address || null,
        network: address ? network ?? null : null,
        error: null,
      });
    });

    if (error) {
      walletWatcher.stop();
      walletWatcher = null;
      updateWalletState({
        status: "idle",
        address: null,
        network: null,
        error: getErrorMessage(error),
      });
    }
  } catch (watchError) {
    walletWatcher?.stop();
    walletWatcher = null;
    updateWalletState({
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
  updateWalletState({ ...walletState, status: "connecting", error: null });

  try {
    const { isConnected, error: connectionError } = await freighter.isConnected();
    if (connectionError) {
      throw connectionError;
    }
    if (!isConnected) {
      connectRequestPending = false;
      updateWalletState({ status: "unavailable", address: null, network: null, error: null });
      track("wallet_unavailable");
      return;
    }

    const { address, error: accessError } = await freighter.requestAccess();
    if (accessError) {
      throw accessError;
    }
    if (!address) {
      connectRequestPending = false;
      updateWalletState({
        status: "idle",
        address: null,
        network: null,
        error: "Freighter did not return a wallet address. Please try again.",
      });
      return;
    }

    const network = await readNetwork();
    connectRequestPending = false;
    updateWalletState({ status: "connected", address, network, error: null });
    track("wallet_connect_success");
  } catch (connectionFailure) {
    connectRequestPending = false;
    updateWalletState({
      status: "idle",
      address: null,
      network: null,
      error: getErrorMessage(connectionFailure),
    });
  } finally {
    connectRequestPending = false;
  }
}

export default function useFreighter() {
  const state = useSyncExternalStore(subscribe, getSnapshot, () => initialState);
  return { ...state, connect };
}
