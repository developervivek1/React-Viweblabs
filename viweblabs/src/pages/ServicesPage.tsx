import { InteriorPage, PageHero } from '../components/layout/InteriorPage'
import { ServiceDetailCard } from '../components/services/ServiceDetailCard'
import { Container } from '../components/ui/Container'
import { NumberedList } from '../components/ui/NumberedList'
import { PageHeading } from '../components/ui/PageHeading'
import { ProcessSection } from '../components/ui/ProcessSection'

const services = [
  { icon: '</>', title: 'Custom web development', description: 'Fast, mobile-first websites and web apps using React and Next.js.', features: ['Single-page applications', 'API integration & cloud setup', 'Mobile-first architecture', 'Enterprise-grade security'] },
  { icon: '⊞', title: 'UI/UX design', description: 'Intuitive experiences shaped by how people use your product.', features: ['Figma wireframes & prototypes', 'User journey mapping', 'Visual design', 'Interactive design systems'] },
  { icon: '↗', title: 'Digital growth & SEO', description: 'Improve how people discover your site and measure what works.', features: ['Technical SEO', 'Google Analytics & tracking', 'Performance tuning', 'Content strategy'] },
  { icon: '+', title: 'Maintenance & support', description: 'Ongoing care for your site while you focus on your business.', features: ['Uptime monitoring', 'Security patches', 'Monthly content updates', 'Server management'] },
  { icon: 'W', title: 'WordPress solutions', description: 'A CMS or online store your team can manage with confidence.', features: ['Custom themes & plugins', 'WooCommerce architecture', 'Speed & security hardening'] },
  { icon: '↑', title: 'Managed cloud hosting', description: 'Deploy on cloud infrastructure that fits your traffic and stack.', features: ['AWS, Netlify, Vercel & VPS', 'SSL & CDN integration', 'Automated daily backups'] },
]

const roadmap = [
  { title: 'Define the first job', description: 'Pick a user group, a task, and a success metric. Agree on what the agent won’t do.', note: 'Deliverable: use-case brief' },
  { title: 'Prepare knowledge & access', description: 'Review approved sources and data access. Decide which actions need human approval.', note: 'Deliverable: source and permissions map' },
  { title: 'Build a working prototype', description: 'Connect the assistant to your product, approved knowledge, and the tools it needs.', note: 'Deliverable: testable in-product assistant' },
  { title: 'Evaluate & pilot', description: 'Test real tasks, wrong answers, and handoffs. Release to a small group once it meets agreed targets.', note: 'Deliverable: evaluation results and pilot feedback' },
  { title: 'Launch & improve', description: 'Roll out gradually. Monitor answer quality, cost, and escalations, then refine from feedback.', note: 'Deliverable: launch plan and monitoring dashboard' },
]

const questions = [
  { title: 'How long does development take?', description: 'A standard website typically takes 1–2 weeks. A more complex e-commerce site or web app usually takes 3–5 weeks, depending on scope.' },
  { title: 'Can you build with WordPress?', description: 'Yes. We build custom WordPress themes and WooCommerce stores, as well as custom React apps.' },
  { title: 'Do you help with hosting and domains?', description: 'Yes. We can help you register a domain and set up managed cloud hosting.' },
  { title: 'Will my website work on mobile?', description: 'Yes. We design mobile-first and test across phones, tablets, and desktops.' },
  { title: 'Do you offer post-launch maintenance?', description: 'Yes. Annual maintenance can cover security patches, content updates, and server monitoring.' },
  { title: 'How is managed cloud hosting different?', description: 'Our managed setup can include dedicated resources, a global CDN, automated backups, and support for traffic spikes.' },
]

