import { projects } from '../../data/home'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCard } from './ProjectCard'

export function SelectedWork() {
  return (
    <section id="work" className="bg-ink">
      <Container className="pt-[77px] pb-[75px]">
        <SectionHeading
          eyebrow="02 / Selected work"
          title="A look at what we build."
          description="From enterprise platforms to education websites."
          eyebrowClassName="font-semibold text-lime"
          titleClassName="mt-[10px] text-[clamp(36px,4vw,56px)] leading-[62px] tracking-[-0.047em] text-paper"
          descriptionClassName="mt-[6px] text-[17px] leading-[26px] text-sage"
        />
        <div className="mt-[34px] grid gap-x-6 gap-y-[35px] lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} index={index} {...project} />
          ))}
        </div>
      </Container>
    </section>
  )
}
