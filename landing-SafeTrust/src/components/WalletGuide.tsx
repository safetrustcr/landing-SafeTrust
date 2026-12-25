import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type en from "../i18n/en";

type GuideCopy = typeof en.walletGuide;

interface WalletGuideProps {
  open: boolean;
  onClose: () => void;
  copy: GuideCopy;
}

export default function WalletGuide({ open, onClose, copy }: WalletGuideProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Keep Escape inside the dialog so ancestor listeners (e.g. mobile navbar) do not
  // close the menu and make the opener button inert before native focus restoration.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
      }
    };
    dialog.addEventListener("keydown", handleKeyDown);
    return () => dialog.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <dialog
      ref={ref}
      className="wallet-guide"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <button
        type="button"
        className="wallet-guide__close"
        onClick={onClose}
        aria-label={copy.close}
      >
        <X size={18} aria-hidden="true" />
      </button>
      <h2 id={titleId} className="wallet-guide__title">
        {copy.title}
      </h2>
      {isTouchDevice ? (
        <p className="wallet-guide__mobile">{copy.mobile}</p>
      ) : (
        <>
          <p className="wallet-guide__intro">{copy.intro}</p>
          <ol className="wallet-guide__steps">
            <li>
              <strong>{copy.step1Title}</strong> {copy.step1Body}{" "}
              <a
                href="https://varialwallet.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="wallet-guide__link"
              >
                {copy.step1Link} <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only"> {copy.newTab}</span>
              </a>
            </li>
            <li>
              <strong>{copy.step2Title}</strong> {copy.step2Body}
            </li>
            <li>
              <strong>{copy.step3Title}</strong> {copy.step3Body}
            </li>
          </ol>
          <p className="wallet-guide__note">{copy.testnetNote}</p>
        </>
      )}
    </dialog>
  );
}
