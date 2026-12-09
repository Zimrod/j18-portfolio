export default function BusinessServices() {
  const services = [
    ["AI Integration", "Identify practical AI opportunities and integrate them into existing business workflows."],
    ["Custom Software", "Design and build operational software around a company's specific requirements."],
    ["Workflow Automation", "Replace repetitive manual processes with connected digital workflows."],
    ["Digital Product Development", "Take a validated business idea from prototype through deployment."],
  ];

  return (
    <section id="services" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
          For Organisations
        </p>

        <h2 className="mt-4 max-w-4xl text-4xl font-black tracking-[-0.035em] text-white sm:text-5xl">
          Have a problem that doesn't fit one of our products?
        </h2>

        <p className="mt-6 max-w-2xl leading-7 text-zinc-400">
          We also work with organisations to design and integrate software,
          automation and AI solutions around their existing operations.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-7">
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-zinc-500">{description}</p>
            </div>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-10 inline-flex rounded-lg bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-zinc-200"
        >
          Discuss a Project
        </a>
      </div>
    </section>
  );
}
