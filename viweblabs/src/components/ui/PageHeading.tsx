import type { ReactNode } from 'react'
import { SectionHeading } from './SectionHeading'

interface PageHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  tone?: 'light' | 'dark'
  titleSpacing?: string
  descriptionClassName?: string
}

/** Section heading with the type scale shared by the About and Services pages. */
export function PageHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  titleSpacing = 'mt-2',
  descriptionClassName = 'mt-2 text-[17px] leading-[26px]',
}: PageHeadingProps) {
  const dark = tone === 'dark'

  return (
    <SectionHeading
      eyebrow={eyebrow}
      title={title}
      description={description}
      eyebrowClassName={`font-medium ${dark ? 'text-lime' : 'text-forest'}`}
      titleClassName={`${titleSpacing} text-[clamp(34px,3.9vw,56px)] leading-[1.072] tracking-[-0.055em]`}
      descriptionClassName={`${descriptionClassName} ${dark ? 'text-sage' : 'text-slate'}`}
    />
  )
}
