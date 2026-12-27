import type { ReactNode } from "react";

type FieldProps = {
  label: string; name: string; type?: string; defaultValue?: string | number | null; required?: boolean;
  placeholder?: string; dir?: "ltr" | "rtl"; step?: string; className?: string; min?: string | number; accept?: string;
};
export function Field({ label, name, type = "text", defaultValue, required, placeholder, dir, step, className = "", min, accept }: FieldProps) {
  return (
    <div className={className}>
      <label className="label" htmlFor={name}>{label}{required && <span className="text-brand-600"> *</span>}</label>
      <input id={name} name={name} type={type} defaultValue={defaultValue ?? undefined} required={required}
        placeholder={placeholder} dir={dir} step={step} min={min} accept={accept} className="input" />
    </div>
  );
}

export function TextArea({ label, name, defaultValue, rows = 3, className = "", dir }: { label: string; name: string; defaultValue?: string | null; rows?: number; className?: string; dir?: "rtl" | "ltr" }) {
  return (
    <div className={className}>
      <label className="label" htmlFor={name}>{label}</label>
      <textarea id={name} name={name} rows={rows} defaultValue={defaultValue ?? undefined} dir={dir} className="input" />
    </div>
  );
}

export function Select({ label, name, options, defaultValue, required, className = "", emptyLabel }: {
  label: string; name: string; options: { value: string; label: string }[]; defaultValue?: string | null; required?: boolean; className?: string; emptyLabel?: string;
}) {
  return (
    <div className={className}>
      <label className="label" htmlFor={name}>{label}{required && <span className="text-brand-600"> *</span>}</label>
      <select id={name} name={name} defaultValue={defaultValue ?? ""} required={required} className="input">
        {emptyLabel !== undefined && <option value="">{emptyLabel}</option>}
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Checkbox({ label, name, defaultChecked, value }: { label: string; name: string; defaultChecked?: boolean; value?: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm">
      <input type="checkbox" name={name} value={value} defaultChecked={defaultChecked} className="h-5 w-5 rounded-md border-slate-300 text-brand-600 focus:ring-brand-500" />
      {label}
    </label>
  );
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function Empty({ text }: { text: string }) {
  return <div className="p-10 text-center text-sm text-slate-500">{text}</div>;
}
