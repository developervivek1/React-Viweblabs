import { stats } from '../../data/home'
import { Container } from '../ui/Container'

export function Stats() {
  return (
    <section aria-label="Studio in numbers" className="bg-mist">
      <Container className="pt-[25px] pb-[25px]">
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="font-mono text-[13px] leading-[18px] text-slate">{stat.label}</dt>
              <dd className="text-[38px] leading-11 font-semibold tracking-[-0.01em]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
