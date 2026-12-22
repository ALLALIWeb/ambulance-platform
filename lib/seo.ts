import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/constants";

/** Aperçu de partage (WhatsApp, Facebook, X) propre à une page. Next ne fusionne pas ces champs avec ceux du layout. */
export function shareMetadata(locale: Locale, title: string, description: string, path?: string): Pick<Metadata, "openGraph" | "twitter"> {
  const { siteName } = getDict(locale).meta;
  return {
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: path,
      locale: locale === "ar" ? "ar_MA" : "fr_MA",
      images: [{ url: "/icons/icon-512.png", width: 512, height: 512, alt: siteName }],
    },
    twitter: { card: "summary", title, description, images: ["/icons/icon-512.png"] },
  };
}
