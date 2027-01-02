import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/constants";

/** Aperçu de partage (WhatsApp, Facebook, X) propre à une page. Next ne fusionne pas ces champs avec ceux du layout. */
export function shareMetadata(locale: Locale, title: string, description: string, path?: string, image?: string): Pick<Metadata, "openGraph" | "twitter"> {
  const { siteName } = getDict(locale).meta;
  return {
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: path,
      locale: locale === "ar" ? "ar_MA" : "fr_MA",
      images: [image ? { url: image, width: 1200, height: 675, alt: title } : { url: "/icons/icon-512.png", width: 512, height: 512, alt: siteName }],
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images: [image ?? "/icons/icon-512.png"] },
  };
}

/** hreflang fr / ar + x-default (français) pour un chemin sans préfixe de langue, ex. "/ville/tanger" ou "". */
export function langAlternates(path: string) {
  return { fr: `/fr${path}`, ar: `/ar${path}`, "x-default": `/fr${path}` };
}
