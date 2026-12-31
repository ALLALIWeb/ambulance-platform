import type { MetadataRoute } from "next";
import { TENANT_MODE, TENANT_NAME } from "@/lib/tenant";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: TENANT_MODE ? TENANT_NAME || "Ambulances" : "Ambulance Proche — إسعاف قريب",
    short_name: TENANT_MODE ? (TENANT_NAME || "Ambulances").slice(0, 12) : "Ambulance",
    description: TENANT_MODE ? "Gestion des ambulances : société et chauffeurs." : "L'ambulance la plus proche de vous, partout au Maroc.",
    // Mode privé : l'application installée ouvre directement la connexion (puis l'espace de l'utilisateur).
    start_url: TENANT_MODE ? "/connexion?source=pwa" : "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#dc2626",
    lang: "fr",
    categories: ["medical", "health"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Appeler le 15", url: "tel:15" },
    ],
  };
}
