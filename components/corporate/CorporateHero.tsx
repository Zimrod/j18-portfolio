export default function CorporateHero() {
  return (
    <section className="px-6 pb-24 pt-32 lg:px-8 lg:pb-32 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-5xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
            Digital Products • Platforms • Technology
          </p>

          <h1 className="text-5xl font-black tracking-[-0.045em] text-white sm:text-6xl lg:text-8xl">
            We build digital products for real-world industries.
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400 sm:text-xl">
            We design, build and deploy software platforms, applications and
            technology services across commerce, logistics, industry and
            business operations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#products"
              className="rounded-lg bg-white px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-zinc-200"
            >
              Explore Products
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-zinc-700 px-6 py-3 text-sm font-bold uppercase tracking-widest text-white transition hover:border-zinc-500"
            >
              Work With Us
            </a>
          </div>
        </div>

        <div className="mt-20 grid overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 sm:grid-cols-3">
          {[
            ["11", "Products & platforms"],
            ["5", "Technology / market domains"],
            ["1", "Shared product philosophy"],
          ].map(([value, label]) => (
            <div key={label} className="border-b border-zinc-800 p-7 last:border-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
              <div className="text-4xl font-black tracking-tight text-white">
                {value}
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-zinc-500">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
