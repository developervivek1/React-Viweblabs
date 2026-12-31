export interface ServiceDetail {
  icon: string
  title: string
  description: string
  features: string[]
}

export function ServiceDetailCard({ icon, title, description, features, index }: ServiceDetail & { index: number }) {
  return (
    <article className="rounded-lg border border-rule bg-white px-[23px] pt-[22px] pb-[19px]">
      <div className="flex items-center justify-between font-mono text-forest">
        <span
          aria-hidden="true"
          className="flex h-[33px] min-w-[30px] items-center justify-center rounded-[5px] bg-mist px-[10px] text-[15px] font-medium"
        >
          {icon}
        </span>
        <span className="text-[12px] font-semibold">0{index + 1}</span>
      </div>
      <h3 className="mt-[13px] text-[23px] leading-[30px] font-semibold">{title}</h3>
      <p className="mt-[13px] min-h-11 text-[15px] leading-[22px] text-slate">{description}</p>
      <ul className="mt-[13px] border-t border-rule pt-[10px] text-[14px] leading-[27px]">
        {features.map((feature) => (
          <li key={feature} className="flex gap-[10px]">
            <span aria-hidden="true" className="font-semibold text-forest">
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  )
}
