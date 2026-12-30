const modules = ['Experience', 'Architecture', 'Performance']
const tags = ['React', 'WordPress', 'Next.js']

/** Decorative "build preview" window shown beside the hero copy. */
export function BuildPreview() {
  return (
    <div
      aria-hidden="true"
      className="flex h-[405px] w-full max-w-[550px] flex-col overflow-hidden rounded-xl border border-line bg-panel font-mono text-sage"
    >
      <div className="relative flex h-12 shrink-0 items-center justify-between border-b border-panel-raised px-[21px] text-[12px]">
        <span className="flex gap-[13px]">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-lime" />
          ))}
        </span>
        <span className="absolute left-[calc(50%+4px)] -translate-x-1/2 whitespace-nowrap max-sm:hidden">
          viweblabs / build preview
        </span>
        <span>[ 01 ]</span>
      </div>

      <div className="flex-1 px-[26px] pt-[29px]">
        <div className="flex h-4 items-center justify-between text-[11px] leading-4">
          <span>FIG 01 / STUDIO SYSTEM</span>
          <span className="flex gap-[25px]">
            {[0, 1, 2].map((star) => (
              <span key={star} className="size-2 bg-lime [clip-path:polygon(50%_0,62%_38%,100%_50%,62%_62%,50%_100%,38%_62%,0_50%,38%_38%)]" />
            ))}
          </span>
        </div>

        <div className="mt-[19px] flex h-[171px] overflow-hidden rounded border border-[#4a6450]">
          <div className="min-w-0 flex-1 bg-panel-raised pt-[21px] pl-5">
            <p className="text-[13px] leading-[18px] text-lime">&lt;/&gt;</p>
            <p className="mt-4 font-sans text-[48px] leading-[46px] font-semibold tracking-[-0.02em] text-paper">
              Built to
              <br />
              perform.
            </p>
          </div>
          <div className="w-[131px] shrink-0 pt-[18px] pl-[14px] text-[10px]">
            <p className="leading-[14px] font-semibold text-lime uppercase">Modules</p>
            <ol className="mt-[19px] leading-[21px] uppercase">
              {modules.map((module, index) => (
                <li key={module} className="flex">
                  <span className="w-[30px]">0{index + 1}</span>
                  {module}
                </li>
              ))}
            </ol>
            <div className="mt-[22px] flex h-[14px] items-center text-[12px] font-semibold text-lime">
              [
              <span className="ml-[6px] flex gap-[7px]">
                {[0, 1, 2].map((square) => (
                  <span key={square} className="size-[9px] bg-lime" />
                ))}
              </span>
              <span className="ml-[6px]">]</span>
            </div>
          </div>
        </div>

        <ul className="mt-5 flex gap-[7px] text-[10px] uppercase">
          {tags.map((tag) => (
            <li key={tag} className="flex h-[26px] items-center rounded-[3px] border border-line px-2">
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex h-[49px] shrink-0 items-center justify-between border-t border-line pr-[23px] pl-5 text-[10px]">
        <span>DESIGN → CODE → LAUNCH</span>
        <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-2.5 text-lime">
          <path d="M1.5 8.5 8.5 1.5M2.8 1.5h5.7v5.7" />
        </svg>
      </div>
    </div>
  )
}