export function ServicesPage() {
  return (
    <InteriorPage>
      <PageHero eyebrow="Web development & digital services" title="Services" accent="that scale."
        description="From a new website to a complex web app, we design, build, and support digital products that make it easier for your business to grow."
        action="Discuss your project" secondary="Explore services" secondaryHref="#catalog" number="03"
        previewLabel="service stack" previewHeadline={['The full', 'stack.']}
        modules={['User interface', 'Application', 'Infrastructure']} tags={['Design', 'Development', 'Cloud']} previewFooter="FROM FIRST SKETCH TO PRODUCTION" />
      <section id="catalog" className="bg-cream">
        <Container className="pt-[77px] pb-[76px]">
          <PageHeading eyebrow="01 / Service catalog" title="What we can build for you."
            description="Choose a focused engagement or bring the whole project to one team." />
          <div className="mt-[33px] grid gap-x-6 gap-y-[34px] md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceDetailCard key={service.title} index={index} {...service} />
            ))}
          </div>
          <div className="mt-[34px] grid gap-6 rounded-lg bg-card px-8 py-[31px] text-paper lg:grid-cols-[1fr_392px] lg:items-center">
            <div>
              <p className="font-mono text-[12px] leading-4 font-medium uppercase text-lime">07 / AI assistant development</p>
              <h3 className="mt-3 text-[clamp(28px,3vw,42px)] leading-[1.15] font-semibold tracking-[-0.04em]">AI assistants for your product.</h3>
              <p className="mt-2 max-w-[740px] text-[17px] leading-[26px] text-sage">We design and build assistants that answer from your product knowledge, guide customers through tasks, and hand off to your team when needed.</p>
            </div>
            <div className="rounded-md border border-[#35493d] bg-ink px-5 pt-[19px] pb-[17px]">
              <p className="font-mono text-[11px] leading-[14px] font-semibold uppercase text-lime">What it can do</p>
              <ul className="mt-2 space-y-2 text-[14px] leading-5">
                {['Answer questions from approved sources', 'Guide onboarding and in-product support', 'Carry out approved actions in connected tools'].map((item) => (
                  <li key={item} className="flex gap-[10px]"><span aria-hidden="true" className="font-semibold text-lime">✓</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-mist">
        <Container className="grid items-start gap-12 pt-[70px] pb-[76px] lg:grid-cols-[470px_1fr] lg:gap-14">
          <div className="lg:pt-px">
            <PageHeading eyebrow="07 / Client AI agent roadmap" title={<>From first use case<br />to live AI agent.</>}
              description="Start with one useful job, prove it works with real users, then expand what the agent can do."
              titleSpacing="mt-3" descriptionClassName="mt-3 text-[17px] leading-[25px]" />
            <div className="mt-3 rounded-md border border-rule-strong bg-cream px-5 pt-[19px] pb-[17px]">
              <p className="font-mono text-[11px] leading-[14px] font-medium uppercase text-forest">A good first project</p>
              <p className="mt-[9px] text-[15px] leading-[22px]">A support assistant that answers from approved help docs and sends unresolved questions to your team.</p>
            </div>
          </div>
          <NumberedList items={roadmap} variant="roadmap" />
        </Container>
      </section>
      <ProcessSection eyebrow="02 / The workflow" title="How we take you live." description="Four stages, with clear checkpoints along the way."
        steps={[
          { title: 'Discovery', description: 'Map your goals, requirements, and priorities.' },
          { title: 'Strategy & UI', description: 'Design the experience and plan the underlying architecture.' },
          { title: 'Development', description: 'Build the platform and integrate the tools you need.' },
          { title: 'Deploy & scale', description: 'Test, deploy, and hand over a platform ready to grow.' },
        ]} />
      <section className="bg-mist">
        <Container className="pt-[50px] pb-[49px]">
          <PageHeading eyebrow="03 / Core technologies" title="Tools we build with." />
          <ul className="mt-[23px] grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Tailwind', 'React.js', 'Next.js', 'WordPress'].map((tool, index) => (
              <li key={tool} className="flex h-11 items-center gap-[9px] rounded border border-rule-strong bg-cream px-[10px] text-[14px] font-semibold">
                <span className="-mt-1 font-mono text-[10px] font-medium text-forest">0{index + 1}</span>
                {tool}
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-cream">
        <Container className="grid items-start gap-10 py-[76px] lg:grid-cols-[406px_1fr] lg:gap-14">
          <div className="lg:pt-px">
            <PageHeading eyebrow="04 / FAQ" title="Good to know." description="What to expect before, during, and after a ViWebLabs project."
              descriptionClassName="mt-2 max-w-[360px] text-[17px] leading-[25px]" />
          </div>
          <NumberedList items={questions} variant="faq" />
        </Container>
      </section>
    </InteriorPage>
  )
}
