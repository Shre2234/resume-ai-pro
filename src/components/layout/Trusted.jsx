export default function Trusted() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Infosys",
    "TCS",
    "Accenture",
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-8">

        <p className="mb-12 text-center text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
          Built for professionals targeting top companies
        </p>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">

          {companies.map((company) => (
            <div
              key={company}
              className="rounded-2xl border border-slate-200 bg-slate-50 py-6 text-center text-lg font-semibold text-slate-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:text-blue-600 hover:shadow-xl"
            >
              {company}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}