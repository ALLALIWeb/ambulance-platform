import type { CapacitorConfig } from "@capacitor/cli";

/**
 * L'application charge la plateforme en ligne (même code que le site) :
 * toute mise à jour du site est immédiatement dans l'application, sans republier sur les stores.
 * Les fonctions natives (notifications push, bouton retour) passent par le pont Capacitor.
 *
 * Adresse de production : https://www.ambulances.ma (modifiable avec APP_URL=... npx cap sync).
 */
const APP_URL = process.env.APP_URL ?? "https://www.ambulances.ma";
const host = new URL(APP_URL).hostname;

const config: CapacitorConfig = {
  appId: "ma.ambulanceproche.pro",
  appName: "Ambulance Pro",
  webDir: "www",
  server: {
    url: `${APP_URL}/fr/connexion`,
    allowNavigation: [host, host.replace(/^www\./, ""), `*.${host.replace(/^www\./, "")}`, "*.supabase.co"],
    cleartext: false,
  },
  android: { allowMixedContent: false },
  ios: { contentInset: "always" },
  plugins: {
    PushNotifications: { presentationOptions: ["badge", "sound", "alert"] },
  },
};

export default config;
