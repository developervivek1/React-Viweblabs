import type { Project } from '../../data/home'
import { TextLink } from '../ui/TextLink'

const themes: Record<Project['theme'], string> = {
  navy: 'bg-[#213848] text-[#d9eefb]',
  lavender: 'bg-[#ddd5ef] text-[#2b223f]',
  sage: 'bg-[#dce9bc] text-[#232e26]',
  wine: 'bg-[#40272e] text-[#ffdce1]',
}

interface ProjectCardProps extends Project {
  index: number
}

export function ProjectCard({ name, category, headline, description, theme, href, index }: ProjectCardProps) {
  return (
    <article className="rounded-[10px] border border-line bg-card p-[14px] pb-5">
      <div aria-hidden="true" className={`h-[185px] overflow-hidden rounded-md px-[22px] pt-[17px] ${themes[theme]}`}>
        <div className="flex justify-between gap-4 font-mono text-[11px] leading-4 font-medium uppercase">
          <span className="whitespace-nowrap">ViWebLabs / 0{index + 1}</span>
          <span className="truncate">{category}</span>
        </div>
        <div className="mt-[17px] h-px bg-current opacity-35" />
        <p className="mt-[18px] text-[44px] leading-[46px] font-semibold tracking-[-0.03em]">
          {headline[0]}
          <br />
          {headline[1]}
        </p>
      </div>

      <div className="px-[9px]">
        <div className="mt-[15px] flex items-center justify-between gap-4">
          <h3 className="text-[24px] leading-7 font-semibold tracking-[-0.01em] text-paper">{name}</h3>
          <TextLink href={href} aria-label={`Visit ${name} site`} className="shrink-0 text-[13px] text-lime">
            Visit site
          </TextLink>
        </div>
        <p className="mt-[5px] min-h-11 text-[15px] leading-[22px] text-sage">{description}</p>
      </div>
    </article>
  )
}
