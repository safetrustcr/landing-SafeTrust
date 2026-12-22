// App CTA copy. Kept in its own module so the landing can link into frontend-SafeTrust.
const appEn = {
  createAccount: "Create account",
  listProperty: "List your property",
  continueInApp: "Continue in the app",
  openApp: "Open app",
  testnetNote: "Free on Stellar testnet. No real money moves.",
};

const appEs: typeof appEn = {
  createAccount: "Crear cuenta",
  listProperty: "Publica tu propiedad",
  continueInApp: "Continuar en la app",
  openApp: "Abrir la app",
  testnetNote: "Gratis en la red de pruebas de Stellar. No se mueve dinero real.",
};

export type AppCopy = typeof appEn;

export const appCopy = { en: appEn, es: appEs } as const;

export const sourceCodeLabels = { en: "Source code", es: "Código fuente" } as const;
