import type { Dict } from "@/lib/i18n";
import { CIVIL_PROTECTION_NUMBER } from "@/lib/constants";
import { PhoneIcon } from "../icons";

export default function EmergencyBanner({ d }: { d: Dict }) {
  return (
    <div className="bg-slate-900 text-white">
      <div className="container-page flex items-center justify-between gap-3 py-1.5 text-[11px] sm:text-sm">
        <span className="font-medium">{d.emergency.banner}</span>
        <a href={`tel:${CIVIL_PROTECTION_NUMBER}`} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-white/10 px-3 py-1 font-bold hover:bg-white/20">
          <PhoneIcon className="h-4 w-4" /> {d.emergency.call}
        </a>
      </div>
    </div>
  );
}
