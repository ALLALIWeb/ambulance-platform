"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dict } from "@/lib/i18n";
import { AmbulanceIcon, FileIcon, PinIcon, HomeIcon, MenuIcon, ReceiptIcon, RouteIcon, SettingsIcon, UsersIcon, BuildingIcon, ClockIcon } from "../icons";

type Access = { owner: boolean; admin: boolean; dispatch: boolean; account: boolean };

export default function Sidebar({ locale, d, companyName, isAdmin, logout, access, unread = 0, drives = false }: {
  locale: string; d: Dict; companyName: string; isAdmin: boolean; logout: React.ReactNode; access: Access; unread?: number; drives?: boolean;
}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const base = `/${locale}/dashboard`;
  // Les pages de tous les jours d'abord ; le reste est rangé sous « Plus ».
  const all: { href: string; label: string; icon: React.ReactNode; need: keyof Access | "any"; badge?: number; more?: boolean }[] = [
    { href: base, label: d.dash.overview, icon: <HomeIcon />, need: "account", badge: unread },
    { href: `${base}/direct`, label: d.live.nav, icon: <PinIcon />, need: "dispatch" },
    { href: `${base}/courses`, label: d.dash.trips, icon: <RouteIcon />, need: "dispatch" },
    { href: `${base}/vehicules`, label: d.dash.vehicles, icon: <AmbulanceIcon />, need: "admin" },
    { href: `${base}/chauffeurs`, label: d.dash.drivers, icon: <UsersIcon />, need: "admin" },
    { href: `${base}/factures`, label: d.dash.invoices, icon: <ReceiptIcon />, need: "account" },
    { href: `${base}/documents`, label: d.dash.documents, icon: <FileIcon />, need: "admin", more: true },
    { href: `${base}/clients`, label: d.dash.clients, icon: <BuildingIcon />, need: "any", more: true },
    { href: `${base}/contrats`, label: d.v1.contracts, icon: <FileIcon />, need: "account", more: true },
    { href: `${base}/paiements`, label: d.dash.payments, icon: <ClockIcon />, need: "account", more: true },
    { href: `${base}/statistiques`, label: d.v1.stats, icon: <HomeIcon />, need: "account", more: true },
    { href: `${base}/equipe`, label: d.v1.team, icon: <UsersIcon />, need: "owner", more: true },
    { href: `${base}/parametres`, label: d.dash.settings, icon: <SettingsIcon />, need: "owner", more: true },
  ];
  const items = all.filter((it) => it.need === "any" || access[it.need] || (it.href === base && access.admin));
  const isActive = (href: string) => (href === base ? path === base : !!path?.startsWith(href));
  const link = (it: (typeof all)[number]) => (
    <Link key={it.href} href={it.href} onClick={() => setOpen(false)} aria-current={isActive(it.href) ? "page" : undefined}
      className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition ${isActive(it.href) ? "bg-brand-50 text-brand-700 ring-1 ring-brand-100" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}>
      <span className="[&_svg]:h-[18px] [&_svg]:w-[18px]">{it.icon}</span>{it.label}
      {!!it.badge && <span className="ms-auto rounded-full bg-brand-600 px-2 text-xs font-bold text-white">{it.badge}</span>}
    </Link>
  );
  const main = items.filter((it) => !it.more);
  const more = items.filter((it) => it.more);
  // Barre du bas sur téléphone : les 4 pages de tous les jours + « Menu ».
  const tabs = main.slice(0, 4);
  const nav = (
    <nav className="flex flex-col gap-1">
      {main.map(link)}
      {more.length > 0 && (
        <details className="group mt-2" open={more.some((it) => isActive(it.href))}>
          <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-900">
            <span className="w-[18px] text-center transition group-open:rotate-90">›</span>{d.v1.moreMenu}
          </summary>
          <div className="mt-1 flex flex-col gap-1">{more.map(link)}</div>
        </details>
      )}
      {drives && (
        <Link href={`/${locale}/chauffeur`} className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">
          <span className="[&_svg]:h-[18px] [&_svg]:w-[18px]"><AmbulanceIcon /></span>{d.v1.driverSpace}
        </Link>
      )}
      {isAdmin && (
        <Link href={`/${locale}/admin`} className="mt-4 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-50">
          {d.nav.admin}
        </Link>
      )}
    </nav>
  );
  const logo = (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand"><AmbulanceIcon /></span>
  );
  return (
    <>
      <div className="no-print sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200/60 bg-white/85 px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <Link href={base} className="flex min-w-0 items-center gap-2.5">{logo}<span className="truncate font-bold text-slate-900">{companyName}</span></Link>
        <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-2xl text-slate-700 hover:bg-slate-100" aria-label="menu" aria-expanded={open}><MenuIcon /></button>
      </div>
      {open && (
        <div className="no-print fixed inset-0 z-40 lg:hidden">
          <button aria-label="fermer" onClick={() => setOpen(false)} className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" />
          <div className="absolute inset-x-3 top-3 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-3xl bg-white p-4 shadow-lift">
            <div className="mb-3 flex items-center gap-2.5 px-1">{logo}<span className="truncate font-bold">{companyName}</span></div>
            {nav}
            <div className="mt-4 rounded-2xl bg-slate-50 p-3">{logout}</div>
          </div>
        </div>
      )}
      <nav aria-label="menu" className="no-print fixed inset-x-0 bottom-0 z-30 grid border-t border-slate-200/70 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
        style={{ gridTemplateColumns: `repeat(${tabs.length + 1}, minmax(0, 1fr))` }}>
        {tabs.map((it) => (
          <Link key={it.href} href={it.href} aria-current={isActive(it.href) ? "page" : undefined}
            className={`relative flex flex-col items-center gap-1 px-1 pb-2 pt-2.5 text-[11px] font-semibold ${isActive(it.href) ? "text-brand-600" : "text-slate-500"}`}>
            <span className={`grid h-8 w-12 place-items-center rounded-full transition [&_svg]:h-5 [&_svg]:w-5 ${isActive(it.href) ? "bg-brand-50" : ""}`}>{it.icon}</span>
            <span className="w-full truncate text-center">{it.href === base ? d.nav.home : it.label}</span>
            {!!it.badge && <span className="absolute end-[calc(50%-1.4rem)] top-1.5 h-2.5 w-2.5 rounded-full bg-brand-600 ring-2 ring-white" />}
          </Link>
        ))}
        <button type="button" onClick={() => setOpen(true)} className="flex flex-col items-center gap-1 px-1 pb-2 pt-2.5 text-[11px] font-semibold text-slate-500">
          <span className="grid h-8 w-12 place-items-center rounded-full [&_svg]:h-5 [&_svg]:w-5"><MenuIcon /></span>
          <span>{d.v1.moreMenu}</span>
        </button>
      </nav>
      <aside className="no-print sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-e border-slate-200/70 bg-white p-5 lg:flex">
        <Link href={`/${locale}`} className="mb-7 flex items-center gap-3 px-1 font-extrabold">
          {logo}
          <span className="truncate text-slate-900">{companyName}</span>
        </Link>
        <div className="-mx-1 flex-1 overflow-y-auto px-1">{nav}</div>
        <div className="mt-4 rounded-2xl bg-slate-50 p-3">{logout}</div>
      </aside>
    </>
  );
}
