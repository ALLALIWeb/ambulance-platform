"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import type { Locale } from "@/lib/constants";
import type { Contact } from "./faq";

// Le chat (réponses et liste des villes) n'est chargé qu'au premier clic.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

const L = {
  fr: { open: "Une question ?", title: "Aide Ambulance Proche", close: "Fermer", placeholder: "Votre question…", send: "Envoyer" },
  ar: { open: "عندك سؤال؟", title: "مساعدة إسعاف قريب", close: "سد", placeholder: "السؤال ديالك…", send: "صيفط" },
} as const;

export default function ChatLauncher({ locale, contact }: { locale: Locale; contact: Contact }) {
  const [open, setOpen] = useState(false);
  const l = L[locale];
  return (
    <div className="fixed bottom-4 end-4 z-40 flex flex-col items-end gap-3 print:hidden [html[data-pwa-prompt]_&]:bottom-28 sm:[html[data-pwa-prompt]_&]:bottom-40">
      {open && <ChatPanel locale={locale} contact={contact} title={l.title} close={l.close} placeholder={l.placeholder} send={l.send} onClose={() => setOpen(false)} />}
      {!open && (
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog"
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-lift hover:bg-slate-700">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
          {l.open}
        </button>
      )}
    </div>
  );
}
