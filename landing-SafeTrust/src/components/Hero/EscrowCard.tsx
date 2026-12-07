// src/components/Hero/EscrowCard.tsx
import { useEffect, useRef, useState } from "react";
import { CheckCircle, Clock } from "lucide-react";
import "../../styles/escrow-card.css";
import GlassSurface from "../GlassSurface/GlassSurface.jsx";
import en from "../../i18n/en";

type StepState = "done" | "pending" | "idle";

type StepKey = "deposit" | "escrow" | "confirmed";

export default function EscrowCard({ copy = en.escrowCard }: { copy?: typeof en.escrowCard }) {
  const [progress, setProgress] = useState(38);
  const cardRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Respect the user's reduced-motion preference: show the completed state
    // instead of looping the progress bar forever.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(100);
      return;
    }

    const interval = setInterval(() => {
      if (!visibleRef.current) return;
      setProgress((p) => (p >= 100 ? 38 : p + 1));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const getStepState = (step: StepKey): StepState => {
    if (step === "deposit") {
      return progress <= 33 ? "pending" : "done";
    }
    if (step === "escrow") {
      if (progress <= 33) return "idle";
      return progress <= 66 ? "pending" : "done";
    }
    if (step === "confirmed") {
      if (progress <= 66) return "idle";
      return progress <= 99 ? "pending" : "done";
    }
    return "idle";
  };

  const getTimelineMeta = (step: StepKey, state: StepState) => {
    if (state === "done") {
      return {
        icon: <CheckCircle size={18} />,
        statusClass: "done",
        subText: copy.complete,
      };
    }

    if (state === "pending") {
      if (step === "confirmed") {
        return {
          icon: <CheckCircle size={18} />,
          statusClass: "idle",
          subText: copy.inProgress,
        };
      }

      return {
        icon: <Clock size={18} />,
        statusClass: "pending",
        subText: copy.inProgress,
      };
    }

    return {
      icon: <CheckCircle size={18} />,
      statusClass: "idle",
      subText: "",
    };
  };

  const renderTimelineItem = (step: StepKey, title: string) => {
    const state = getStepState(step);
    const { icon, statusClass, subText } = getTimelineMeta(step, state);

    return (
      <div className="timeline-item">
        <span className={`icon ${statusClass}`}>{icon}</span>
        <div>
          <p>{title}</p>
          {subText && <span className="sub">{subText}</span>}
        </div>
      </div>
    );
  };

  return (
    <GlassSurface
      className="escrow-glass"
      width="100%"
      height="auto"
      borderRadius={16}
      backgroundOpacity={0.4}
      brightness={55}
      opacity={0.9}
      blur={10}
      displace={0.4}
      distortionScale={-120}
      saturation={1.4}
    >
    <div className="escrow-card" ref={cardRef}>
      <div className="escrow-header">
        <h3>{copy.title}</h3>
        <span className="status-active">{copy.active}</span>
      </div>

      <p className="label">{copy.label}</p>
      <p className="amount">
        $430 <span className="currency">USDC</span>
      </p>

      <div className="progress-section">
        <div className="progress-label">
          <span>{copy.progress}</span>
          <span>{progress}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="timeline">
        <p className="timeline-label">{copy.timeline}</p>
        {renderTimelineItem("deposit", copy.steps.deposit)}
        {renderTimelineItem("escrow", copy.steps.escrow)}
        {renderTimelineItem("confirmed", copy.steps.confirmed)}
      </div>

      <div className="footer">
        <span>🌐 Stellar</span>
      </div>
    </div>
    </GlassSurface>
  );
}