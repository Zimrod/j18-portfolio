const groups = [
  {
    title: "Commerce & Logistics",
    description: "Digital ordering, fulfilment and last-mile delivery systems.",
    products: [
      ["Gas Retail & Delivery", "Retail and delivery platform connecting LPG customers, dispatchers and drivers.", "Pilot", "https://gas.journey18miles.com"],
      ["Hardware Retail & Delivery", "Online commerce and delivery infrastructure for hardware suppliers.", "In development", "https://hardware.journey18miles.com"],
      ["Grocery Retail & Delivery", "Digital grocery ordering and fulfilment for stores and customers.", "In development", "https://grocery.journey18miles.com"],
    ],
  },
  {
    title: "Industry & Marketplaces",
    description: "Structured industry data evolving into transactional networks.",
    products: [
      ["Mining Marketplace", "A mining directory evolving into a marketplace connecting buyers and sellers.", "In development", "https://mining.journey18miles.com"],
    ],
  },
  {
    title: "Booking & Services",
    description: "Digital discovery, scheduling and booking infrastructure.",
    products: [
      ["Accommodation", "Booking infrastructure for hotels, lodges and accommodation providers.", "In development", "https://stays.journey18miles.com"],
      ["Medical Appointments", "Appointment discovery and booking for medical providers and patients.", "In development", "https://medical.journey18miles.com"],
    ],
  },
  {
    title: "Technology & Enterprise",
    description: "Technology products and services that enable organisations to work differently.",
    products: [
      ["Parametric Video Engine", "Procedural video generation using reusable assets, rigs, scenes and narrative grammars.", "In development", "https://video.journey18miles.com"],
      ["AI Corporate Integration", "AI integration, automation and workflow transformation for organisations.", "Service", "https://ai.journey18miles.com"],
    ],
  },
  {
    title: "Consumer Applications",
    description: "Software products for personal productivity and financial management.",
    products: [
      ["Recursive", "A productivity system built around processes, rules and repeatable workflows.", "In development", "https://recursive.journey18miles.com"],
      ["Personal Finance", "A personal financial tracking and management application.", "In development", "https://finance.journey18miles.com"],
      ["Change Swipe Card", "A consumer financial utility currently under development.", "In development", "https://swipe.journey18miles.com"],
    ],
  },
];

export default function ProductPortfolio() {
  return (
    <section id="products" className="border-t border-zinc-800 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
          Product Portfolio
        </p>

        <h2 className="mt-4 max-w-4xl text-4xl font-black tracking-[-0.035em] text-white sm:text-5xl">
          Products at different stages of development.
        </h2>

        <p className="mt-6 max-w-2xl leading-7 text-zinc-400">
          Some products are being piloted, some are under active development,
          and others are being validated for future deployment.
        </p>

        <div className="mt-16 space-y-20">
          {groups.map((group) => (
            <div key={group.title}>
              <div className="mb-7 border-b border-zinc-800 pb-4">
                <h3 className="text-2xl font-bold text-white">{group.title}</h3>
                <p className="mt-2 text-sm text-zinc-500">{group.description}</p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {group.products.map(([name, description, status, href]) => (
                  <a
                    key={name}
                    href={href}
                    className="group rounded-2xl border border-zinc-800 bg-zinc-950/70 p-7 transition hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="text-xl font-bold tracking-tight text-white">
                        {name}
                      </h4>

                      <span className="shrink-0 rounded-full border border-zinc-700 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-zinc-400">
                        {status}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-6 text-zinc-500">
                      {description}
                    </p>

                    <div className="mt-8 text-xs font-bold uppercase tracking-widest text-white">
                      Explore Product →
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
