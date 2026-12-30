import { testimonial } from '../../data/home'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { TextLink } from '../ui/TextLink'
import { Testimonial } from './Testimonial'

export function Studio() {
  return (
    <section id="studio" className="bg-studio">
      <Container className="grid items-start gap-12 pt-[77px] pb-[75px] lg:min-h-[420px] lg:grid-cols-[1fr_627px] lg:gap-6">
        <div className="pt-px">
          <SectionHeading
            eyebrow="03 / The studio"
            title={
              <>
                A distributed team.
                <br />A hands-on partner.
              </>
            }
            description="Work directly with the people designing and building your site. We keep collaboration close, decisions quick, and the focus on performance."
            titleClassName="mt-[15px] text-[clamp(34px,3.6vw,50px)] leading-[56px] tracking-[-0.035em]"
            descriptionClassName="mt-[14px] max-w-[545px] text-[17px] leading-[25px] text-slate"
          />
          <TextLink href="#contact" className="mt-[15px] text-[14px] leading-5 text-forest">
            Get to know us
          </TextLink>
        </div>
        <Testimonial {...testimonial} />
      </Container>
    </section>
  )
}
