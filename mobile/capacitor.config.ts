import type { CapacitorConfig } from "@capacitor/cli";

/**
 * L'application charge la plateforme en ligne (même code que le site) :
 * toute mise à jour du site est immédiatement dans l'application, sans republier sur les stores.
 * Les fonctions natives (notifications push, bouton retour) passent par le pont Capacitor.
 *
 * ➜ Remplacez APP_URL par votre domaine de production avant de compiler.
 */
const APP_URL = process.env.APP_URL ?? "https://www.exemple.ma";
const host = new URL(APP_URL).hostname;

const config: CapacitorConfig = {
  appId: "ma.ambulanceproche.pro",
  appName: "Ambulance Pro",
  webDir: "www",
  server: {
    url: `${APP_URL}/fr/connexion`,
    allowNavigation: [host, `*.${host.replace(/^www\./, "")}`, "*.supabase.co"],
    cleartext: false,
  },
  android: { allowMixedContent: false },
  ios: { contentInset: "always" },
  plugins: {
    PushNotifications: { presentationOptions: ["badge", "sound", "alert"] },
  },
};

export default config;
