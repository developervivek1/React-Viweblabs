import { Testimonial } from '../components/home/Testimonial'
import { InteriorPage, PageHero } from '../components/layout/InteriorPage'
import { Arrow } from '../components/ui/Arrow'
import { Button } from '../components/ui/Button'
import { Carousel } from '../components/ui/Carousel'
import { Container } from '../components/ui/Container'
import { NumberedList } from '../components/ui/NumberedList'
import { PageHeading } from '../components/ui/PageHeading'
import { ProcessSection } from '../components/ui/ProcessSection'
import { testimonial } from '../data/home'

// Only the first entry is real feedback. Replace the placeholders before launch.
const testimonials = [
  testimonial,
  {
    label: 'Sample placeholder',
    quote: '“Add a client’s words about how the project was planned and how the team kept them informed.”',
    author: 'Client name',
  },
  {
    label: 'Sample placeholder',
    quote: '“Add a client’s words about the finished website and what it made easier for their business.”',
    author: 'Client name',
  },
  {
    label: 'Sample placeholder',
    quote: '“Add a client’s words about the support they received after their site went live.”',
    author: 'Client name',
  },
]

const principles = [
  { title: 'Vision', description: 'Help businesses grow with web technology they can build on for years.' },
  { title: 'Mission', description: 'Turn business goals into digital products that are easy to use and maintain.' },
  { title: 'Support', description: 'Keep websites fast, secure, and online with ongoing technical maintenance.' },
  { title: 'Quality', description: 'Write standards-compliant code and test the experience across devices.' },
]

const benefits = [
  { title: 'Streamlined development', description: 'Work directly with the people building your site.' },
  { title: 'A foundation you can extend', description: 'Add features without rebuilding the whole platform.' },
  { title: 'Practical budgets', description: 'Spend on the design and development your project needs.' },
  { title: 'Reliable support', description: 'Get technical help after your site goes live.' },
]

export function AboutPage() {
  return (
    <InteriorPage>
      <PageHero eyebrow="About ViWebLabs" title="Small studio." accent="Serious builds."
        description="We’re a distributed team of designers, developers, and digital strategists. We turn ideas into WordPress sites and custom React platforms that businesses can grow with."
        action="Book a consultation" secondary="How we work" secondaryHref="#process" number="02"
        previewLabel="studio notes" previewHeadline={['Remote by', 'design.']}
        modules={['Design', 'Engineering', 'Strategy']} tags={['React', 'WordPress', 'Figma']} previewFooter="DISTRIBUTED TEAM / GLOBAL CLIENTS" />
      <section className="bg-cream">
        <Container className="pt-[77px] pb-[76px]">
          <PageHeading eyebrow="01 / Our principles" title="What we build around."
            description="Good design, clean code, and support that continues after launch." />
          <div className="mt-[33px] grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
              <article key={item.title} className="rounded-lg border border-rule bg-white px-[22px] pt-6 pb-[23px]">
                <p className="font-mono text-[12px] leading-4 font-semibold text-forest">0{index + 1}</p>
                <h3 className="mt-[13px] text-[24px] leading-[30px] font-semibold">{item.title}</h3>
                <p className="mt-3 text-[16px] leading-[23px] text-slate">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-mist">
        <Container className="grid items-start gap-12 py-[76px] lg:grid-cols-2 lg:gap-14">
          <div>
            <PageHeading eyebrow="02 / Why ViWebLabs" title={<>The right tools.<br />The right team.</>}
              description="Whether you need a custom React app or a WordPress site your team can update, we’ll help you choose an approach that fits your goals and budget."
              descriptionClassName="mt-6 max-w-[600px] text-[18px] leading-7" />
            <Button href="/contact" variant="dark" size="sm" className="mt-[17px] gap-[9px]">Start a consultation <Arrow /></Button>
          </div>
          <NumberedList items={benefits} variant="benefit" />
        </Container>
      </section>
      <ProcessSection id="process" eyebrow="03 / Our process" title="From consultation to launch."
        description="Here’s what you can expect when you work with us."
        steps={[
          { title: 'Book a consultation', description: 'Tell us what you’re building and where you need help.' },
          { title: 'Design & develop', description: 'Review the design, then see your website take shape as we build it.' },
          { title: 'Launch & grow', description: 'Go live with a tested site, and track what’s working after launch.' },
        ]} />
      <section className="bg-studio">
        <Container className="pt-[77px] pb-[76px]">
          <PageHeading eyebrow="04 / Client feedback" title="What clients say."
            description="Notes from the people we build with." />
          <div className="mt-[33px]">
            <Carousel label="Client testimonials"
              slides={testimonials.map((item) => <Testimonial key={item.quote} {...item} className="flex h-full flex-col" />)} />
          </div>
        </Container>
      </section>
    </InteriorPage>
  )
}
