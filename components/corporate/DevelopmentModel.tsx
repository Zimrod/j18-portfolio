const stages = [
  ["01", "Identify", "Start with a practical problem, opportunity or workflow."],
  ["02", "Build", "Develop a working product around the core use case."],
  ["03", "Validate", "Put the product in front of real users and organisations."],
  ["04", "Expand", "Invest further where evidence of demand and value emerges."],
];

export default function DevelopmentModel() {
  return (
    <section id="about" className="border-y border-zinc-800 bg-zinc-900/40 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
          How We Build
        </p>

        <h2 className="mt-4 text-4xl font-black tracking-[-0.035em] text-white sm:text-5xl">
          From idea to deployment.
        </h2>

        <p className="mt-6 max-w-2xl leading-7 text-zinc-400">
          Products move through different stages. We build incrementally,
          validate against real-world demand and increase investment where
          there is evidence of a path to scale.
        </p>

        <div className="mt-14 grid overflow-hidden rounded-2xl border border-zinc-800 md:grid-cols-4">
          {stages.map(([number, title, description]) => (
            <div key={number} className="border-b border-zinc-800 bg-zinc-950 p-7 last:border-0 md:border-b-0 md:border-r md:last:border-r-0">
              <div className="text-xs font-bold text-zinc-600">{number}</div>
              <h3 className="mt-10 text-xl font-bold text-white">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-zinc-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
