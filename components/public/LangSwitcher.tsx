"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/constants";

export default function LangSwitcher({ locale, className = "" }: { locale: Locale; className?: string }) {
  const pathname = usePathname() || "/";
  const other: Locale = locale === "fr" ? "ar" : "fr";
  const href = pathname.replace(/^\/(fr|ar)(?=\/|$)/, `/${other}`);
  return (
    <Link href={href} className={`btn-ghost btn-sm ${className}`} hrefLang={other}>
      {other === "ar" ? "العربية" : "Français"}
    </Link>
  );
}
