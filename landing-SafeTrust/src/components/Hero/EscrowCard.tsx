// src/components/Hero/EscrowCard.tsx
// Hero card: amount + a 3-step stepper (Booked → Secured → Released)
// that loops while the card is on screen.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check } from "lucide-react";
import "../../styles/escrow-card.css";
import GlassSurface from "../GlassSurface/GlassSurface.jsx";
import en from "../../i18n/en";

type Copy = typeof en.escrowCard;

/** Number of completed steps: 1 = booked, 2 = secured, 3 = released */
type Stage = 1 | 2 | 3;

const STEP_MS = 1800;

export default function EscrowCard({ copy = en.escrowCard }: { copy?: Copy }) {
  const [stage, setStage] = useState<Stage>(2);
  const cardRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Reduced motion: keep the static "booked + secured" state
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      if (!visibleRef.current) return;
      setStage((s) => (s === 3 ? 1 : ((s + 1) as Stage)));
    }, STEP_MS);
    return () => window.clearInterval(interval);
  }, []);

  const steps = [copy.steps.booked, copy.steps.secured, copy.steps.released];

  return (
    <GlassSurface
      className="escrow-glass"
      width="100%"
      height="auto"
      borderRadius={18}
      backgroundOpacity={0.45}
      saturation={1.4}
      // Frosted mode: refraction would distort the ghost cards behind it
      refraction={false}
    >
      <div className="escrow-card" ref={cardRef} data-stage={stage}>
        <p className="escrow-title">{copy.title}</p>
        <p className="escrow-amount">
          $430 <span>USDC</span>
        </p>

        <ol className="escrow-steps" style={{ "--fill": (stage - 1) / 2 } as CSSProperties}>
          {steps.map((label, i) => {
            const state = i < stage ? "done" : "todo";
            return (
              <li key={label} className={`escrow-step is-${state}`}>
                <span className="escrow-step__dot">
                  {state === "done" && <Check size={13} strokeWidth={3.2} aria-hidden="true" />}
                </span>
                <span className="escrow-step__label">{label}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </GlassSurface>
  );
}
