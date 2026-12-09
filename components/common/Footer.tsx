// components/common/Footer.tsx

const products = [
  ["Gas Retail & Delivery", "https://gas.journey18miles.com"],
  ["Hardware Retail & Delivery", "https://hardware.journey18miles.com"],
  ["Grocery Retail & Delivery", "https://grocery.journey18miles.com"],
  ["Mining Marketplace", "https://mining.journey18miles.com"],
  ["Parametric Video Engine", "http://localhost:3001"],
  ["Accommodation", "https://stays.journey18miles.com"],
  ["Medical Appointments", "https://medical.journey18miles.com"],
  ["Change Swipe Card", "https://swipe.journey18miles.com"],
  ["Recursive", "https://recursive.journey18miles.com"],
  ["Personal Finance", "https://finance.journey18miles.com"],
  ["AI Corporate Integration", "https://ai.journey18miles.com"],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-800 px-6 py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)",
          backgroundSize: "40px 40px, 60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="mb-4 text-xs uppercase tracking-[0.35em] text-zinc-500">
              Journey 18 Miles
            </div>

            <h3 className="mb-4 text-3xl font-black tracking-tight text-white">
              Digital Products
              <br />
              For Real-World Industries.
            </h3>

            <p className="max-w-xl leading-relaxed text-zinc-400">
              We build software products, operational platforms and technology
              services across commerce, logistics, industry and business
              operations.
            </p>
          </div>

          <div>
            <div className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Products
            </div>

            <div className="flex flex-col gap-3 text-sm text-zinc-400">
              {products.slice(0, 6).map(([name, href]) => (
                <a key={name} href={href} className="transition hover:text-white">
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Company
            </div>

            <div className="flex flex-col gap-3 text-sm text-zinc-400">
              <a href="/" className="transition hover:text-white">
                Home
              </a>
              <a href="/#about" className="transition hover:text-white">
                About
              </a>
              <a href="/#services" className="transition hover:text-white">
                Services
              </a>
              <a href="/#contact" className="transition hover:text-white">
                Contact
              </a>
              <a
                href="mailto:admin@journey18miles.com"
                className="transition hover:text-white"
              >
                admin@journey18miles.com
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 md:flex-row">
          <div className="text-xs uppercase tracking-[0.25em] text-zinc-600">
            © {new Date().getFullYear()} Journey 18 Miles
          </div>

          <div className="text-xs uppercase tracking-[0.25em] text-zinc-600">
            Digital Products • Platforms • Technology
          </div>
        </div>
      </div>
    </footer>
  );
}
