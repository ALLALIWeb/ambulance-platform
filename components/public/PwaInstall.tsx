"use client";
import { useEffect, useState } from "react";
import type { Dict } from "@/lib/i18n";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
const DISMISS_KEY = "pwa-install-dismissed";

/** Enregistre le service worker et propose l'installation (Android : bouton natif, iOS : instructions). */
export default function PwaInstall({ d }: { d: Dict }) {
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    const inNativeApp = !!(window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.();
    if (inNativeApp) return;
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    let dismissed = false;
    try { dismissed = localStorage.getItem(DISMISS_KEY) === "1"; } catch {}
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
    if (dismissed || standalone) return;

    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as BIPEvent); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(ua) && /Safari/.test(ua) && !/CriOS|FxiOS/.test(ua)) setIos(true);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const close = () => {
    try { localStorage.setItem(DISMISS_KEY, "1"); } catch {}
    setEvt(null); setIos(false);
  };

  // Le chat d'aide remonte au-dessus de cette bannière tant qu'elle est affichée.
  const shown = !!evt || ios;
  useEffect(() => {
    if (!shown) return;
    document.documentElement.dataset.pwaPrompt = "1";
    return () => { delete document.documentElement.dataset.pwaPrompt; };
  }, [shown]);

  if (!shown) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:end-4 sm:w-96">
      <div className="card flex items-center gap-3 p-2.5 shadow-lg sm:p-4">
        <img src="/icons/icon-192.png" alt="" className="h-9 w-9 rounded-lg sm:h-11 sm:w-11" />
        <div className="min-w-0 flex-1 text-sm">
          <div className="font-semibold">{d.pwa.title}</div>
          <div className={`text-xs text-slate-600 sm:text-sm ${ios ? "" : "max-sm:hidden"}`}>{ios ? d.pwa.iosHint : d.pwa.subtitle}</div>
        </div>
        {evt && (
          <button className="btn-primary btn-sm" onClick={async () => { await evt.prompt(); close(); }}>{d.pwa.install}</button>
        )}
        <button onClick={close} className="btn-ghost btn-sm" aria-label="close">×</button>
      </div>
    </div>
  );
}
