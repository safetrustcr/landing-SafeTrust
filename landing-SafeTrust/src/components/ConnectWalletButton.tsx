import { useEffect, useRef, useState } from "react";
import { ArrowRight, Lock, Wallet } from "lucide-react";
import useFreighter from "./useFreighter";
import WalletGuide from "./WalletGuide";
import { track } from "../lib/analytics";
import { decorateAppLinks } from "../lib/appLinks";
import { appCopy as appStrings, type AppCopy } from "../i18n/app";
import en from "../i18n/en";

type WalletCopy = typeof en.wallet;
type GuideCopy = typeof en.walletGuide;
type FundResult = "funded" | "alreadyFunded" | "error";
type FundStatus = "idle" | "sending" | FundResult;

interface ConnectWalletButtonProps {
  buttonClassName: string;
  controlClassName?: string;
  icon?: "lock" | "wallet" | "none";
  installClassName?: string;
  errorClassName?: string;
  label?: string;
  copy?: WalletCopy;
  guideCopy?: GuideCopy;
  appCopy?: AppCopy;
  continueHref?: string;
}

function shortenAddress(address: string): string {
  return address.length > 10
    ? `${address.slice(0, 4)}…${address.slice(-3)}`
    : address;
}

function isAlreadyFundedResponse(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const record = body as {
    detail?: unknown;
    extras?: { result_codes?: { operations?: unknown } };
  };
  const ops = record.extras?.result_codes?.operations;
  if (Array.isArray(ops) && ops.includes("op_already_exists")) {
    return true;
  }
  if (typeof record.detail === "string") {
    const detail = record.detail.toLowerCase();
    if (
      detail.includes("op_already_exists") ||
      detail.includes("createaccountalreadyexist") ||
      detail.includes("already exist")
    ) {
      return true;
    }
  }
  return false;
}

async function fundWithFriendbot(address: string, signal?: AbortSignal): Promise<FundResult> {
  const res = await fetch(
    `https://friendbot.stellar.org/?addr=${encodeURIComponent(address)}`,
    { signal },
  );
  if (res.ok) return "funded";

  if (res.status === 400) {
    try {
      const body: unknown = await res.json();
      if (isAlreadyFundedResponse(body)) return "alreadyFunded";
    } catch {
      /* non-JSON 400 body: treat as a retryable failure */
    }
  }

  return "error";
}

