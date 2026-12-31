import { Arrow } from '../ui/Arrow'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function CtaBanner() {
  return (
    <section className="bg-lime">
      <Container className="flex flex-col items-start gap-6 pt-[50px] pb-[49px] md:flex-row md:items-center md:justify-between">
        <SectionHeading
          eyebrow="Have a project in mind?"
          title="Let’s build your next website."
          description="Tell us what you need, and we’ll help you figure out the next step."
          eyebrowClassName="font-medium text-ink"
          titleClassName="mt-[3px] text-[clamp(32px,3.7vw,52px)] leading-[62px] tracking-[-0.04em]"
          descriptionClassName="mt-[6px] text-[17px] leading-6 text-[#2f3d24]"
        />
        <Button href="/contact" variant="dark" size="lg" className="gap-[15px]">
          Start a project
          <Arrow className="text-lime" />
        </Button>
      </Container>
    </section>
  )
}
