import { useState, useMemo, useRef } from "react";
import en from "../../i18n/en";
import {
  Lock,
  Zap,
  Globe,
  BarChart3,
  Scale,
  Wallet,
  ShieldCheck,
  Coins,
} from "lucide-react";

const CATEGORIES = ["all", "security", "payments", "trust"];
const PANEL_ID = "key-benefits-panel";
const tabId = (category) => `key-benefits-tab-${category}`;

const FEATURES_DATA = [
  {
    id: "secure-escrow",
    num: "01",
    icon: <Lock className="kb-icon-element" />,
    hasMetric: true,
    category: "security",
  },
  {
    id: "instant-transactions",
    num: "02",
    icon: <Zap className="kb-icon-element" />,
    category: "payments",
  },
  {
    id: "decentralized-trust",
    num: "03",
    icon: <Globe className="kb-icon-element" />,
    category: "trust",
  },
  {
    id: "real-time-tracking",
    num: "04",
    icon: <BarChart3 className="kb-icon-element" />,
    category: "trust",
  },
  {
    id: "fair-dispute-resolution",
    num: "05",
    icon: <Scale className="kb-icon-element" />,
    category: "trust",
  },
  {
    id: "cost-efficient",
    num: "06",
    icon: <Wallet className="kb-icon-element" />,
    category: "payments",
  },
  {
    id: "enhanced-security",
    num: "07",
    icon: <ShieldCheck className="kb-icon-element" />,
    category: "security",
  },
  {
    id: "multi-currency",
    num: "08",
    icon: <Coins className="kb-icon-element" />,
    category: "payments",
  },
];

export default function InteractiveFeatures({ copy = en.benefits }) {
  const [activeTab, setActiveTab] = useState("all");
  const tabRefs = useRef([]);

  const filteredFeatures = useMemo(() => {
    if (activeTab === "all") return FEATURES_DATA;
    return FEATURES_DATA.filter((f) => f.category === activeTab);
  }, [activeTab]);

  const selectTab = (index) => {
    const nextIndex = (index + CATEGORIES.length) % CATEGORIES.length;
    setActiveTab(CATEGORIES[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleTabKeyDown = (event, index) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        selectTab(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        selectTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectTab(0);
        break;
      case "End":
        event.preventDefault();
        selectTab(CATEGORIES.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="kb-features-container">
      {/* Dynamic Tab Switcher */}
      <div
        className="kb-tabs-wrapper"
        role="tablist"
        aria-label={copy.tabsLabel}
      >
        {CATEGORIES.map((cat, index) => (
          <button
            key={cat}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            id={tabId(cat)}
            role="tab"
            aria-selected={activeTab === cat}
            aria-controls={PANEL_ID}
            className={`kb-tab-btn ${activeTab === cat ? "kb-tab-active" : ""}`}
            onClick={() => setActiveTab(cat)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            {copy.tabs[cat]}
          </button>
        ))}
      </div>

      {/* Grid Mechanic Display */}
      <div id={PANEL_ID} role="tabpanel" aria-labelledby={tabId(activeTab)}>
        <div className="kb-grid" role="list">
          {filteredFeatures.map((feature) => (
            <article
              key={feature.id}
              className={`kb-card glass-card ${feature.id === "secure-escrow" ? "kb-lead-card" : ""}`}
              role="listitem"
            >
              <div className="kb-card-top-bar">
                <div className="kb-icon-box">{feature.icon}</div>
                <span className="kb-card-number">{feature.num}</span>
              </div>

              <div className="card-body">
                <h3 className="kb-card-title">
                  {copy.features[feature.id].title}
                </h3>
                <p className="kb-card-desc">{copy.features[feature.id].desc}</p>
              </div>

              {feature.hasMetric && (
                <div className="kb-card-footer">
                  <div className="kb-divider-line" />
                  <div className="kb-footer-metrics">
                    <span className="kb-metrics-label">
                      {copy.metric.label}
                    </span>
                    <span className="kb-metrics-value">
                      {copy.metric.value}
                    </span>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