export default function ConnectWalletButton({
  buttonClassName,
  controlClassName,
  icon = "wallet",
  errorClassName,
  label,
  copy = en.wallet,
  guideCopy = en.walletGuide,
  appCopy = appStrings.en,
  continueHref,
}: ConnectWalletButtonProps) {
  const { status, address, network, error, connect } = useFreighter();
  const [guideOpen, setGuideOpen] = useState(false);
  const [fundStatus, setFundStatus] = useState<FundStatus>("idle");
  const fundRequestIdRef = useRef(0);
  const fundAbortRef = useRef<AbortController | null>(null);
  const LeadingIcon = icon === "lock" ? Lock : Wallet;

  // Invalidate any in-flight funding request when the connected account or network changes.
  useEffect(() => {
    fundRequestIdRef.current += 1;
    fundAbortRef.current?.abort();
    fundAbortRef.current = null;
    setFundStatus("idle");
  }, [address, network]);

  useEffect(() => {
    return () => {
      fundRequestIdRef.current += 1;
      fundAbortRef.current?.abort();
      fundAbortRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (status !== "unavailable" && guideOpen) {
      setGuideOpen(false);
    }
  }, [status, guideOpen]);

  // The link renders after hydration, so it needs the visitor's UTMs once mounted.
  useEffect(() => {
    if (status === "connected" && continueHref) decorateAppLinks();
  }, [status, continueHref]);

  const isWrongNetwork = status === "connected" && Boolean(network && network !== "TESTNET");
  const isTestnet = status === "connected" && Boolean(address) && network === "TESTNET";

  function handleConnectClick() {
    if (status === "unavailable") {
      track("wallet_connect_start");
      track("wallet_unavailable");
      setGuideOpen(true);
      return;
    }
    void connect();
  }

  async function handleFundClick() {
    if (!address || network !== "TESTNET" || fundStatus === "sending") return;
    const requestId = ++fundRequestIdRef.current;
    fundAbortRef.current?.abort();
    const controller = new AbortController();
    fundAbortRef.current = controller;
    setFundStatus("sending");
    try {
      const result = await fundWithFriendbot(address, controller.signal);
      if (fundRequestIdRef.current !== requestId) return;
      setFundStatus(result);
    } catch {
      if (fundRequestIdRef.current !== requestId) return;
      setFundStatus("error");
    } finally {
      if (fundAbortRef.current === controller) {
        fundAbortRef.current = null;
      }
    }
  }

  let statusMessage = "";
  if (status === "connecting") {
    statusMessage = copy.statusConnecting;
  } else if (status === "connected" && address) {
    const parts = [`${copy.statusConnected} ${shortenAddress(address)}.`];
    if (isWrongNetwork) {
      parts.push(copy.wrongNetwork);
    } else if (fundStatus === "sending") {
      parts.push(copy.funding);
    } else if (fundStatus === "funded") {
      parts.push(copy.funded);
    } else if (fundStatus === "alreadyFunded") {
      parts.push(copy.alreadyFunded);
    } else if (fundStatus === "error") {
      parts.push(copy.fundError);
    }
    statusMessage = parts.join(" ");
  } else if (status === "unavailable") {
    statusMessage = copy.statusUnavailable;
  }

  return (
    <div className={controlClassName ?? "wallet-connect-control"}>
      <button
        type="button"
        className={buttonClassName}
        onClick={handleConnectClick}
        disabled={status === "connecting"}
      >
        {icon !== "none" && (
          <span className="wallet-connect-button__icon" aria-hidden="true">
            <LeadingIcon size={18} strokeWidth={2.2} />
          </span>
        )}
        <span>
          {status === "connecting"
            ? copy.connecting
            : status === "connected" && address
              ? shortenAddress(address)
              : (label ?? copy.connect)}
        </span>
        <span className="wallet-connect-button__icon" aria-hidden="true">
          <ArrowRight size={16} strokeWidth={2.2} />
        </span>
      </button>

      {status === "connected" && continueHref && (
        <a
          href={continueHref}
          className="wallet-continue"
          data-app-link
          data-track="cta_click"
          data-track-location="wallet_continue"
        >
          {appCopy.continueInApp} <ArrowRight size={14} aria-hidden="true" />
        </a>
      )}

      {isWrongNetwork && (
        <span className="wallet-network-warning">
          {copy.wrongNetwork}
        </span>
      )}

      {isTestnet && (
        <div className="wallet-fund-control">
          <button
            type="button"
            className="wallet-fund"
            onClick={handleFundClick}
            disabled={fundStatus === "sending"}
          >
            {fundStatus === "sending" ? copy.funding : copy.fund}
          </button>
          {(fundStatus === "funded" || fundStatus === "alreadyFunded" || fundStatus === "error") && (
            <span
              className={
                fundStatus === "error"
                  ? "wallet-fund-message wallet-fund-message--error"
                  : "wallet-fund-message"
              }
            >
              {fundStatus === "funded"
                ? copy.funded
                : fundStatus === "alreadyFunded"
                  ? copy.alreadyFunded
                  : copy.fundError}
            </span>
          )}
        </div>
      )}

      {error && (
        <span className={errorClassName} role="alert">
          {error}
        </span>
      )}

      <span className="wallet-connect-status" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </span>

      <WalletGuide open={guideOpen} onClose={() => setGuideOpen(false)} copy={guideCopy} />
    </div>
  );
}
