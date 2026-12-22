import { useEffect, useState } from "react";
import { ArrowRight, Lock, Wallet } from "lucide-react";
import useFreighter from "./useFreighter";
import WalletGuide from "./WalletGuide";
import { track } from "../lib/analytics";
import en from "../i18n/en";

type WalletCopy = typeof en.wallet;
type GuideCopy = typeof en.walletGuide;
type FundStatus = "idle" | "sending" | "funded" | "alreadyFunded";

interface ConnectWalletButtonProps {
  buttonClassName: string;
  controlClassName?: string;
  icon?: "lock" | "wallet" | "none";
  installClassName?: string;
  errorClassName?: string;
  label?: string;
  copy?: WalletCopy;
  guideCopy?: GuideCopy;
}

function shortenAddress(address: string): string {
  return address.length > 10
    ? `${address.slice(0, 4)}…${address.slice(-3)}`
    : address;
}

async function fundWithFriendbot(address: string): Promise<boolean> {
  const res = await fetch(`https://friendbot.stellar.org/?addr=${encodeURIComponent(address)}`);
  return res.ok; // Friendbot answers an error status if the account is already funded
}

export default function ConnectWalletButton({
  buttonClassName,
  controlClassName,
  icon = "wallet",
  errorClassName,
  label,
  copy = en.wallet,
  guideCopy = en.walletGuide,
}: ConnectWalletButtonProps) {
  const { status, address, network, error, connect } = useFreighter();
  const [guideOpen, setGuideOpen] = useState(false);
  const [fundStatus, setFundStatus] = useState<FundStatus>("idle");
  const LeadingIcon = icon === "lock" ? Lock : Wallet;

  useEffect(() => {
    setFundStatus("idle");
  }, [address, network]);

  useEffect(() => {
    if (status !== "unavailable" && guideOpen) {
      setGuideOpen(false);
    }
  }, [status, guideOpen]);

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
    if (!address || fundStatus === "sending") return;
    setFundStatus("sending");
    try {
      const ok = await fundWithFriendbot(address);
      setFundStatus(ok ? "funded" : "alreadyFunded");
    } catch {
      setFundStatus("idle");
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

      {isWrongNetwork && (
        <span className="wallet-network-warning" role="alert">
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
          {(fundStatus === "funded" || fundStatus === "alreadyFunded") && (
            <span className="wallet-fund-message">
              {fundStatus === "funded" ? copy.funded : copy.alreadyFunded}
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
