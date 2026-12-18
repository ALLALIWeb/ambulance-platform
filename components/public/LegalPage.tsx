export default function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string }[] }) {
  return (
    <div className="container-page max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <div className="mt-8 space-y-6">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-semibold">{s.h}</h2>
            <p className="mt-2 whitespace-pre-line text-slate-700">{s.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
