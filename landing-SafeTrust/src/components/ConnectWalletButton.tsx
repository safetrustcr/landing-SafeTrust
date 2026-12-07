import { ArrowRight, ArrowUpRight, Download, Lock, Wallet } from "lucide-react";
import useFreighter from "./useFreighter";
import en from "../i18n/en";

type WalletCopy = typeof en.wallet;

interface ConnectWalletButtonProps {
  buttonClassName: string;
  controlClassName?: string;
  icon?: "lock" | "wallet" | "none";
  installClassName?: string;
  errorClassName?: string;
  label?: string;
  copy?: WalletCopy;
}

function shortenAddress(address: string): string {
  return address.length > 10
    ? `${address.slice(0, 4)}…${address.slice(-3)}`
    : address;
}

export default function ConnectWalletButton({
  buttonClassName,
  controlClassName,
  icon = "wallet",
  installClassName,
  errorClassName,
  label,
  copy = en.wallet,
}: ConnectWalletButtonProps) {
  const { status, address, error, connect } = useFreighter();
  const LeadingIcon = icon === "lock" ? Lock : Wallet;

  return (
    <div className={controlClassName ?? "wallet-connect-control"}>
      <button
        type="button"
        className={buttonClassName}
        onClick={connect}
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

      {status === "unavailable" && (
        <a
          href="https://www.freighter.app/"
          target="_blank"
          rel="noopener noreferrer"
          className={`wallet-install ${installClassName ?? ""}`.trim()}
        >
          <span className="wallet-install__icon" aria-hidden="true">
            <Download size={14} strokeWidth={2.4} />
          </span>
          <span>{copy.install}</span>
          <span className="wallet-install__arrow" aria-hidden="true">
            <ArrowUpRight size={14} strokeWidth={2.4} />
          </span>
          <span className="sr-only"> {copy.newTab}</span>
        </a>
      )}
      {error && (
        <span className={errorClassName} role="alert">
          {error}
        </span>
      )}
      <span className="wallet-connect-status" role="status" aria-live="polite" aria-atomic="true">
        {status === "connecting"
          ? copy.statusConnecting
          : status === "connected" && address
            ? `${copy.statusConnected} ${shortenAddress(address)}.`
            : status === "unavailable"
              ? copy.statusUnavailable
              : ""}
      </span>
    </div>
  );
}
