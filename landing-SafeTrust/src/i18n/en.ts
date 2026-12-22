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
      rentals: "Rentals",
      faq: "FAQ",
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
    wrongNetwork: "Switch Freighter to Testnet to try SafeTrust. Settings → Network → Testnet.",
    fund: "Get test XLM",
    funding: "Sending…",
    funded: "Test XLM sent to your wallet.",
    alreadyFunded: "This wallet already has test XLM.",
  },

  walletGuide: {
    title: "Set up a test wallet in 3 steps",
    intro: "SafeTrust runs on Stellar testnet, so everything here uses free test money.",
    step1Title: "Install Freighter.",
    step1Body: "It's a free Stellar wallet for your browser.",
    step1Link: "Get Freighter",
    step2Title: "Switch to Testnet.",
    step2Body: "In Freighter, open Settings → Network and choose Testnet.",
    step3Title: "Come back and connect.",
    step3Body: "Press Connect Wallet, then use Get test XLM to fund your wallet.",
    testnetNote: "No real money moves on testnet.",
    mobile: "Freighter's browser extension works on a computer (Chrome, Firefox, Brave or Edge). Open this page there to connect.",
    close: "Close",
    newTab: "(opens in a new tab)",
  },

  hero: {
    ariaLabel: "SafeTrust rental escrow for homes and hotels",
    badge: "Built on Stellar",
    headline: "Rentals with escrow you can",
    headlineAccent: "trust.",
    subheadingLine1: "Smart-contract rent and deposit protection.",
    subheadingLine2: "Paid at check-in, refunded at check-out.",
    tryBooking: "Try a Booking",
    howItWorks: "How It Works",
  },

  escrowCard: {
    title: "Booking Escrow",
    steps: {
      booked: "Booked",
      secured: "Secured",
      released: "Released",
    },
  },

  promise: {
    eyebrow: "Our promise",
    headline: "Fair for guests.",
    headlineAccent: "Safe for hosts.",
    description:
      "Rent and deposit stay locked on Stellar until both sides confirm: no middlemen, and rules anyone can verify.",
    cardTitle: "Booking Escrow",
    verified: "Verified on-chain",
    cardEyebrow: "Booking details",
    guest: "Guest",
    host: "Host",
    guarantees: [
      { title: "Rent and deposit in a smart contract", tag: "soroban", sub: "Locked on Stellar from booking to check-out" },
      { title: "Released only when both agree", tag: "2/2 sig", sub: "Guest and host signatures" },
      { title: "Fair damage claims", tag: "on-chain", sub: "Rules and evidence both sides can see" },
    ],
    viewContract: "View full contract",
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
    app: {
      title: "See it in the SafeTrust app",
      subtitle: "Real screens from the testnet app: find a stay, compare places, book with escrow, and list your own place as a host.",
      open: "open the full-size screenshot (new tab)",
      screens: [
        {
          tab: "Rent",
          title: "Find a stay anywhere in Costa Rica",
          desc: "Filter by category, price and province, and see every place on the map.",
          alt: "SafeTrust rentals page with destination tiles, filters, apartment cards and a map of Costa Rica with prices.",
        },
        {
          tab: "Apartments",
          title: "Compare places at a glance",
          desc: "Price, bedrooms, bathrooms and pet policy on every card, with Book and Message host one click away.",
          alt: "Grid of apartment cards showing nightly price, address, bedrooms, pet policy, bathrooms, and Book and Message host buttons.",
        },
        {
          tab: "Casa Níspero",
          title: "Book with Escrow",
          desc: "Before you pay, the listing shows the rent, the security deposit and the escrow protection that holds both.",
          alt: "Listing page for Casa Níspero at $86 per night, with a $172 security deposit, smart escrow protection included and a Book with Escrow button.",
        },
        {
          tab: "Host dashboard",
          title: "Hosts list their places",
          desc: "Hosts add hotels and apartments from their dashboard. This form is a demo for now, so nothing is saved yet.",
          alt: "Host dashboard in dark mode with a New Hotel form for name, address, location, coordinates, description and image.",
        },
      ],
    },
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
      releaseValue: "2-of-2",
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

  faq: {
    eyebrow: "FAQ",
    title: "We have every answer",
    titleAccent: "you need",
    subtitle:
      "Common questions about SafeTrust, how escrow protects guests and hosts, and the technology behind it.",
    tabsLabel: "Question categories",
    categories: [
      {
        id: "about",
        label: "About SafeTrust",
        items: [
          {
            q: "What is SafeTrust?",
            a: "SafeTrust is a decentralized escrow platform for renting homes and booking hotel stays. When a guest books, the rent and security deposit are locked in a smart contract on Stellar instead of going straight to the host or to a booking company. The host is paid once check-in is confirmed, and the deposit goes back to the guest after check-out.",
          },
          {
            q: "What problems do today's rental and booking platforms have?",
            a: "Guests often send money to people they've never met and hope the place is real, so fake listings and scams are common. Deposits can be held for weeks or kept without a clear reason. Hosts face chargebacks and cancellations after they've already handed over the keys. And the big platforms sit in the middle: they hold the money, charge high service fees, and decide disputes behind closed doors.",
          },
          {
            q: "How does SafeTrust solve them?",
            a: "The money waits in an on-chain escrow that no one can move alone: not the guest, not the host, and not SafeTrust. Releasing it takes both sides (2-of-2 signatures). Hosts can see the full payment is locked before they hand over the keys, and guests know their deposit comes back automatically. Every step is recorded on Stellar, so both sides can check it, and damage claims follow rules and evidence that both can see.",
          },
          {
            q: "Where is SafeTrust built?",
            a: "On Stellar, using Soroban smart contracts. Stellar settles payments in about 5 seconds for a fraction of a cent and supports stablecoins like USDC. SafeTrust is live on Stellar testnet today, and the code is open source on GitHub.",
          },
        ],
      },
      {
        id: "users",
        label: "For guests & hosts",
        items: [
          {
            q: "How does booking with escrow work for a guest?",
            a: "Pick a stay, connect your wallet and pay the rent plus the deposit in USDC. The money is locked in the contract, not sent to the host. When you check in, the check-in is confirmed and the host's rent is released. After check-out, the deposit returns to your wallet unless a damage claim is open.",
          },
          {
            q: "When does the host get paid?",
            a: "Within seconds of check-in being confirmed. Before that, the host can already see that the full amount is locked in escrow, so there's no risk in handing over the keys. Blockchain payments can't be charged back, so once the rent is released it's final.",
          },
          {
            q: "What happens if there's damage or a dispute?",
            a: "The deposit stays in escrow. The host opens a claim with evidence, such as photos and messages, and the guest can respond. The claim follows rules that both sides can see before booking, and the outcome is recorded on-chain. The deposit isn't released to either side until the claim is resolved.",
          },
          {
            q: "Is my personal and payment information private?",
            a: "Yes. You pay from your own wallet, so no card or bank details are shared with the host or stored by SafeTrust, and there are no passwords to leak: you approve each step with your wallet. The public ledger shows wallet addresses and amounts, not your name.",
          },
        ],
      },
      {
        id: "technical",
        label: "General & technical",
        items: [
          {
            q: "Do I need a crypto wallet to use SafeTrust?",
            a: "Yes. SafeTrust works with Freighter, a free Stellar wallet for your browser. Install it, create an account and press Connect Wallet. While SafeTrust is on testnet, you use free test funds, not real money.",
          },
          {
            q: "Which currency do I pay in?",
            a: "In USDC, a stablecoin backed by the US dollar, so the price you see doesn't swing like other crypto. Stellar network fees are paid in XLM and cost a fraction of a cent.",
          },
          {
            q: "Does SafeTrust charge fees?",
            a: "On testnet, SafeTrust is free to try: you use test funds and only pay Stellar's tiny network fee in test XLM. Any platform fee for mainnet will be published before launch.",
          },
          {
            q: "Is SafeTrust safe? Has it been audited?",
            a: "Funds are held by an open-source Soroban smart contract, not by a company, and releasing them needs both signatures. Anyone can review the contracts on GitHub. A professional security audit is planned before the mainnet launch. Keep your wallet's recovery phrase safe: no one, including SafeTrust, can recover it for you.",
          },
        ],
      },
    ],
    moreTitle: "Still have questions?",
    moreDesc: "Talk to the team or follow the project as it moves toward mainnet.",
    contact: "Contact us",
    followX: "Follow on X",
    github: "GitHub",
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
      faq: "FAQ",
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
    analyticsNote: "We use privacy-friendly analytics to improve this page.",
  },
};

export default en;
