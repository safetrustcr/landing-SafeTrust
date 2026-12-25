import { useEffect, useRef, useState } from "react";
import {
  Bath,
  BedDouble,
  Building2,
  CheckCircle2,
  Flame,
  Heart,
  Home,
  Hotel,
  KeyRound,
  Lock,
  MapPin,
  MessageCircle,
  Minus,
  PawPrint,
  Plus,
  ShieldCheck,
  Star,
  Waves,
  Wallet,
} from "lucide-react";
import "../../styles/book-with-escrow.css";
import GlassSurface from "../GlassSurface/GlassSurface.jsx";
import en from "../../i18n/en";

type ShowcaseCopy = typeof en.showcase;
type ListingId = keyof ShowcaseCopy["listings"];

/** Replace {name} placeholders in a translated string. */
const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

type Kind = "Apartment" | "House" | "Hotel" | "Beach house";

interface Listing {
  id: ListingId;
  address: string;
  kind: Kind;
  image: string;
  nightly: number;
  beds: number;
  baths: number;
  extra: { icon: "pet" | "no-pet" | "pool" };
  rating: number;
  promoted?: boolean;
}

const LISTINGS: Listing[] = [
  {
    id: "casa-nispero",
    address: "Calle 33, Barrio Escalante, San José",
    kind: "Apartment",
    image: "/rentals/casa-nispero.jpg",
    nightly: 86,
    beds: 2,
    baths: 1,
    extra: { icon: "pet" },
    rating: 4.8,
    promoted: true,
  },
  {
    id: "jardin-heredia",
    address: "Calle 8, Mercedes, Heredia",
    kind: "House",
    image: "/rentals/jardin-heredia.jpg",
    nightly: 112,
    beds: 3,
    baths: 2,
    extra: { icon: "pet" },
    rating: 4.9,
    promoted: true,
  },
  {
    id: "hotel-tamarindo",
    address: "Playa Tamarindo, Guanacaste",
    kind: "Hotel",
    image: "/rentals/hotel-tamarindo.jpg",
    nightly: 148,
    beds: 1,
    baths: 1,
    extra: { icon: "pool" },
    rating: 4.7,
  },
  {
    id: "brisa-del-puerto",
    address: "Calle 3, Barrio El Carmen, Puntarenas",
    kind: "Beach house",
    image: "/rentals/brisa-del-puerto.jpg",
    nightly: 91,
    beds: 1,
    baths: 1,
    extra: { icon: "no-pet" },
    rating: 4.6,
  },
];

const KIND_ICON = {
  Apartment: Building2,
  House: Home,
  Hotel: Hotel,
  "Beach house": Waves,
} as const;

/** 0 = not booked, 1 = funds locked, 2 = check-in confirmed, 3 = released */
type Stage = 0 | 1 | 2 | 3;

const STAGE_ICONS = [Lock, KeyRound, Wallet];

