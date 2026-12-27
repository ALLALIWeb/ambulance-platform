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
    <Link key={it.href} href={it.href} onClick={() => setOpen(false)}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${isActive(it.href) ? "bg-brand-600 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}>
      <span className="[&_svg]:h-[18px] [&_svg]:w-[18px]">{it.icon}</span>{it.label}
      {!!it.badge && <span className="ms-auto rounded-full bg-red-500 px-2 text-xs font-bold text-white">{it.badge}</span>}
    </Link>
  );
  const main = items.filter((it) => !it.more);
  const more = items.filter((it) => it.more);
  const nav = (
    <nav className="flex flex-col gap-1">
      {main.map(link)}
      {more.length > 0 && (
        <details className="group mt-2" open={more.some((it) => isActive(it.href))}>
          <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white">
            <span className="w-[18px] text-center transition group-open:rotate-90">›</span>{d.v1.moreMenu}
          </summary>
          <div className="mt-1 flex flex-col gap-1">{more.map(link)}</div>
        </details>
      )}
      {drives && (
        <Link href={`/${locale}/chauffeur`} className="mt-4 flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10">
          <span className="[&_svg]:h-[18px] [&_svg]:w-[18px]"><AmbulanceIcon /></span>{d.v1.driverSpace}
        </Link>
      )}
      {isAdmin && (
        <Link href={`/${locale}/admin`} className="mt-4 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-amber-300 hover:bg-white/5">
          {d.nav.admin}
        </Link>
      )}
    </nav>
  );
  return (
    <>
      <div className="no-print flex items-center justify-between bg-slate-900 px-4 py-3 text-white lg:hidden">
        <span className="truncate font-bold">{companyName}</span>
        <button onClick={() => setOpen(!open)} className="rounded-lg p-2 hover:bg-white/10" aria-label="menu"><MenuIcon /></button>
      </div>
      {open && <div className="no-print bg-slate-900 px-4 pb-4 lg:hidden">{nav}<div className="mt-4">{logout}</div></div>}
      <aside className="no-print sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-slate-900 p-4 text-white lg:flex">
        <Link href={`/${locale}`} className="mb-6 flex items-center gap-2 px-2 font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600"><AmbulanceIcon /></span>
          <span className="truncate">{companyName}</span>
        </Link>
        {nav}
        <div className="mt-auto">{logout}</div>
      </aside>
    </>
  );
}
