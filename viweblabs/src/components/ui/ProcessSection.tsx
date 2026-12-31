import { Container } from './Container'
import { PageHeading } from './PageHeading'

export interface ProcessStep {
  title: string
  description: string
}

export function ProcessSection({ eyebrow, title, description, steps, id }: {
  eyebrow: string
  title: string
  description: string
  steps: ProcessStep[]
  id?: string
}) {
  return (
    <section id={id} className="bg-ink text-paper">
      <Container className="pt-[77px] pb-[76px]">
        <PageHeading eyebrow={eyebrow} title={title} description={description} tone="dark" />
        <div className={`mt-8 grid gap-6 ${steps.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4'}`}>
          {steps.map((step, index) => (
            <article key={step.title} className="border-t border-rule-dark pt-[14px]">
              <p className="font-mono text-[12px] leading-4 font-semibold uppercase text-lime">Step 0{index + 1}</p>
              <h3 className="mt-[14px] text-[23px] leading-7 font-semibold">{step.title}</h3>
              <p className="mt-[13px] text-[16px] leading-6 text-sage">{step.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
