interface SectionHeadingProps {
  eyebrow: string
  title: React.ReactNode
  description?: string
  eyebrowClassName?: string
  titleClassName: string
  descriptionClassName?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  eyebrowClassName = 'text-forest',
  titleClassName,
  descriptionClassName = '',
}: SectionHeadingProps) {
  return (
    <div>
      <p className={`font-mono text-[12px] leading-4 uppercase ${eyebrowClassName}`}>{eyebrow}</p>
      <h2 className={`font-semibold ${titleClassName}`}>{title}</h2>
      {description && <p className={descriptionClassName}>{description}</p>}
    </div>
  )
}
