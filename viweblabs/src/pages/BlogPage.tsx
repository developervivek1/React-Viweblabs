import { PostCard } from '../components/blog/PostCard'
import { PostMeta } from '../components/blog/PostMeta'
import { InteriorPage, PageHero } from '../components/layout/InteriorPage'
import { Arrow } from '../components/ui/Arrow'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { PageHeading } from '../components/ui/PageHeading'
import { posts } from '../data/blog'

export function BlogPage() {
  const [latest, ...older] = posts

  return (
    <InteriorPage>
      <PageHero eyebrow="ViWebLabs blog" title="Notes from" accent="the studio."
        description="Practical advice on planning, building, and looking after websites and digital products."
        action="Start a project" secondary="Browse articles" secondaryHref="#articles" number="05" counter={false}
        previewLabel="studio journal" previewHeadline={['Build', 'notes.']}
        modules={['Planning', 'Development', 'Launch']} tags={['Web', 'Design', 'AI']} previewFooter="IDEAS FOR YOUR NEXT PROJECT" />
      <section id="articles" className="bg-cream">
        <Container className="pt-[77px] pb-[76px]">
          <PageHeading eyebrow="01 / Latest articles" title="Ideas you can use."
            description="Short reads to help you make better decisions about your next build." />
          <article className="mt-[33px] rounded-lg bg-card p-8 text-paper lg:p-10">
            <PostMeta post={latest} className="text-lime" />
            <h3 className="mt-4 max-w-[800px] text-[clamp(28px,3vw,42px)] leading-[1.15] font-semibold tracking-[-0.04em]">
              {latest.title}
            </h3>
            <p className="mt-3 max-w-[740px] text-[17px] leading-[26px] text-sage">{latest.excerpt}</p>
            <Button href={`/blog/${latest.slug}`} className="mt-6 gap-[14px]" aria-label={`Read article: ${latest.title}`}>
              Read article
              <Arrow />
            </Button>
          </article>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {older.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>
    </InteriorPage>
  )
}
