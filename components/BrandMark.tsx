import { AmbulanceIcon } from "./icons";
import { TENANT_LOGO, TENANT_NAME } from "@/lib/tenant";

/** Logo carré de l'en-tête : le logo de la société en mode privé, sinon l'ambulance d'Ambulance Proche. */
/** logo : celui de la société ('' = icône par défaut) ; absent = variable NEXT_PUBLIC_TENANT_LOGO. */
export default function BrandMark({ size = "h-10 w-10", logo = TENANT_LOGO }: { size?: string; logo?: string }) {
  if (logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      // Logo souvent plus large que haut : même hauteur que le carré, largeur libre (max 9 rem).
      <img src={logo} alt={TENANT_NAME} className={`${size.split(" ").filter((c) => c.startsWith("h-")).join(" ")} w-auto max-w-[9rem] shrink-0 object-contain`} />
    );
  }
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand`}><AmbulanceIcon /></span>
  );
}
