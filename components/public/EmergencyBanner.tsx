import type { Dict } from "@/lib/i18n";
import { CIVIL_PROTECTION_NUMBER } from "@/lib/constants";
import { PhoneIcon } from "../icons";

export default function EmergencyBanner({ d }: { d: Dict }) {
  return (
    <div className="border-b border-brand-100 bg-brand-50 text-brand-900">
      <div className="container-page flex items-center justify-between gap-3 py-1.5 text-[11px] sm:text-sm">
        <span className="flex items-center gap-2 font-medium"><span className="relative flex h-2 w-2 shrink-0"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75 motion-reduce:hidden" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" /></span>{d.emergency.banner}</span>
        <a href={`tel:${CIVIL_PROTECTION_NUMBER}`} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-600 px-3 py-1 font-bold text-white shadow-brand hover:bg-brand-700">
          <PhoneIcon className="h-4 w-4" /> {d.emergency.call}
        </a>
      </div>
    </div>
  );
}