export default function BookingShowcase({ copy = en.showcase }: { copy?: ShowcaseCopy }) {
  const usd = (n: number) => `$${n.toLocaleString(copy.numberLocale)}`;
  const kindLabel = (kind: Kind) => copy.kinds[kind];
  const titleOf = (l: Listing) => copy.listings[l.id].title;

  const [selectedId, setSelectedId] = useState<ListingId>(LISTINGS[0].id);
  const [nights, setNights] = useState(3);
  const [stage, setStage] = useState<Stage>(0);
  const [running, setRunning] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set(["jardin-heredia"]));
  const timers = useRef<number[]>([]);
  const summaryRef = useRef<HTMLElement>(null);

  const listing = LISTINGS.find((l) => l.id === selectedId) ?? LISTINGS[0];
  const rent = listing.nightly * nights;
  const fees = Math.round(rent * 0.12 * 100) / 100;
  const total = rent + fees;

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const resetFlow = () => {
    clearTimers();
    setRunning(false);
    setStage(0);
  };

  const select = (id: ListingId, scrollToSummary = false) => {
    if (id !== selectedId) {
      setSelectedId(id);
      resetFlow();
      setShowMessage(false);
    }
    if (scrollToSummary && window.matchMedia("(max-width: 1023px)").matches) {
      summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const changeNights = (delta: number) => {
    setNights((n) => Math.min(14, Math.max(1, n + delta)));
    resetFlow();
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const book = () => {
    if (running) return;
    if (stage === 3) {
      resetFlow();
      return;
    }
    clearTimers();
    setRunning(true);
    setStage(0);
    ([1, 2, 3] as Stage[]).forEach((s, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setStage(s);
          if (s === 3) setRunning(false);
        }, 900 + i * 1300),
      );
    });
  };

  const bookLabel = running
    ? stage === 0
      ? copy.locking
      : copy.inProgress
    : stage === 3
      ? copy.booked
      : copy.bookWithEscrow;

  return (
    <div className="bwe-layout">
      <div className="bwe-listings" role="list" aria-label={copy.listLabel}>
        {LISTINGS.map((l) => {
          const KindIcon = KIND_ICON[l.kind];
          const isSelected = l.id === selectedId;
          const isFav = favorites.has(l.id);
          return (
            <article
              key={l.id}
              role="listitem"
              className={`bwe-card glass-card${isSelected ? " is-selected" : ""}`}
              onClick={() => select(l.id)}
            >
              <div className="bwe-card-media">
                <img src={l.image} alt={`${kindLabel(l.kind)} – ${titleOf(l)}`} loading="lazy" width={720} height={480} />
                <span className="bwe-kind">
                  <KindIcon size={13} aria-hidden="true" />
                  {kindLabel(l.kind)}
                </span>
                {l.promoted && (
                  <span className="bwe-promoted">
                    <Flame size={13} aria-hidden="true" />
                    {copy.promoted}
                  </span>
                )}
              </div>

              <div className="bwe-card-body">
                <div className="bwe-card-price-row">
                  <p className="bwe-price">
                    {usd(l.nightly)} <span>{copy.perNight}</span>
                  </p>
                  <button
                    type="button"
                    className={`bwe-fav${isFav ? " is-on" : ""}`}
                    aria-pressed={isFav}
                    aria-label={fill(isFav ? copy.unsave : copy.save, { title: titleOf(l) })}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(l.id);
                    }}
                  >
                    <Heart size={18} />
                  </button>
                </div>

                <h3 className="bwe-title">{titleOf(l)}</h3>
                <p className="bwe-address">
                  <MapPin size={13} aria-hidden="true" />
                  {l.address}
                </p>

                <ul className="bwe-amenities">
                  <li>
                    <BedDouble size={14} aria-hidden="true" /> {l.beds} {l.beds === 1 ? copy.bed : copy.beds}
                  </li>
                  <li>
                    <Bath size={14} aria-hidden="true" /> {l.baths} {l.baths === 1 ? copy.bath : copy.baths}
                  </li>
                  <li>
                    {l.extra.icon === "pool" ? (
                      <Waves size={14} aria-hidden="true" />
                    ) : (
                      <PawPrint size={14} aria-hidden="true" />
                    )}{" "}
                    {copy.listings[l.id].extra}
                  </li>
                  <li className="bwe-rating">
                    <Star size={13} aria-hidden="true" /> {l.rating}
                  </li>
                </ul>

                <button
                  type="button"
                  className="bwe-btn bwe-btn--primary bwe-card-book"
                  aria-pressed={isSelected}
                  onClick={(e) => {
                    e.stopPropagation();
                    select(l.id, true);
                  }}
                >
                  {isSelected ? (
                    <>
                      <CheckCircle2 size={16} aria-hidden="true" /> {copy.selected}
                    </>
                  ) : (
                    copy.book
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <aside className="bwe-summary-shell" ref={summaryRef} aria-live="polite">
        <GlassSurface
          className="bwe-summary-glass"
          width="100%"
          height="auto"
          borderRadius={20}
          backgroundOpacity={0.45}
          brightness={55}
          opacity={0.9}
          blur={10}
          displace={0.4}
          distortionScale={-120}
          saturation={1.4}
        >
        <div className="bwe-summary">
        <div className="bwe-summary-head">
          <img src={listing.image} alt="" aria-hidden="true" />
          <div>
            <p className="bwe-summary-kind">{kindLabel(listing.kind)}</p>
            <p className="bwe-summary-title">{titleOf(listing)}</p>
          </div>
        </div>

        <p className="bwe-summary-price">
          {usd(listing.nightly)} <span>{copy.perNight}</span>
        </p>

        <div className="bwe-nights">
          <span>{copy.nights}</span>
          <div className="bwe-stepper">
            <button type="button" aria-label={copy.fewerNights} onClick={() => changeNights(-1)} disabled={nights <= 1 || running}>
              <Minus size={14} />
            </button>
            <output aria-label={copy.nights}>{nights}</output>
            <button type="button" aria-label={copy.moreNights} onClick={() => changeNights(1)} disabled={nights >= 14 || running}>
              <Plus size={14} />
            </button>
          </div>
        </div>

        <dl className="bwe-lines">
          <div>
            <dt>
              {usd(listing.nightly)} × {nights} {nights > 1 ? copy.nightsPlural : copy.night}
            </dt>
            <dd>{usd(rent)}</dd>
          </div>
          <div>
            <dt>{copy.taxesAndFees}</dt>
            <dd>{usd(fees)}</dd>
          </div>
          <div>
            <dt>{copy.protection}</dt>
            <dd className="bwe-included">{copy.included}</dd>
          </div>
          <div className="bwe-total">
            <dt>{copy.locked}</dt>
            <dd>{usd(total)}</dd>
          </div>
        </dl>

        <button
          type="button"
          className={`bwe-btn bwe-btn--primary bwe-btn--block${running ? " is-running" : ""}${stage === 3 ? " is-done" : ""}`}
          onClick={book}
          disabled={running}
        >
          {stage === 3 ? <CheckCircle2 size={17} aria-hidden="true" /> : <ShieldCheck size={17} aria-hidden="true" />}
          {bookLabel}
        </button>

        <button
          type="button"
          className="bwe-btn bwe-btn--outline bwe-btn--block"
          aria-expanded={showMessage}
          onClick={() => setShowMessage((v) => !v)}
        >
          <MessageCircle size={16} aria-hidden="true" />
          {copy.messageHost}
        </button>

        {showMessage && (
          <p className="bwe-note">
            {copy.messageNote}
          </p>
        )}

        <div className="bwe-flow" data-stage={stage}>
          <p className="bwe-flow-label">{copy.flowLabel}</p>
          <ol>
            {copy.stages.map((s, i) => {
              const state = stage > i ? "done" : running && stage === i ? "active" : "idle";
              const Icon = state === "done" ? CheckCircle2 : STAGE_ICONS[i];
              return (
                <li key={s.title} className={`bwe-flow-step is-${state}`}>
                  <span className="bwe-flow-icon">
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <div>
                    <p>{s.title}</p>
                    <span>
                      {i === 2 && stage === 3
                        ? fill(copy.released, { rent: usd(rent), deposit: usd(fees) })
                        : s.sub}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="bwe-example-note">{copy.exampleNote}</p>
        </div>
        </GlassSurface>
      </aside>
    </div>
  );
}
