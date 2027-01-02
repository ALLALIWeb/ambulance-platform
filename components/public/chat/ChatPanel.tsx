"use client";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/constants";
import { answer, texts, type Answer, type Contact } from "./faq";

type Msg = { me?: boolean; locale: Locale; a: Answer };

export default function ChatPanel({ locale, contact, title, close, placeholder, send, onClose }: {
  locale: Locale; contact: Contact; title: string; close: string; placeholder: string; send: string; onClose: () => void;
}) {
  const t = texts(locale);
  const [msgs, setMsgs] = useState<Msg[]>([{ locale, a: { text: t.hello, chips: [...t.chips] } }]);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [msgs]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const ask = (text: string) => {
    const question = text.trim().slice(0, 300);
    if (!question) return;
    const r = answer(question, locale, contact);
    setMsgs((m) => [...m, { me: true, locale: r.locale, a: { text: question } }, { locale: r.locale, a: r.answer }]);
    setQ("");
  };

  return (
    <div role="dialog" aria-modal="false" aria-label={title} className="card flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden shadow-lift">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-900 px-4 py-3 text-white">
        <p className="font-bold">{title}</p>
        <button type="button" onClick={onClose} className="rounded-full px-2 py-1 text-lg leading-none hover:bg-white/10" aria-label={close}>×</button>
      </div>
      <div ref={list} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} dir={m.locale === "ar" ? "rtl" : "ltr"} className={m.me ? "flex justify-end" : "space-y-2"}>
            <p className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm ${m.me ? "bg-brand-600 text-white" : "bg-white text-slate-800 shadow-sm ring-1 ring-slate-200/70"}`}>{m.a.text}</p>
            {!!m.a.actions?.length && (
              <div className="flex flex-wrap gap-2">
                {m.a.actions.map((x) => (
                  <a key={x.href} href={x.href} onClick={x.kind === "link" ? onClose : undefined}
                    {...(x.kind === "wa" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${x.kind === "tel" ? "btn-primary" : x.kind === "wa" ? "btn-green" : "btn-outline"} btn-sm`}>{x.label}</a>
                ))}
              </div>
            )}
            {!!m.a.chips?.length && i === msgs.length - 1 && (
              <div className="flex flex-wrap gap-2">
                {m.a.chips.map((c) => (
                  <button key={c} type="button" onClick={() => ask(c)} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100">{c}</button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex gap-2 border-t border-slate-100 bg-white p-2">
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label={placeholder} maxLength={300} className="input min-h-10 flex-1 py-2" />
        <button type="submit" className="btn-dark btn-sm">{send}</button>
      </form>
    </div>
  );
}
