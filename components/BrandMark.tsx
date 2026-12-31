import { AmbulanceIcon } from "./icons";
import { TENANT_LOGO, TENANT_NAME } from "@/lib/tenant";

/** Logo carré de l'en-tête : le logo de la société en mode privé, sinon l'ambulance d'Ambulance Proche. */
export default function BrandMark({ size = "h-10 w-10" }: { size?: string }) {
  if (TENANT_LOGO) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={TENANT_LOGO} alt={TENANT_NAME} className={`${size} shrink-0 rounded-2xl border border-slate-200 bg-white object-contain p-1 shadow-sm`} />
    );
  }
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand`}><AmbulanceIcon /></span>
  );
}
