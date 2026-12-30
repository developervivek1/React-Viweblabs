import type { ReactNode } from 'react'
import type { Service } from '../../data/home'
import { Arrow } from '../ui/Arrow'
import { TextLink } from '../ui/TextLink'

const icons: Record<Service['icon'], ReactNode> = {
  code: '</>',
  ai: 'AI',
  growth: <Arrow />,
  layout: (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" className="size-3">
      <path d="M1 1h10v10H1zM6 1v10M1 6h10" />
    </svg>
  ),
}

interface ServiceCardProps extends Service {
  index: number
}

export function ServiceCard({ icon, title, description, linkLabel, index }: ServiceCardProps) {
  return (
    <article className="flex min-h-72 flex-col rounded-[18px] border border-white/70 bg-white/20 px-6 pt-6 pb-[21px] shadow-[0_8px_24px_rgb(46_70_40/0.09),inset_0_1px_0_rgb(255_255_255/0.6)]">
      <div className="flex items-center justify-between font-mono">
        <span
          aria-hidden="true"
          className="flex h-[33px] min-w-[30px] items-center justify-center rounded-md bg-forest/[0.06] px-[10px] text-[15px] font-medium text-forest"
        >
          {icons[icon]}
        </span>
        <span className="text-[11px] text-slate">0{index + 1}</span>
      </div>
      <h3 className="mt-[18px] text-[22px] leading-7 font-semibold">{title}</h3>
      <p className="mt-4 text-[16px] leading-[23px] text-slate">{description}</p>
      <TextLink href="#contact" className="mt-auto self-start pt-4 text-[14px] leading-5 text-forest">
        {linkLabel}
      </TextLink>
    </article>
  )
}
