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
      rentals: "Alquileres",
      faq: "Preguntas",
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
    wrongNetwork: "Cambia Freighter a Testnet para probar SafeTrust. Settings → Network → Testnet.",
    fund: "Obtener XLM de prueba",
    funding: "Enviando…",
    funded: "XLM de prueba enviados a tu billetera.",
    alreadyFunded: "Esta billetera ya tiene XLM de prueba.",
  },

  walletGuide: {
    title: "Configura tu billetera de prueba en 3 pasos",
    intro: "SafeTrust corre en Stellar testnet, así que todo aquí usa fondos de prueba gratuitos.",
    step1Title: "Instala Freighter.",
    step1Body: "Es una billetera gratuita de Stellar para tu navegador.",
    step1Link: "Obtener Freighter",
    step2Title: "Cambia a Testnet.",
    step2Body: "En Freighter, abre Settings → Network y elige Testnet.",
    step3Title: "Vuelve y conéctate.",
    step3Body: "Presiona Conectar billetera y luego usa Obtener XLM de prueba para fondear tu billetera.",
    testnetNote: "No se mueve dinero real en testnet.",
    mobile: "La extensión de Freighter funciona en una computadora (Chrome, Firefox, Brave o Edge). Abre esta página ahí para conectarte.",
    close: "Cerrar",
    newTab: "(se abre en una pestaña nueva)",
  },

  hero: {
    ariaLabel: "Escrow de SafeTrust para alquilar casas y hoteles",
    badge: "Construido en Stellar",
    headline: "Alquileres con escrow en el que puedes",
    headlineAccent: "confiar.",
    subheadingLine1: "Alquiler y depósito protegidos por contrato inteligente.",
    subheadingLine2: "Pago en el check-in, reembolso en el check-out.",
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
      "El alquiler y el depósito quedan bloqueados en Stellar hasta que ambos confirman: sin intermediarios y con reglas verificables.",
    cardTitle: "Escrow de reserva",
    verified: "Verificado on-chain",
    cardEyebrow: "Detalles de la reserva",
    guest: "Huésped",
    host: "Anfitrión",
    guarantees: [
      { title: "Alquiler y depósito en un contrato inteligente", tag: "soroban", sub: "Bloqueados en Stellar de la reserva al check-out" },
      { title: "Se libera solo cuando ambos están de acuerdo", tag: "2/2 firmas", sub: "Firmas de huésped y anfitrión" },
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
          desc: "Antes de pagar, el anuncio muestra el alquiler, el depósito de garantía y la protección escrow que guarda ambos.",
          alt: "Página del anuncio Casa Níspero a $86 por noche, con depósito de garantía de $172, protección escrow incluida y botón Book with Escrow.",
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
      releaseValue: "2 de 2",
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
            a: "SafeTrust es una plataforma de escrow descentralizado para alquilar casas y reservar estadías en hoteles. Cuando un huésped reserva, el alquiler y el depósito de garantía se bloquean en un contrato inteligente en Stellar, en lugar de ir directo al anfitrión o a una empresa de reservas. El anfitrión cobra cuando se confirma el check-in, y el depósito vuelve al huésped después del check-out.",
          },
          {
            q: "¿Qué problemas tienen hoy las plataformas de alquiler y reservas?",
            a: "Los huéspedes suelen enviar dinero a personas que no conocen y esperar que el lugar sea real, por eso los anuncios falsos y las estafas son comunes. Los depósitos pueden quedar retenidos durante semanas o no devolverse sin una razón clara. Los anfitriones sufren contracargos y cancelaciones después de haber entregado las llaves. Y las grandes plataformas están en el medio: retienen el dinero, cobran comisiones altas y deciden las disputas a puerta cerrada.",
          },
          {
            q: "¿Cómo los resuelve SafeTrust?",
            a: "El dinero espera en un escrow on-chain que nadie puede mover por sí solo: ni el huésped, ni el anfitrión, ni SafeTrust. Para liberarlo se necesitan ambas partes (2 de 2 firmas). Los anfitriones ven que el pago completo está bloqueado antes de entregar las llaves, y los huéspedes saben que su depósito vuelve automáticamente. Cada paso queda registrado en Stellar para que ambos puedan verificarlo, y los reclamos por daños siguen reglas y evidencia que los dos pueden ver.",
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
            a: "Elige una estadía, conecta tu billetera y paga el alquiler más el depósito en USDC. El dinero queda bloqueado en el contrato, no se envía al anfitrión. Cuando llegas, se confirma el check-in y se libera el alquiler del anfitrión. Después del check-out, el depósito vuelve a tu billetera, salvo que haya un reclamo por daños abierto.",
          },
          {
            q: "¿Cuándo cobra el anfitrión?",
            a: "Segundos después de confirmarse el check-in. Antes de eso, el anfitrión ya puede ver que el monto completo está bloqueado en escrow, así que entregar las llaves no tiene riesgo. Los pagos en blockchain no se pueden revertir con contracargos, así que una vez liberado el alquiler, es definitivo.",
          },
          {
            q: "¿Qué pasa si hay daños o una disputa?",
            a: "El depósito se queda en escrow. El anfitrión abre un reclamo con evidencia, como fotos y mensajes, y el huésped puede responder. El reclamo sigue reglas que ambas partes pueden ver antes de reservar, y el resultado queda registrado on-chain. El depósito no se libera a ninguna de las partes hasta que el reclamo se resuelve.",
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
            a: "Los fondos los resguarda un contrato inteligente Soroban de código abierto, no una empresa, y liberarlos requiere ambas firmas. Cualquiera puede revisar los contratos en GitHub. Hay una auditoría de seguridad profesional planificada antes del lanzamiento en mainnet. Guarda bien la frase de recuperación de tu billetera: nadie, ni siquiera SafeTrust, puede recuperarla por ti.",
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
