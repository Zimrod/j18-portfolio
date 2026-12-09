export default function TechnologySection() {
  return (
    <section id="technology" className="border-y border-zinc-800 bg-zinc-900/40 px-6 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
            Technology
          </p>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.035em] text-white sm:text-5xl">
            Reusable technology. Different applications.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            ["Parametric Systems", "Reusable components, workflows and procedural systems adapted across products and use cases."],
            ["AI Integration", "AI-assisted automation and integration designed around existing organisational processes and systems."],
            ["Operational Platforms", "Customer, operator, driver and marketplace workflows connected through shared infrastructure."],
            ["Data & Networks", "Products designed to become more useful as users, businesses, transactions and proprietary data accumulate."],
          ].map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-7">
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-zinc-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
