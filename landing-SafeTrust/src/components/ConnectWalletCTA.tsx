import { ArrowRight } from "lucide-react";
import ConnectWalletButton from "./ConnectWalletButton";
import { appCopy as appStrings, type AppCopy } from "../i18n/app";
import en from "../i18n/en";

export default function ConnectWalletCTA({
  copy = en.wallet,
  guideCopy = en.walletGuide,
  appCopy = appStrings.en,
  continueHref,
}: {
  copy?: typeof en.wallet;
  guideCopy?: typeof en.walletGuide;
  appCopy?: AppCopy;
  continueHref?: string;
}) {
  return (
    <div className="connect-wallet-cta">
      <ConnectWalletButton
        buttonClassName="connect-wallet-cta__action connect-wallet-cta__action--primary"
        controlClassName="connect-wallet-cta__control"
        installClassName="connect-wallet-cta__action connect-wallet-cta__action--secondary connect-wallet-cta__install"
        errorClassName="connect-wallet-cta__error"
        icon="lock"
        copy={copy}
        guideCopy={guideCopy}
        appCopy={appCopy}
        continueHref={continueHref}
      />

      <a
        href="#how-it-works"
        className="connect-wallet-cta__link"
      >
        <span>{copy.learnMore}</span>
        <span className="connect-wallet-cta__icon" aria-hidden="true">
          <ArrowRight size={16} strokeWidth={2.2} />
        </span>
      </a>
    </div>
  );
}
