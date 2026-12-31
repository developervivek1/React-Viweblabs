import { services } from '../../data/home'
import { Arrow } from '../ui/Arrow'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { ServiceCard } from './ServiceCard'

export function Services() {
  return (
    <section id="services" className="bg-services">
      <Container className="pt-[76px] pb-[75px]">
        <SectionHeading
          eyebrow="01 / What we do"
          title="From first sketch to launch."
          description="Design, development, growth, and AI assistance for your product."
          titleClassName="mt-[10px] text-[clamp(36px,4vw,56px)] leading-[62px] tracking-[-0.045em]"
          descriptionClassName="mt-2 text-[17px] leading-[26px] text-slate"
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </div>
        <Button href="/services" variant="dark" size="sm" className="mt-[34px] !h-[45px] gap-[9px]">
          View all services
          <Arrow />
        </Button>
      </Container>
    </section>
  )
}
