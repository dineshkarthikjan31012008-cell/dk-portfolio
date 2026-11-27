import { MARQUEE_ITEMS_ROW_ONE, MARQUEE_ITEMS_ROW_TWO } from '../data/profile';

export function TechMarquee() {
  const rowOne = [...MARQUEE_ITEMS_ROW_ONE, ...MARQUEE_ITEMS_ROW_ONE];
  const rowTwo = [...MARQUEE_ITEMS_ROW_TWO, ...MARQUEE_ITEMS_ROW_TWO];

  return (
    <section
      aria-label="Core Technical Domains"
      className="marquee-wrapper relative z-10 border-y border-slate-800/75 bg-[#04060c]/85 py-5 backdrop-blur-md"
    >
      <div className="marquee-mask mx-auto max-w-7xl overflow-hidden space-y-3">
        {/* Track 1 — Right to Left */}
        <div className="marquee-track-left flex w-max items-center gap-4">
          {rowOne.map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="inline-flex items-center gap-3 rounded-full border border-slate-800/90 bg-slate-950/75 px-4 py-1.5 font-mono text-xs tracking-wider text-slate-300 uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Track 2 — Left to Right */}
        <div className="marquee-track-right flex w-max items-center gap-4">
          {rowTwo.map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="inline-flex items-center gap-3 rounded-full border border-slate-800/90 bg-slate-950/75 px-4 py-1.5 font-mono text-xs tracking-wider text-slate-400 uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
