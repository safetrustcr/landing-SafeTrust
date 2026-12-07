// Spanish copy (Latin American, "tú" form). Same shape as en.ts.
import type en from "./en";

const es: typeof en = {
  meta: {
    title: "SafeTrust — Escrow para alquilar casas y hoteles en Stellar",
    description:
      "Reserva casas y hoteles con el alquiler y el depósito resguardados en un contrato inteligente en Stellar. El anfitrión cobra tras el check-in y el huésped recupera su depósito después del check-out.",
  },

  nav: {
    links: {
      features: "Funciones",
      howItWorks: "Cómo funciona",
      useCase: "Caso de uso · Alquileres",
      contributors: "Colaboradores",
    },
    logoAlt: "Logo de SafeTrust",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    language: "Idioma",
    switchTo: "View in English",
  },

  theme: {
    toggle: "Cambiar tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
  },

  wallet: {
    connect: "Conectar billetera",
    connecting: "Conectando...",
    install: "Instalar Freighter",
    newTab: "(se abre en una pestaña nueva)",
    statusConnecting: "Conectando con Freighter.",
    statusConnected: "Billetera conectada:",
    statusUnavailable: "Freighter no está disponible. Instala Freighter para conectarte.",
    learnMore: "Saber más",
  },

  hero: {
    ariaLabel: "Escrow de SafeTrust para alquilar casas y hoteles",
    badge: "Construido en Stellar",
    headline: "Alquila casas y hoteles con un escrow en el que",
    headlineAccent: "de verdad puedes confiar.",
    subheading:
      "SafeTrust guarda el alquiler y el depósito de garantía en un contrato inteligente en Stellar. El anfitrión cobra cuando se confirma el check-in, y el huésped recupera su depósito después del check-out. Ambos pueden revisar cada paso, y ningún intermediario retiene el dinero.",
    tryBooking: "Prueba una reserva",
    howItWorks: "Cómo funciona",
    trustLabel: "Indicadores de confianza",
    badges: {
      deposit: "Depósito protegido",
      decentralized: "Descentralizado",
      transparent: "Transparente para huésped y anfitrión",
      wallet: "Paga desde tu billetera",
    },
    scroll: "Desplázate hacia abajo para ver más contenido",
  },

  escrowCard: {
    title: "Escrow de reserva",
    active: "● Activo",
    label: "Alquiler + depósito · Casa Níspero, 3 noches",
    progress: "Progreso de la reserva",
    timeline: "Línea de tiempo",
    complete: "Completado",
    inProgress: "En progreso...",
    steps: {
      deposit: "Huésped pagó",
      escrow: "Resguardado en escrow",
      confirmed: "Check-in confirmado",
    },
  },

  promise: {
    eyebrow: "Nuestra promesa",
    headline: "Justo para huéspedes.",
    headlineAccent: "Seguro para anfitriones.",
    description:
      "El alquiler y el depósito esperan en un escrow descentralizado hasta que huésped y anfitrión confirman. Los huéspedes saben que su depósito vuelve. Los anfitriones saben que el dinero de verdad está ahí antes de entregar las llaves. Y cualquiera puede revisar las reglas en el código.",
    badgesLabel: "Señales de confianza de la plataforma",
    verified: "Verificado on-chain",
    cardEyebrow: "Cada reserva incluye",
    guarantees: [
      {
        title: "Alquiler y depósito en un contrato inteligente",
        tag: "soroban",
        desc: "Desde la reserva hasta el check-out, el dinero permanece en un escrow on-chain: no lo tiene el anfitrión, ni lo tenemos nosotros.",
      },
      {
        title: "Se libera solo cuando ambos están de acuerdo",
        tag: "2/2 firmas",
        desc: "El anfitrión cobra al confirmarse el check-in. El depósito vuelve al huésped después del check-out.",
      },
      {
        title: "Reclamos por daños justos",
        tag: "on-chain",
        desc: "Si algo sale mal, los reclamos siguen reglas y evidencia que huésped y anfitrión pueden ver.",
      },
    ],
    miniBadges: ["Protección del depósito", "Sin compartir tu tarjeta", "Pagos en stablecoins"],
  },

  booking: {
    eyebrow: "Caso de uso · Alquileres y estadías",
    headline: "Reserva una casa u hotel,",
    headlineAccent: "protegido por escrow.",
    subtitleBefore: "Elige una estadía y presiona",
    subtitleStrong: "Reservar con escrow",
    subtitleAfter:
      ". El alquiler y el depósito van a un contrato inteligente, no al anfitrión. El anfitrión cobra solo después de tu check-in, y tu depósito vuelve a ti cuando haces el check-out.",
    sides: [
      {
        who: "Para huéspedes",
        points: [
          "Tu depósito vuelve automáticamente después del check-out. Sin perseguir al anfitrión.",
          "Privado por diseño: pagas desde tu billetera. El anfitrión nunca ve tu tarjeta ni tus datos bancarios.",
          "Mira dónde está tu dinero en cualquier momento, on-chain.",
        ],
      },
      {
        who: "Para anfitriones",
        points: [
          "El pago completo queda bloqueado antes de que entregues las llaves.",
          "Cobra segundos después del check-in. Los pagos en blockchain no se pueden revertir con contracargos.",
          "Los reclamos por daños se cubren con el depósito que ya está en escrow.",
        ],
      },
    ],
  },

  showcase: {
    numberLocale: "es-CR",
    listLabel: "Estadías de ejemplo",
    kinds: {
      Apartment: "Apartamento",
      House: "Casa",
      Hotel: "Hotel",
      "Beach house": "Casa de playa",
    },
    listings: {
      "casa-nispero": { title: "Casa Níspero, Barrio Escalante", extra: "acepta mascotas" },
      "jardin-heredia": { title: "Casa Jardín de Heredia", extra: "acepta mascotas" },
      "hotel-tamarindo": { title: "Hotel Playa Tamarindo", extra: "acceso a piscina" },
      "brisa-del-puerto": { title: "Brisa del Puerto", extra: "sin mascotas" },
    },
    promoted: "Destacado",
    perNight: "/ noche",
    save: "Guardar {title}",
    unsave: "Quitar {title} de favoritos",
    bed: "hab.",
    beds: "hab.",
    bath: "baño",
    baths: "baños",
    book: "Reservar",
    selected: "Seleccionado",
    nights: "Noches",
    fewerNights: "Menos noches",
    moreNights: "Más noches",
    night: "noche",
    nightsPlural: "noches",
    deposit: "Depósito de garantía",
    protection: "Protección con escrow inteligente",
    included: "Incluido",
    locked: "Bloqueado en escrow",
    locking: "Bloqueando fondos…",
    inProgress: "Escrow en progreso…",
    booked: "Reservado · prueba otra estadía",
    bookWithEscrow: "Reservar con escrow",
    messageHost: "Escribir al anfitrión",
    messageNote:
      "Conversa con el anfitrión dentro de la app de SafeTrust. Tu dinero sigue en escrow mientras hablan. No se paga nada hasta que ambos confirmen.",
    flowLabel: "Estado del escrow",
    stages: [
      { title: "Fondos bloqueados en escrow", sub: "Alquiler + depósito en un contrato Soroban" },
      { title: "El huésped confirma el check-in", sub: "El anfitrión no puede tocar los fondos antes" },
      { title: "Liberado al anfitrión", sub: "Depósito devuelto tras el check-out" },
    ],
    released: "El anfitrión recibe {rent} · {deposit} vuelven a ti",
  },

  discover: {
    eyebrow: "Capacidades",
    headline: "Escrow hecho para",
    headlineAccent: "alquileres y estadías",
    lead: "Todo lo que un huésped y un anfitrión necesitan para confiar el uno en el otro, de la reserva al check-out. Descentralizado, transparente y privado por diseño.",
    scale: {
      badge: "● En vivo en testnet",
      title: "Construido en Stellar",
      muted: "Sobre lo que corre cada escrow de reserva hoy",
      settlement: "LIQUIDACIÓN",
      release: "PARA LIBERAR",
    },
    features: [
      { title: "Escrow inteligente", tag: "Seguridad", desc: "El alquiler y el depósito quedan bloqueados en un contrato que necesita a huésped y anfitrión para liberarse." },
      { title: "Construido en Stellar", tag: "Red", desc: "Pagos de bajo costo y contratos inteligentes Soroban en la red Stellar." },
      { title: "Pagos rápidos", tag: "Velocidad", desc: "El dinero se mueve en segundos una vez confirmado el check-in o el check-out." },
      { title: "Historial claro", tag: "Transparencia", desc: "Cada reserva deja un registro on-chain que huésped y anfitrión pueden revisar." },
    ],
  },

  benefits: {
    eyebrow: "POR QUÉ SAFETRUST",
    headline: "Beneficios clave para",
    headlineAccent: "huéspedes y anfitriones",
    subtitle: "Ocho razones para alquilar con SafeTrust en lugar de enviarle dinero a un desconocido.",
    tabsLabel: "Categorías de funciones",
    tabs: { all: "Todo", security: "Seguridad", payments: "Pagos", trust: "Confianza" },
    features: {
      "secure-escrow": {
        title: "Escrow seguro, resguardado por código.",
        desc: "El alquiler y los depósitos quedan bloqueados en contratos inteligentes Soroban en Stellar: verificables, y ninguna parte puede tomarlos por sí sola.",
      },
      "instant-transactions": { title: "Pagos rápidos al anfitrión", desc: "Los anfitriones cobran segundos después del check-in." },
      "decentralized-trust": { title: "Confianza descentralizada", desc: "Ninguna plataforma de reservas retiene el dinero en el medio." },
      "real-time-tracking": { title: "Seguimiento en tiempo real", desc: "Huésped y anfitrión ven el estado de la reserva en cada paso." },
      "fair-dispute-resolution": { title: "Resolución justa de disputas", desc: "Los reclamos por daños siguen reglas que ambas partes pueden ver." },
      "cost-efficient": { title: "Costos mínimos", desc: "Las comisiones de la red Stellar cuestan una fracción de centavo." },
      "enhanced-security": { title: "Pagos privados", desc: "Paga desde tu billetera. Ni tu tarjeta ni tus datos bancarios llegan al anfitrión." },
      "multi-currency": { title: "Pagos en stablecoins", desc: "Paga el alquiler en USDC, para que los precios no fluctúen." },
    },
    metric: { label: "REGLA DE LIBERACIÓN", value: "2 de 2 firmas" },
  },

  howItWorks: {
    ariaLabel: "Cómo funciona un escrow de alquiler de SafeTrust",
    eyebrow: "CÓMO FUNCIONA",
    headline: "Cuatro pasos.",
    headlineAccent: "Cero intermediarios.",
    subtitle: "De la reserva al check-out: cada estadía sigue el mismo flujo transparente.",
    steps: [
      { title: "El huésped reserva", description: "El alquiler y el depósito se bloquean en escrow al reservar." },
      { title: "Resguardado on-chain", description: "El dinero espera en el contrato. Nadie puede tomarlo por sí solo." },
      { title: "Check-in confirmado", description: "Huésped y anfitrión confirman el check-in." },
      { title: "Liberación automática", description: "El anfitrión cobra. El depósito vuelve al huésped después del check-out." },
    ],
    status: { completed: "COMPLETADO", "in-progress": "EN PROGRESO", pending: "PENDIENTE" },
    ctaText: "¿Quieres verlo con una reserva real?",
    ctaButton: "Prueba una reserva →",
  },

  security: {
    title: "Seguridad en cada estadía",
    subtitle: "Protección para huésped y anfitrión, de la reserva al check-out.",
    cards: [
      {
        title: "Fondos bloqueados por contrato inteligente",
        description: "Ni el huésped, ni el anfitrión, ni SafeTrust pueden mover el dinero por sí solos.",
        factLabel: "Regla de liberación",
        factValue: "2 de 2",
        note: "Contrato inteligente Soroban",
      },
      {
        title: "Firmas con billetera",
        description: "Huéspedes y anfitriones aprueban cada paso con su propia billetera. Sin contraseñas ni números de tarjeta que filtrar.",
        factLabel: "Firma con",
        factValue: "Freighter",
        note: "No guardamos contraseñas",
      },
      {
        title: "Registros abiertos y verificables",
        description: "Cada paso de la reserva queda registrado en Stellar, para que ambas partes puedan verificarlo.",
        factLabel: "Red",
        factValue: "Stellar testnet",
        note: "Contratos de código abierto · Auditoría planificada",
      },
    ],
  },

  contributors: {
    eyebrow: "Colaboradores",
    title: "Conoce a quienes construyen SafeTrust",
    subtitle:
      "Celebramos a los desarrolladores que llevan seguridad y confianza al alquiler de casas y hoteles. Una comunidad vibrante de {count} colaboradores.",
    logoAlt: "Logo de SafeTrust",
    logoLabel: "Logo de Safetrustcr y escrows seguros",
    placeholder: "Colaborador",
    commits: "Commits",
    profile: "Perfil",
    avatarAlt: "Avatar de GitHub de {login}",
  },

  finalCta: {
    eyebrow: "Empieza hoy",
    headline: "¿Listo para reservar tu próxima estadía",
    headlineAccent: "con escrow?",
    description:
      "Los huéspedes recuperan su depósito sin perseguir a nadie. Los anfitriones cobran en cuanto se confirma el check-in. Conecta tu billetera y empieza en minutos.",
    readCode: "Ver el código",
    stats: ["En vivo en Stellar testnet", "Contratos inteligentes Soroban", "Código abierto"],
  },

  footer: {
    stayUpdated: "Mantente al día",
    followDesc: "Sigue a SafeTrust para enterarte de versiones en testnet y noticias del lanzamiento.",
    followX: "Seguir en X",
    starGithub: "Estrella en GitHub",
    columns: {
      product: "Producto",
      openSource: "Código abierto",
      community: "Comunidad",
      builtWith: "Construido con",
    },
    links: {
      howItWorks: "Cómo funciona",
      rentals: "Alquileres y estadías",
      features: "Funciones",
      security: "Seguridad",
      contributors: "Colaboradores",
      github: "GitHub",
      contracts: "Contratos inteligentes",
      webApp: "App web",
      backend: "Backend",
      issue: "Reportar un problema",
      x: "X (Twitter)",
      contact: "Contáctanos",
      freighter: "Billetera Freighter",
      scf: "Stellar Community Fund",
    },
    rights: "Todos los derechos reservados.",
  },
};

export default es;
