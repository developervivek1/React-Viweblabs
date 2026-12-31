import { ContactForm } from '../components/home/ContactForm'
import { InteriorPage, PageHero } from '../components/layout/InteriorPage'
import { Container } from '../components/ui/Container'
import { PageHeading } from '../components/ui/PageHeading'
import { ProcessSection } from '../components/ui/ProcessSection'
import { contactLines, location } from '../data/home'

const detailLabel = 'font-mono text-[11px] leading-[14px] font-semibold uppercase text-forest'

export function ContactPage() {
  return (
    <InteriorPage cta={false}>
      <PageHero eyebrow="Contact ViWebLabs" title="Let’s talk about" accent="your project."
        description="Tell us what you’re building, where you need help, and when you’d like to launch."
        action="Send an inquiry" actionHref="#inquiry" secondary="What happens next" secondaryHref="#next"
        number="04" counter={false} previewLabel="new inquiry" previewHeadline={['Say', 'hello.']}
        modules={['Your goals', 'Scope', 'Timeline']} tags={['Websites', 'Web apps', 'AI']}
        previewFooter="PRAYAGRAJ, INDIA / GLOBAL CLIENTS" />
      <section id="inquiry" className="bg-cream">
        <Container className="grid items-start gap-12 pt-[77px] pb-[76px] lg:grid-cols-[1fr_620px] lg:gap-14">
          <div>
            <PageHeading eyebrow="01 / Send an inquiry" title={<>Tell us what<br />you need.</>}
              description="Fill in the form and it opens as a ready-to-send draft in your email app. You can also write to us directly."
              descriptionClassName="mt-4 max-w-[460px] text-[17px] leading-[26px]" />
            <dl className="mt-8 border-t border-rule">
              <div className="border-b border-rule py-4">
                <dt className={detailLabel}>Email</dt>
                <dd className="mt-2 text-[16px] leading-7">
                  {contactLines.map((line) => (
                    <a key={line.label} href={line.href} className="block w-fit hover:underline">
                      {line.label}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="border-b border-rule py-4">
                <dt className={detailLabel}>Location</dt>
                <dd className="mt-2 text-[16px] leading-7">{location}</dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </Container>
      </section>
      <ProcessSection id="next" eyebrow="02 / What happens next" title="From first message to a plan."
        description="Three simple steps to get your project moving."
        steps={[
          { title: 'Share your brief', description: 'Send us your goals, the pages or features you have in mind, and your timeline.' },
          { title: 'Talk it through', description: 'We go over your questions and clarify what the project needs.' },
          { title: 'Agree the next step', description: 'Decide on the scope and approach before design and development begin.' },
        ]} />
    </InteriorPage>
  )
}
