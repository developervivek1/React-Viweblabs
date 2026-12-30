import { CONTACT_EMAIL } from '../../data/home'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { TextLink } from '../ui/TextLink'
import { ContactForm } from './ContactForm'

export function Contact() {
  return (
    <section id="contact" className="bg-cream">
      <Container className="grid items-start gap-12 pt-[77px] pb-[75px] lg:grid-cols-[1fr_620px] lg:gap-6">
        <div>
          <SectionHeading
            eyebrow="04 / Contact"
            title={
              <>
                Tell us what
                <br />
                you’re building.
              </>
            }
            description="Share a little about your project, what you need, and when you’d like to launch."
            titleClassName="mt-4 text-[clamp(36px,4vw,56px)] leading-[60px] tracking-[-0.035em]"
            descriptionClassName="mt-[14px] max-w-[430px] text-[17px] leading-[25px] text-slate"
          />
          <TextLink href={`mailto:${CONTACT_EMAIL}`} className="mt-[13px] text-[16px] leading-5 text-forest">
            {CONTACT_EMAIL}
          </TextLink>
        </div>
        <ContactForm />
      </Container>
    </section>
  )
}
