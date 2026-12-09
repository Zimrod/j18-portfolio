export default function CorporateContact() {
  return (
    <section id="contact" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-zinc-800 bg-zinc-950 px-8 py-14 sm:px-12 lg:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
          Start a Conversation
        </p>

        <h2 className="mt-5 max-w-4xl text-4xl font-black tracking-[-0.04em] text-white sm:text-6xl">
          Building something that needs software?
        </h2>

        <p className="mt-6 max-w-2xl leading-7 text-zinc-400">
          Whether you're interested in one of our products or need a technology
          solution designed around your organisation, get in touch.
        </p>

        <a
          href="mailto:admin@journey18miles.com"
          className="mt-9 inline-flex rounded-lg bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-zinc-200"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
