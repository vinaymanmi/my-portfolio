/**
 * Unified tactical HUD section header used across all portfolio chapters.
 */
export default function SectionHeader({ index, eyebrow, title, accent, meta }) {
  return (
    <div className="mb-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2.5">
            <span className="mono rounded border border-cyan-400/35 bg-[#06101e] px-2 py-0.5 text-[11px] font-semibold text-[#00E5FF]">
              {index}
            </span>
            <p className="mono text-xs uppercase tracking-[0.24em] text-[#00E5FF]/90">
              {eyebrow}
            </p>
          </div>
          <h2 className="display mt-3 text-3xl text-[#F5F8FF] sm:text-5xl">
            {title} <span className="text-[#008CFF]">{accent}</span>
          </h2>
        </div>
        {meta && (
          <span className="mono inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9BAFC4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
            {meta}
          </span>
        )}
      </div>
      <div className="section-rule mt-5" />
    </div>
  )
}
