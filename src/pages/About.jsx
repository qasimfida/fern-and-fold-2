const TIMELINE = [
  { year: '2018', text: 'Started as a two-person pattern-cutting studio above a laundromat.' },
  { year: '2020', text: 'Moved to natural-fiber-only fabric sourcing across the whole line.' },
  { year: '2023', text: "Opened repair services for anything we've ever sold." },
  { year: '2026', text: 'Still a small team — every piece is still checked by hand before it ships.' },
];

export default function About() {
  return (
    <main className="flex-1">
      <section className="max-w-[700px] mx-auto py-[clamp(48px,8vw,80px)] px-4 md:px-8 pt-[clamp(48px,8vw,80px)] pb-2 text-center">
        <p className="m-0 mb-3.5 text-xs uppercase tracking-[0.12em] text-moss">About the studio</p>
        <h2 className="font-display font-medium italic text-[clamp(28px,4.5vw,42px)] m-0 mb-3.5">
          We make fewer things, better
        </h2>
        <p className="text-[15px] leading-relaxed text-ink-soft mx-auto max-w-[520px]">
          Fern &amp; Fold started from a simple frustration: most clothing is designed to be
          replaced. We wanted to build the opposite — pieces cut generously, sewn to be
          mended, and made from fabric that gets better with age.
        </p>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-8 py-14 max-sm:py-10">
        <div className="mb-7">
          <h3 className="font-display font-medium text-[clamp(22px,3vw,30px)] m-0">How we got here</h3>
        </div>
        <ol className="list-none m-0 p-0 grid gap-5">
          {TIMELINE.map((item) => (
            <li
              key={item.year}
              className="grid grid-cols-[60px_1fr] sm:grid-cols-[90px_1fr] gap-5 py-[18px] border-t border-line"
            >
              <span className="font-display text-xl text-clay">{item.year}</span>
              <p className="m-0 text-sm leading-relaxed text-ink-soft">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-linen-deep">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-14 max-sm:py-10">
          <div className="mb-7">
            <h3 className="font-display font-medium text-[clamp(22px,3vw,30px)] m-0">Where it's made</h3>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
            <div className="bg-bone border border-line p-6">
              <h4 className="font-display font-medium text-[17px] m-0 mb-2.5">Cutting &amp; sewing</h4>
              <p className="text-[13.5px] leading-relaxed text-ink-soft m-0">
                A single workshop, so we can walk the floor and check every seam ourselves.
              </p>
            </div>
            <div className="bg-bone border border-line p-6">
              <h4 className="font-display font-medium text-[17px] m-0 mb-2.5">Fabric mills</h4>
              <p className="text-[13.5px] leading-relaxed text-ink-soft m-0">
                Long-term relationships with a handful of mills we've worked with for years.
              </p>
            </div>
            <div className="bg-bone border border-line p-6">
              <h4 className="font-display font-medium text-[17px] m-0 mb-2.5">Packaging</h4>
              <p className="text-[13.5px] leading-relaxed text-ink-soft m-0">
                Undyed, unbleached, and something you'd actually want to reuse.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
