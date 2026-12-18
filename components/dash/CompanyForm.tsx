"use client";
import { useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";
import type { City, Company } from "@/lib/types";
import { SERVICES } from "@/lib/constants";
import { createCompany, updateCompany } from "@/app/[locale]/dashboard/actions";
import { Checkbox, Field, Select, TextArea } from "@/components/ui/form";
import { SubmitButton } from "@/components/ui/client";
import { LocateIcon } from "@/components/icons";

export default function CompanyForm({ d, locale, cities, company }: { d: Dict; locale: string; cities: City[]; company?: Company | null }) {
  const lat = useRef<HTMLInputElement>(null);
  const lng = useRef<HTMLInputElement>(null);
  const [geoMsg, setGeoMsg] = useState("");
  const f = d.fields;

  const useMyPosition = () => {
    navigator.geolocation?.getCurrentPosition(
      (p) => {
        if (lat.current) lat.current.value = p.coords.latitude.toFixed(6);
        if (lng.current) lng.current.value = p.coords.longitude.toFixed(6);
        setGeoMsg(d.onboarding.positionSet);
      },
      () => setGeoMsg(d.home.locateDenied),
      { enableHighAccuracy: true },
    );
  };
  const onCity = (slug: string) => {
    const c = cities.find((x) => x.slug === slug);
    if (c && lat.current && lng.current && !lat.current.value) {
      lat.current.value = String(c.lat);
      lng.current.value = String(c.lng);
    }
  };

  return (
    <form action={company ? updateCompany : createCompany} className="space-y-8">
      <input type="hidden" name="locale" value={locale} />
      <section className="card grid gap-4 p-6 sm:grid-cols-2">
        <Field label={f.name} name="name" required defaultValue={company?.name} className="sm:col-span-2" />
        <div>
          <label className="label" htmlFor="city_slug">{f.city} <span className="text-brand-600">*</span></label>
          <select id="city_slug" name="city_slug" required defaultValue={company?.city_slug ?? ""} className="input" onChange={(e) => onCity(e.target.value)}>
            <option value="" disabled>—</option>
            {cities.map((c) => <option key={c.slug} value={c.slug}>{locale === "ar" ? c.name_ar : c.name_fr}</option>)}
          </select>
        </div>
        <Field label={f.address} name="address" defaultValue={company?.address} />
        <div className="grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div><label className="label">{f.lat} *</label><input ref={lat} name="lat" required inputMode="decimal" defaultValue={company?.lat} className="input" dir="ltr" /></div>
          <div><label className="label">{f.lng} *</label><input ref={lng} name="lng" required inputMode="decimal" defaultValue={company?.lng} className="input" dir="ltr" /></div>
          <button type="button" onClick={useMyPosition} className="btn-outline col-span-2 sm:col-span-1"><LocateIcon className="h-4 w-4" />{d.onboarding.pickOnMap}</button>
          {geoMsg && <p className="col-span-full text-sm text-slate-600">{geoMsg}</p>}
        </div>
        <Field label={f.phone} name="phone" required defaultValue={company?.phone} dir="ltr" />
        <Field label={f.whatsapp} name="whatsapp" defaultValue={company?.whatsapp} dir="ltr" placeholder="06…" />
        <Field label={f.email} name="email" type="email" defaultValue={company?.email} dir="ltr" />
        <div className="flex items-end pb-2"><Checkbox label={f.is_24h} name="is_24h" defaultChecked={company?.is_24h ?? true} /></div>
        <TextArea label={f.description_fr} name="description_fr" defaultValue={company?.description_fr} dir="ltr" />
        <TextArea label={f.description_ar} name="description_ar" defaultValue={company?.description_ar} dir="rtl" />
        <div className="sm:col-span-2">
          <span className="label">{f.services}</span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SERVICES.map((s) => <Checkbox key={s} name="services" value={s} label={d.services[s]} defaultChecked={company?.services?.includes(s)} />)}
          </div>
        </div>
      </section>

      <section className="card grid gap-4 p-6 sm:grid-cols-3">
        <Field label={f.license_number} name="license_number" defaultValue={company?.license_number} className="sm:col-span-3" />
        <Field label={f.ice} name="ice" defaultValue={company?.ice} dir="ltr" />
        <Field label={f.rc} name="rc" defaultValue={company?.rc} dir="ltr" />
        <Field label={f.if_number} name="if_number" defaultValue={company?.if_number} dir="ltr" />
        <Field label={f.patente} name="patente" defaultValue={company?.patente} dir="ltr" />
        <Field label={f.cnss} name="cnss" defaultValue={company?.cnss} dir="ltr" />
        <Field label={f.default_tva_rate} name="default_tva_rate" type="number" step="0.01" defaultValue={company?.default_tva_rate ?? 20} dir="ltr" />
        <TextArea label={f.invoice_footer} name="invoice_footer" defaultValue={company?.invoice_footer} className="sm:col-span-3" />
      </section>

      <div className="flex justify-end"><SubmitButton>{d.dash.save}</SubmitButton></div>
    </form>
  );
}
