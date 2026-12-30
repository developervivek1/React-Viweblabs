const sizes = {
  header: 'text-[23px]',
  footer: 'text-[25px] tracking-[-0.01em]',
}

export function Logo({ size = 'header' }: { size?: keyof typeof sizes }) {
  return (
    <a href="#home" className="inline-flex items-center gap-[10px]">
      <span
        aria-hidden="true"
        className="flex h-[30px] w-[42px] items-center justify-center rounded bg-lime font-mono text-[13px] font-semibold text-ink"
      >
        ‹/›
      </span>
      <span className={`leading-[30px] font-bold text-paper ${sizes[size]}`}>ViWebLabs</span>
    </a>
  )
}
