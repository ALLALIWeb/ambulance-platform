"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dict } from "@/lib/i18n";
import { AmbulanceIcon, FileIcon, PinIcon, HomeIcon, MenuIcon, ReceiptIcon, RouteIcon, SettingsIcon, UsersIcon, BuildingIcon, ClockIcon } from "../icons";

export default function Sidebar({ locale, d, companyName, isAdmin, logout }: { locale: string; d: Dict; companyName: string; isAdmin: boolean; logout: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const base = `/${locale}/dashboard`;
  const items = [
    { href: base, label: d.dash.overview, icon: <HomeIcon /> },
    { href: `${base}/direct`, label: d.live.nav, icon: <PinIcon /> },
    { href: `${base}/vehicules`, label: d.dash.vehicles, icon: <AmbulanceIcon /> },
    { href: `${base}/chauffeurs`, label: d.dash.drivers, icon: <UsersIcon /> },
    { href: `${base}/documents`, label: d.dash.documents, icon: <FileIcon /> },
    { href: `${base}/paiements`, label: d.dash.payments, icon: <ClockIcon /> },
    { href: `${base}/courses`, label: d.dash.trips, icon: <RouteIcon /> },
    { href: `${base}/clients`, label: d.dash.clients, icon: <BuildingIcon /> },
    { href: `${base}/factures`, label: d.dash.invoices, icon: <ReceiptIcon /> },
    { href: `${base}/parametres`, label: d.dash.settings, icon: <SettingsIcon /> },
  ];
  const nav = (
    <nav className="flex flex-col gap-1">
      {items.map((it) => {
        const active = it.href === base ? path === base : path?.startsWith(it.href);
        return (
          <Link key={it.href} href={it.href} onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${active ? "bg-brand-600 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}>
            <span className="[&_svg]:h-[18px] [&_svg]:w-[18px]">{it.icon}</span>{it.label}
          </Link>
        );
      })}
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
