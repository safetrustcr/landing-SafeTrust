// Spanish copy (Latin American, "tú" form). Same shape as en.ts.
import type en from "./en";

const es: typeof en = {
  meta: {
    title: "SafeTrust — Escrow para alquilar casas y hoteles en Stellar",
    description:
      "Reserva casas y hoteles con el pago resguardado en escrow en Stellar. El anfitrión cobra cuando la estadía termina sin una disputa.",
    ogImage: "/og/safetrust-es.png",
    ogImageAlt:
      "SafeTrust: reserva estadías con tu pago resguardado en escrow en Stellar",
  },

  nav: {
    links: {
      features: "Funciones",
      howItWorks: "Cómo funciona",
      rentals: "Alquileres",
      faq: "Preguntas",
    },
    logoAlt: "Logo de SafeTrust",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    language: "Idioma",
    switchTo: "View in English",
  },

  // Shown on / to visitors whose browser prefers Spanish
  langSuggest: {
    question: "¿Prefieres español?",
    link: "Ver en español",
    dismiss: "Cerrar",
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
    wrongNetwork: "Cambia Freighter a Testnet para probar SafeTrust. Settings → Network → Testnet.",
    fund: "Obtener XLM de prueba",
    funding: "Enviando…",
    funded: "XLM de prueba enviados a tu billetera.",
    alreadyFunded: "Esta billetera ya tiene XLM de prueba.",
    fundError: "No se pudieron enviar XLM de prueba ahora. Inténtalo de nuevo.",
  },

  walletGuide: {
    title: "Configura tu billetera de prueba en 3 pasos",
    intro: "SafeTrust corre en Stellar testnet, así que todo aquí usa fondos de prueba gratuitos.",
    step1Title: "Instala Varial (antes Freighter).",
    step1Body: "Es una billetera gratuita de Stellar para tu navegador.",
    step1Link: "Obtener Varial",
    step2Title: "Cambia a Testnet.",
    step2Body: "En Varial, abre Settings → Network y elige Testnet.",
    step3Title: "Vuelve y conéctate.",
    step3Body: "Presiona Conectar billetera y luego usa Obtener XLM de prueba para fondear tu billetera.",
    testnetNote: "No se mueve dinero real en testnet.",
    mobile: "La extensión de Varial (antes Freighter) funciona en una computadora (Chrome, Firefox, Brave o Edge). Abre esta página ahí para conectarte.",
    close: "Cerrar",
    newTab: "(se abre en una pestaña nueva)",
  },

  hero: {
    ariaLabel: "Escrow de SafeTrust para alquilar casas y hoteles",
    badge: "Construido en Stellar",
    headline: "Alquileres con escrow en el que puedes",
    headlineAccent: "confiar.",
    subheadingLine1: "Pago protegido por escrow inteligente.",
    subheadingLine2: "Liberado tras la aprobación del huésped; un resolutor decide las disputas.",
    tryBooking: "Prueba una reserva",
    howItWorks: "Cómo funciona",
  },

  escrowCard: {
    title: "Escrow de reserva",
    steps: {
      booked: "Reservado",
      secured: "Asegurado",
      released: "Liberado",
    },
  },

  promise: {
    eyebrow: "Nuestra promesa",
    headline: "Justo para huéspedes.",
    headlineAccent: "Seguro para anfitriones.",
    description:
      "El pago queda bloqueado en Stellar hasta que termina la estadía: las reglas son visibles para huésped y anfitrión antes de pagar.",
    cardTitle: "Escrow de reserva",
    verified: "Verificado on-chain",
    cardEyebrow: "Detalles de la reserva",
    guest: "Huésped",
    host: "Anfitrión",
    guarantees: [
      { title: "Pago resguardado en un contrato inteligente", tag: "escrow", sub: "Bloqueado en Stellar desde la reserva hasta el final de la estadía" },
      { title: "Se libera cuando termina la estadía", tag: "huésped aprueba", sub: "El huésped aprueba y se firma la liberación" },
      { title: "Reclamos por daños justos", tag: "on-chain", sub: "Reglas y evidencia visibles para ambos" },
    ],
    viewContract: "Ver contrato completo",
  },

  booking: {
    eyebrow: "Caso de uso · Alquileres y estadías",
    headline: "Reserva una casa u hotel,",
    headlineAccent: "protegido por escrow.",
    subtitleBefore: "Elige una estadía y presiona",
    subtitleStrong: "Reservar con escrow",
    subtitleAfter:
      ". El pago va a un escrow inteligente, no al anfitrión. Cuando la estadía termina sin disputa, se libera al anfitrión.",
    sides: [
      {
        who: "Para huéspedes",
        points: [
          "Apruebas la finalización después de la estadía. Si no hay disputa, se libera el pago.",
          "Privado por diseño: pagas desde tu billetera. El anfitrión nunca ve tu tarjeta ni tus datos bancarios.",
          "Mira dónde está tu dinero en cualquier momento, on-chain.",
        ],
      },
      {
        who: "Para anfitriones",
        points: [
          "El pago completo queda bloqueado antes de que entregues las llaves.",
          "Cobra cuando se aprueba la estadía. Los pagos en blockchain no se pueden revertir con contracargos.",
          "Las disputas van a un resolutor en lugar de una discusión por mensajes.",
        ],
      },
    ],
    app: {
      title: "Míralo en la app de SafeTrust",
      subtitle: "Pantallas reales de la app en testnet: encuentra una estadía, compara lugares, reserva con escrow y publica tu propio lugar como anfitrión.",
      open: "abrir la captura en tamaño completo (pestaña nueva)",
      screens: [
        {
          tab: "Alquilar",
          title: "Encuentra una estadía en cualquier parte de Costa Rica",
          desc: "Filtra por categoría, precio y provincia, y mira cada lugar en el mapa.",
          alt: "Página de alquileres de SafeTrust con destinos, filtros, tarjetas de apartamentos y un mapa de Costa Rica con precios.",
        },
        {
          tab: "Apartamentos",
          title: "Compara lugares de un vistazo",
          desc: "Precio, habitaciones, baños y política de mascotas en cada tarjeta, con Reservar y Escribir al anfitrión a un clic.",
          alt: "Cuadrícula de tarjetas de apartamentos con precio por noche, dirección, habitaciones, mascotas, baños y botones para reservar y escribir al anfitrión.",
        },
        {
          tab: "Casa Níspero",
          title: "Reserva con escrow",
          desc: "Esta captura antigua de testnet muestra un desglose de reserva anterior; el modelo actual mantiene un solo pago en escrow durante la estadía.",
          alt: "Captura antigua del anuncio de Casa Níspero en SafeTrust testnet a $86 por noche, con un depósito de garantía de $172 y el botón Book with Escrow; el desglose es ilustrativo y no representa el modelo de pago actual.",
        },
        {
          tab: "Panel del anfitrión",
          title: "Los anfitriones publican sus lugares",
          desc: "Los anfitriones agregan hoteles y apartamentos desde su panel. Por ahora este formulario es una demo, así que no se guarda nada.",
          alt: "Panel del anfitrión en modo oscuro con un formulario New Hotel para nombre, dirección, zona, coordenadas, descripción e imagen.",
        },
      ],
    },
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
    taxesAndFees: "Impuestos y tarifas",
    exampleNote: "Solo ejemplo. Los montos finales se muestran en la app antes de pagar.",
    protection: "Protección con escrow inteligente",
    included: "Incluido",
    locked: "Bloqueado en escrow",
    locking: "Bloqueando fondos…",
    inProgress: "Escrow en progreso…",
    booked: "Reservado · prueba otra estadía",
    bookWithEscrow: "Reservar con escrow",
    messageHost: "Escribir al anfitrión",
    messageNote:
      "Conversa con el anfitrión dentro de la app de SafeTrust. El pago permanece en escrow durante la estadía. El huésped aprueba la finalización; un resolutor decide las disputas.",
    flowLabel: "Estado del escrow",
    stages: [
      { title: "Pago bloqueado en escrow", sub: "Resguardado por un contrato inteligente en Stellar" },
      { title: "Estadía en curso", sub: "El anfitrión aún no puede tocar el pago" },
      { title: "Liberado al anfitrión", sub: "Tras la aprobación del huésped; las disputas van a un resolutor" },
    ],
    released: "El anfitrión recibe {rent} · escrow cerrado",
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
      releaseValue: "Tras aprobación del huésped",
    },
    features: [
      { title: "Escrow inteligente", tag: "Seguridad", desc: "El pago de la reserva queda en un contrato inteligente durante la estadía y se libera cuando el huésped aprueba o un resolutor decide una disputa." },
      { title: "Construido en Stellar", tag: "Red", desc: "Pagos de bajo costo y contratos inteligentes Soroban en la red Stellar." },
      { title: "Pagos rápidos", tag: "Velocidad", desc: "Tras la aprobación del huésped, el pago se liquida en Stellar en segundos, salvo que haya una disputa." },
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
        desc: "El pago de la reserva permanece en un contrato inteligente Soroban en Stellar durante la estadía y se libera tras la aprobación del huésped o la decisión de un resolutor.",
      },
      "instant-transactions":       { title: "Pagos rápidos al anfitrión", desc: "El pago se liquida en segundos después de que el huésped aprueba la finalización, salvo que haya una disputa." },
      "decentralized-trust": { title: "Confianza descentralizada", desc: "Ninguna plataforma de reservas retiene el dinero en el medio." },
      "real-time-tracking": { title: "Seguimiento en tiempo real", desc: "Huésped y anfitrión ven el estado de la reserva en cada paso." },
      "fair-dispute-resolution": { title: "Resolución justa de disputas", desc: "Los reclamos por daños siguen reglas que ambas partes pueden ver." },
      "cost-efficient": { title: "Costos mínimos", desc: "Las comisiones de la red Stellar cuestan una fracción de centavo." },
      "enhanced-security": { title: "Pagos privados", desc: "Paga desde tu billetera. Ni tu tarjeta ni tus datos bancarios llegan al anfitrión." },
      "multi-currency": { title: "Pagos en stablecoins", desc: "Paga el alquiler en USDC, para que los precios no fluctúen." },
    },
    metric: { label: "REGLA DE LIBERACIÓN", value: "Aprobación del huésped" },
  },

  howItWorks: {
    ariaLabel: "Cómo funciona un escrow de alquiler de SafeTrust",
    eyebrow: "CÓMO FUNCIONA",
    headline: "Cuatro pasos.",
    headlineAccent: "Cero intermediarios.",
    subtitle: "De la reserva al check-out: cada estadía sigue el mismo flujo transparente.",
    steps: [
      { title: "El huésped reserva", description: "El pago de la reserva se bloquea en escrow." },
      { title: "Resguardado on-chain", description: "El pago espera en el contrato durante la estadía." },
      { title: "Estadía completada", description: "El huésped aprueba la finalización." },
      { title: "Liberado al anfitrión", description: "Se libera el pago. Las disputas van a un resolutor." },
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
        description: "El pago permanece sujeto a las reglas del escrow hasta que termina la estadía o un resolutor decide una disputa.",
        factLabel: "Regla de liberación",
        factValue: "Aprobación del huésped",
        note: "Contrato inteligente Soroban",
      },
      {
        title: "Firmas con billetera",
        description: "El huésped aprueba la finalización con una firma de billetera; un resolutor decide las disputas. Sin contraseñas ni números de tarjeta que filtrar.",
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

  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Tenemos todas las respuestas",
    titleAccent: "que necesitas",
    subtitle:
      "Preguntas comunes sobre SafeTrust, cómo el escrow protege a huéspedes y anfitriones, y la tecnología detrás.",
    tabsLabel: "Categorías de preguntas",
    categories: [
      {
        id: "about",
        label: "Sobre SafeTrust",
        items: [
          {
            q: "¿Qué es SafeTrust?",
            a: "SafeTrust es una plataforma de escrow para alquilar casas y reservar estadías en hoteles. Al reservar, el pago completo queda bloqueado en un contrato inteligente de Stellar durante la estadía, en lugar de ir directo al anfitrión o a una empresa de reservas. El huésped aprueba la finalización y el pago se libera; un resolutor decide cualquier disputa.",
          },
          {
            q: "¿Qué problemas tienen hoy las plataformas de alquiler y reservas?",
            a: "Los huéspedes suelen enviar dinero a personas que no conocen y esperar que el lugar sea real, por eso los anuncios falsos y las estafas son comunes. Los depósitos pueden quedar retenidos durante semanas o no devolverse sin una razón clara. Los anfitriones sufren contracargos y cancelaciones después de haber entregado las llaves. Y las grandes plataformas están en el medio: retienen el dinero, cobran comisiones altas y deciden las disputas a puerta cerrada.",
          },
          {
            q: "¿Cómo los resuelve SafeTrust?",
            a: "El pago espera en un escrow on-chain durante la estadía. El huésped aprueba la finalización, se firma la liberación y el anfitrión recibe el pago; si surge una disputa, un resolutor decide. Los anfitriones ven el pago completo bloqueado antes de entregar las llaves y ambas partes pueden revisar el registro on-chain.",
          },
          {
            q: "¿Sobre qué está construido SafeTrust?",
            a: "Sobre Stellar, con contratos inteligentes Soroban. Stellar liquida pagos en unos 5 segundos por una fracción de centavo y soporta stablecoins como USDC. SafeTrust ya está en vivo en Stellar testnet y su código es abierto en GitHub.",
          },
        ],
      },
      {
        id: "users",
        label: "Para huéspedes y anfitriones",
        items: [
          {
            q: "¿Cómo funciona una reserva con escrow para el huésped?",
            a: "Elige una estadía, conecta tu billetera y paga el total de la reserva en USDC. El pago queda bloqueado en el contrato durante la estadía, no se envía al anfitrión. Al terminar, el huésped aprueba la finalización para liberar el pago, salvo que haya una disputa.",
          },
          {
            q: "¿Cuándo cobra el anfitrión?",
            a: "Después de que el huésped aprueba la finalización, el pago se liquida en Stellar en segundos. Antes de eso, el anfitrión puede ver que el pago completo está bloqueado en escrow. Si hay una disputa, un resolutor decide según las reglas del escrow.",
          },
          {
            q: "¿Qué pasa si hay daños o una disputa?",
            a: "El pago permanece en escrow. El anfitrión o el huésped puede abrir una disputa y aportar evidencia; un resolutor decide según las reglas del escrow y el resultado queda registrado on-chain.",
          },
          {
            q: "¿Mi información personal y de pago es privada?",
            a: "Sí. Pagas desde tu propia billetera, así que ni tu tarjeta ni tus datos bancarios se comparten con el anfitrión ni los guarda SafeTrust, y no hay contraseñas que filtrar: apruebas cada paso con tu billetera. El registro público muestra direcciones de billetera y montos, no tu nombre.",
          },
        ],
      },
      {
        id: "technical",
        label: "General y técnico",
        items: [
          {
            q: "¿Necesito una billetera cripto para usar SafeTrust?",
            a: "Sí. SafeTrust funciona con Freighter, una billetera gratuita de Stellar para tu navegador. Instálala, crea una cuenta y presiona Conectar billetera. Mientras SafeTrust esté en testnet, usas fondos de prueba gratuitos, no dinero real.",
          },
          {
            q: "¿En qué moneda pago?",
            a: "En USDC, una stablecoin respaldada por el dólar estadounidense, así que el precio que ves no fluctúa como otras criptomonedas. Las comisiones de la red Stellar se pagan en XLM y cuestan una fracción de centavo.",
          },
          {
            q: "¿SafeTrust cobra comisiones?",
            a: "En testnet, probar SafeTrust es gratis: usas fondos de prueba y solo pagas la mínima comisión de red de Stellar en XLM de prueba. Cualquier comisión de la plataforma para mainnet se publicará antes del lanzamiento.",
          },
          {
            q: "¿Es seguro SafeTrust? ¿Está auditado?",
            a: "Los fondos permanecen en un contrato inteligente Soroban de código abierto. La liberación sigue las reglas del escrow y la firma de liberación configurada; un resolutor decide las disputas. Cualquiera puede revisar los contratos en GitHub. Hay una auditoría de seguridad profesional planificada antes del lanzamiento en mainnet.",
          },
        ],
      },
    ],
    moreTitle: "¿Todavía tienes preguntas?",
    moreDesc: "Habla con el equipo o sigue el proyecto en su camino a mainnet.",
    contact: "Contáctanos",
    followX: "Seguir en X",
    github: "GitHub",
  },

  finalCta: {
    eyebrow: "Empieza hoy",
    headline: "¿Listo para reservar tu próxima estadía",
    headlineAccent: "con escrow?",
    description:
      "El pago permanece protegido durante la estadía y se libera tras la aprobación del huésped. Conecta tu billetera y empieza en minutos.",
    waitlistLead: "¿Aún no quieres conectar una billetera? Únete a la beta.",
    readCode: "Ver el código",
    stats: ["En vivo en Stellar testnet", "Contratos inteligentes Soroban", "Código abierto"],
  },

  waitlist: {
    title: "Únete a la beta",
    description: "Recibe acceso anticipado y novedades del lanzamiento. Un correo cuando haya algo para probar.",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "tu@correo.com",
    roleLabel: "Me interesa como",
    roles: { guest: "Huésped", host: "Anfitrión", both: "Ambos" },
    submit: "Unirme a la beta",
    consent: "Solo te escribiremos sobre SafeTrust. Puedes darte de baja cuando quieras.",
    invalid: "Escribe un correo válido.",
    sending: "Enviando…",
    success: "¡Listo, ya estás en la lista!",
    error: "Algo salió mal. Inténtalo de nuevo o escribe a safetrustcr@gmail.com.",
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
      faq: "Preguntas frecuentes",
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
    analyticsNote: "Usamos analíticas respetuosas con tu privacidad para mejorar esta página.",
  },
};

export default es;
