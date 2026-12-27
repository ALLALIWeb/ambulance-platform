"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Capacitor, registerPlugin } from "@capacitor/core";

/**
 * Actif uniquement dans l'application Android / iOS (Capacitor).
 * - demande l'autorisation des notifications et enregistre le jeton FCM
 * - ouvre la bonne page au toucher d'une notification
 * - bouton retour Android
 *
 * Sur Android, PushNotifications.register() ferme l'application si Firebase (google-services.json)
 * n'est pas configuré : on demande d'abord à l'application (plugin AmbulanceApp) si c'est le cas.
 */
const AmbulanceApp = registerPlugin<{ pushStatus(): Promise<{ ready: boolean }> }>("AmbulanceApp");

async function pushReady() {
  if (Capacitor.getPlatform() !== "android") return true;
  return AmbulanceApp.pushStatus().then((r) => r.ready === true, () => false);
}

export default function NativeBridge() {
  const router = useRouter();
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let cleanup: (() => void) | undefined;
    (async () => {
      const { PushNotifications } = await import("@capacitor/push-notifications");
      const { App } = await import("@capacitor/app");
      const subs = await Promise.all([
        PushNotifications.addListener("registration", ({ value }) => {
          document.cookie = `push-token=${encodeURIComponent(value)}; path=/; max-age=31536000; samesite=lax`;
          fetch("/api/devices", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ token: value, platform: Capacitor.getPlatform() }),
          }).catch(() => {});
        }),
        PushNotifications.addListener("pushNotificationActionPerformed", ({ notification }) => {
          const url = (notification.data as { url?: string } | undefined)?.url;
          if (url && url.startsWith("/")) router.push(url);
        }),
        App.addListener("backButton", ({ canGoBack }) => {
          if (canGoBack) window.history.back();
          else App.minimizeApp();
        }),
      ]);
      cleanup = () => subs.forEach((s) => s.remove());
      if (!(await pushReady())) return;
      if (Capacitor.getPlatform() === "android") {
        await PushNotifications.createChannel({ id: "default", name: "Notifications", importance: 5, sound: "default" }).catch(() => {});
      }
      let perm = await PushNotifications.checkPermissions();
      if (perm.receive === "prompt" || perm.receive === "prompt-with-rationale") perm = await PushNotifications.requestPermissions();
      if (perm.receive === "granted") await PushNotifications.register();
    })();
    return () => cleanup?.();
  }, [router]);
  return null;
}
