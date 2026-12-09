import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

export type ProductConfig = {
  eyebrow: string;
  title: string;
  description: string;
  status: string;
  audience: string;
  model: string;
  accent: string;
  features: { title: string; description: string }[];
  ctaLabel: string;
  ctaHref: string;
};

export default function ProductPage({ product }: { product: ProductConfig }) {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      <section className="border-b border-zinc-800 px-6 pb-24 pt-32 lg:px-8 lg:pb-32 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
              {product.eyebrow}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <span className="rounded-full border border-zinc-700 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                {product.status}
              </span>
              <span className="rounded-full border border-zinc-700 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                {product.model}
              </span>
            </div>

            <h1 className="mt-7 text-5xl font-black tracking-[-0.045em] sm:text-6xl lg:text-8xl">
              {product.title}
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400 sm:text-xl">
              {product.description}
            </p>

            <a
              href={product.ctaHref}
              className="mt-10 inline-flex rounded-lg bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-zinc-200"
            >
              {product.ctaLabel}
            </a>
          </div>

          <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 md:grid-cols-3">
            <div className="bg-zinc-950 p-7">
              <div className="text-xs uppercase tracking-widest text-zinc-600">Audience</div>
              <div className="mt-3 font-semibold">{product.audience}</div>
            </div>
            <div className="bg-zinc-950 p-7">
              <div className="text-xs uppercase tracking-widest text-zinc-600">Status</div>
              <div className="mt-3 font-semibold">{product.status}</div>
            </div>
            <div className="bg-zinc-950 p-7">
              <div className="text-xs uppercase tracking-widest text-zinc-600">Model</div>
              <div className="mt-3 font-semibold">{product.model}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
            What it does
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 p-7"
              >
                <h2 className="text-xl font-bold">{feature.title}</h2>
                <p className="mt-4 text-sm leading-6 text-zinc-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
