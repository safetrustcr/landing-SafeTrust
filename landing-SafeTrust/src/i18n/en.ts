// English copy. es.ts must match this shape (checked by `npm run check`).
const en = {
  meta: {
    title: "SafeTrust — Rental escrow for homes and hotels on Stellar",
    description:
      "Book homes and hotels with rent and deposits held in a smart contract on Stellar. Hosts are paid after check-in, guests get their deposit back after check-out.",
  },

  nav: {
    links: {
      features: "Features",
      howItWorks: "How It Works",
      useCase: "Use case · Rentals & stays",
      contributors: "Contributors",
    },
    logoAlt: "SafeTrust logo",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    language: "Language",
    switchTo: "Ver en español",
  },

  theme: {
    toggle: "Toggle theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },

  wallet: {
    connect: "Connect Wallet",
    connecting: "Connecting...",
    install: "Install Freighter",
    newTab: "(opens in a new tab)",
    statusConnecting: "Connecting to Freighter.",
    statusConnected: "Wallet connected:",
    statusUnavailable: "Freighter is unavailable. Install Freighter to connect.",
    learnMore: "Learn More",
  },

  hero: {
    ariaLabel: "SafeTrust rental escrow for homes and hotels",
    badge: "Built on Stellar",
    headline: "Rent homes and hotels with escrow you can",
    headlineAccent: "actually trust.",
    subheading:
      "SafeTrust holds rent and security deposits in a smart contract on Stellar. The host is paid when check-in is confirmed, and the guest gets the deposit back after check-out. Guest and host can both check every step, and no one in the middle holds the money.",
    tryBooking: "Try a booking",
    howItWorks: "How it works",
    trustLabel: "Trust indicators",
    badges: {
      deposit: "Deposit protected",
      decentralized: "Decentralized",
      transparent: "Transparent for guest & host",
      wallet: "Pay from your wallet",
    },
    scroll: "Scroll down to see more content",
  },

  escrowCard: {
    title: "Booking Escrow",
    active: "● Active",
    label: "Rent + deposit · Casa Níspero, 3 nights",
    progress: "Booking progress",
    timeline: "Booking timeline",
    complete: "Complete",
    inProgress: "In progress...",
    steps: {
      deposit: "Guest paid",
      escrow: "Held in escrow",
      confirmed: "Check-in confirmed",
    },
  },

  promise: {
    eyebrow: "Our promise",
    headline: "Fair for guests.",
    headlineAccent: "Safe for hosts.",
    description:
      "Rent and deposits wait in a decentralized escrow until guest and host both confirm. Guests know their deposit comes back. Hosts know the money is really there before they hand over the keys. And anyone can check the rules in the code.",
    badgesLabel: "Platform trust signals",
    verified: "Verified on-chain",
    cardEyebrow: "Every booking includes",
    guarantees: [
      {
        title: "Rent and deposit held in a smart contract",
        tag: "soroban",
        desc: "From booking to check-out the money stays in on-chain escrow — not with the host, and not with us.",
      },
      {
        title: "Released only when guest and host agree",
        tag: "2/2 sig",
        desc: "The host is paid once check-in is confirmed. The deposit goes back to the guest after check-out.",
      },
      {
        title: "Fair damage claims",
        tag: "on-chain",
        desc: "If something goes wrong, claims follow rules and evidence that both guest and host can see.",
      },
    ],
    miniBadges: ["Deposit protection", "No card details shared", "Paid in stablecoins"],
  },

  booking: {
    eyebrow: "Use case · Rentals & stays",
    headline: "Book a home or hotel,",
    headlineAccent: "protected by escrow.",
    subtitleBefore: "Pick a stay and press",
    subtitleStrong: "Book with Escrow",
    subtitleAfter:
      ". Rent and deposit go into a smart contract, not to the host. The host is paid only after you check in, and your deposit comes back to you when you check out.",
    sides: [
      {
        who: "For guests",
        points: [
          "Your deposit comes back automatically after check-out. No chasing the host.",
          "Private by design: pay from your wallet. The host never sees your card or bank details.",
          "See where your money is at any moment, on-chain.",
        ],
      },
      {
        who: "For hosts",
        points: [
          "The full payment is locked before you hand over the keys.",
          "Get paid within seconds of check-in. Blockchain payments can't be charged back.",
          "Damage claims draw on the deposit already held in escrow.",
        ],
      },
    ],
  },

  showcase: {
    numberLocale: "en-US",
    listLabel: "Example stays",
    kinds: {
      Apartment: "Apartment",
      House: "House",
      Hotel: "Hotel",
      "Beach house": "Beach house",
    },
    listings: {
      "casa-nispero": { title: "Casa Níspero, Barrio Escalante", extra: "pet friendly" },
      "jardin-heredia": { title: "Jardín de Heredia House", extra: "pet friendly" },
      "hotel-tamarindo": { title: "Hotel Playa Tamarindo", extra: "pool access" },
      "brisa-del-puerto": { title: "Brisa del Puerto", extra: "no pets" },
    },
    promoted: "Promoted",
    perNight: "/ night",
    save: "Save {title}",
    unsave: "Remove {title} from favorites",
    bed: "bd.",
    beds: "bd.",
    bath: "ba.",
    baths: "ba.",
    book: "Book",
    selected: "Selected",
    nights: "Nights",
    fewerNights: "Fewer nights",
    moreNights: "More nights",
    night: "night",
    nightsPlural: "nights",
    deposit: "Security deposit",
    protection: "Smart escrow protection",
    included: "Included",
    locked: "Locked in escrow",
    locking: "Locking funds…",
    inProgress: "Escrow in progress…",
    booked: "Booked · try another stay",
    bookWithEscrow: "Book with Escrow",
    messageHost: "Message host",
    messageNote:
      "Chat with the host inside the SafeTrust app. Your money stays in escrow while you talk. Nothing is paid until you both confirm.",
    flowLabel: "Escrow status",
    stages: [
      { title: "Funds locked in escrow", sub: "Rent + deposit held by a Soroban contract" },
      { title: "Guest confirms check-in", sub: "Host can't touch funds before this" },
      { title: "Released to host", sub: "Deposit returned after check-out" },
    ],
    released: "Host receives {rent} · {deposit} back to you",
  },

  discover: {
    eyebrow: "Capabilities",
    headline: "Escrow built for",
    headlineAccent: "rentals and stays",
    lead: "Everything a guest and a host need to trust each other, from booking to check-out. Decentralized, transparent, and private by design.",
    scale: {
      badge: "● Live on testnet",
      title: "Built on Stellar",
      muted: "What every booking escrow runs on today",
      settlement: "SETTLEMENT",
      release: "TO RELEASE",
    },
    features: [
      { title: "Smart Escrow", tag: "Security", desc: "Rent and deposit are locked in a contract that needs both guest and host to release it." },
      { title: "Built on Stellar", tag: "Network", desc: "Low-cost payments and Soroban smart contracts on the Stellar network." },
      { title: "Fast payouts", tag: "Speed", desc: "Money moves within seconds once check-in or check-out is confirmed." },
      { title: "Clear history", tag: "Transparency", desc: "Every booking leaves an on-chain record that guest and host can both check." },
    ],
  },

  benefits: {
    eyebrow: "WHY SAFETRUST",
    headline: "Key benefits for",
    headlineAccent: "guests and hosts",
    subtitle: "Eight reasons to rent with SafeTrust instead of sending money to a stranger.",
    tabsLabel: "Feature categories",
    tabs: { all: "All", security: "Security", payments: "Payments", trust: "Trust" },
    features: {
      "secure-escrow": {
        title: "Secure escrow, held by code.",
        desc: "Rent and deposits are locked in Soroban smart contracts on Stellar — verifiable, and no single party can take them.",
      },
      "instant-transactions": { title: "Fast host payouts", desc: "Hosts are paid within seconds of check-in." },
      "decentralized-trust": { title: "Decentralized trust", desc: "No booking platform holds the money in the middle." },
      "real-time-tracking": { title: "Real-time tracking", desc: "Guest and host see the booking status at every step." },
      "fair-dispute-resolution": { title: "Fair dispute resolution", desc: "Damage claims follow rules both sides can see." },
      "cost-efficient": { title: "Cost efficient", desc: "Stellar network fees cost a fraction of a cent." },
      "enhanced-security": { title: "Private payments", desc: "Pay from your wallet. No card or bank details go to the host." },
      "multi-currency": { title: "Stablecoin payments", desc: "Pay rent in USDC, so prices don't swing." },
    },
    metric: { label: "RELEASE RULE", value: "2-of-2 signatures" },
  },

  howItWorks: {
    ariaLabel: "How a SafeTrust rental escrow works",
    eyebrow: "HOW IT WORKS",
    headline: "Four steps.",
    headlineAccent: "Zero middlemen.",
    subtitle: "From booking to check-out — every stay follows the same transparent flow.",
    steps: [
      { title: "Guest books", description: "Rent and deposit are locked in escrow at booking." },
      { title: "Held on-chain", description: "The money waits in the contract. No one can take it alone." },
      { title: "Check-in confirmed", description: "Guest and host both confirm the check-in." },
      { title: "Auto-released", description: "Host gets paid. The deposit returns to the guest after check-out." },
    ],
    status: { completed: "COMPLETED", "in-progress": "IN PROGRESS", pending: "PENDING" },
    ctaText: "Want to see it with a real booking?",
    ctaButton: "Try a booking →",
  },

  security: {
    title: "Security for every stay",
    subtitle: "Protection for guest and host, from booking to check-out.",
    cards: [
      {
        title: "Funds locked by smart contract",
        description: "Neither the guest, the host, nor SafeTrust can move the money alone.",
        factLabel: "Release rule",
        factValue: "2-of-2",
        note: "Soroban smart contract",
      },
      {
        title: "Wallet signatures",
        description: "Guests and hosts approve each step with their own wallet. No passwords or card numbers to leak.",
        factLabel: "Sign with",
        factValue: "Freighter",
        note: "No passwords stored",
      },
      {
        title: "Open, checkable records",
        description: "Every booking step is recorded on Stellar, so both sides can verify it.",
        factLabel: "Network",
        factValue: "Stellar testnet",
        note: "Open-source contracts · Audit planned",
      },
    ],
  },

  contributors: {
    eyebrow: "Contributors",
    title: "Meet the visionaries building SafeTrust",
    subtitle:
      "Celebrating the developers bringing security and trust to home and hotel rentals. A vibrant community of {count} contributors.",
    logoAlt: "SafeTrust logo",
    logoLabel: "Safetrustcr logo & security escrows",
    placeholder: "Contributor",
    commits: "Commits",
    profile: "Profile",
    avatarAlt: "GitHub avatar of {login}",
  },

  finalCta: {
    eyebrow: "Start Your Journey",
    headline: "Ready to book your next stay",
    headlineAccent: "with escrow?",
    description:
      "Guests get their deposit back without chasing anyone. Hosts get paid as soon as check-in is confirmed. Connect your wallet and get started in minutes.",
    readCode: "Read the code",
    stats: ["Live on Stellar testnet", "Soroban smart contracts", "Open source"],
  },

  footer: {
    stayUpdated: "Stay Updated",
    followDesc: "Follow SafeTrust for testnet releases and launch news.",
    followX: "Follow on X",
    starGithub: "Star on GitHub",
    columns: {
      product: "Product",
      openSource: "Open source",
      community: "Community",
      builtWith: "Built with",
    },
    links: {
      howItWorks: "How it works",
      rentals: "Rentals & stays",
      features: "Features",
      security: "Security",
      contributors: "Contributors",
      github: "GitHub",
      contracts: "Smart contracts",
      webApp: "Web app",
      backend: "Backend",
      issue: "Report an issue",
      x: "X (Twitter)",
      contact: "Contact us",
      freighter: "Freighter wallet",
      scf: "Stellar Community Fund",
    },
    rights: "All rights reserved.",
  },
};

export default en;
