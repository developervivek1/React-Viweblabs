export interface NumberedItem {
  title: string
  description: string
  note?: string
}

const variants = {
  benefit: {
    item: 'gap-[19px] border-rule-strong pt-[13px] pb-3',
    number: 'w-[14px]',
    description: 'mt-0.5',
  },
  roadmap: {
    item: 'gap-4 border-rule-strong py-3',
    number: 'flex h-[26px] w-[31px] items-center justify-center rounded bg-[#d9e3cf]',
    description: 'mt-0.5',
  },
  faq: {
    item: 'gap-[17px] border-rule pt-[13px] pb-3.5',
    number: 'w-[14px] pt-0.5',
    description: 'mt-[5px]',
  },
}

export function NumberedList({ items, variant }: { items: NumberedItem[]; variant: keyof typeof variants }) {
  const styles = variants[variant]

  return (
    <ol>
      {items.map((item, index) => (
        <li key={item.title} className={`flex border-t last:border-b ${styles.item}`}>
          <span className={`shrink-0 font-mono text-[12px] leading-4 font-semibold text-forest ${styles.number}`}>
            0{index + 1}
          </span>
          <div>
            <h3 className="text-[19px] leading-[26px] font-semibold">{item.title}</h3>
            <p className={`text-[15px] leading-[22px] text-slate ${styles.description}`}>{item.description}</p>
            {item.note && (
              <p className="mt-[5px] font-mono text-[12px] leading-4 font-medium text-forest">{item.note}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
