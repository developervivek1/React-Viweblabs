import { PostCard } from '../components/blog/PostCard'
import { PostMeta } from '../components/blog/PostMeta'
import { InteriorPage } from '../components/layout/InteriorPage'
import { Arrow } from '../components/ui/Arrow'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { PageHeading } from '../components/ui/PageHeading'
import { posts } from '../data/blog'

const titleClassName = 'mt-4 max-w-[900px] text-[clamp(36px,4.5vw,64px)] leading-[1.08] font-semibold tracking-[-0.05em] text-paper'

export function ArticlePage({ slug }: { slug: string }) {
  const post = posts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <InteriorPage>
        <section className="bg-ink">
          <Container className="py-20">
            <h1 className={titleClassName}>Article not found.</h1>
            <p className="mt-4 text-[19px] leading-[29px] text-sage">The article may have been moved or removed.</p>
            <Button href="/blog" className="mt-6 gap-[14px]">
              Back to the blog
              <Arrow />
            </Button>
          </Container>
        </section>
      </InteriorPage>
    )
  }

  const more = posts.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    <InteriorPage>
      <article>
        <header className="bg-ink">
          <Container className="pt-[70px] pb-[64px]">
            <a href="/blog" className="font-mono text-[12px] font-medium uppercase text-sage hover:text-paper">
              ← All articles
            </a>
            <PostMeta post={post} className="mt-8 text-lime" />
            <h1 className={titleClassName}>{post.title}</h1>
            <p className="mt-5 max-w-[640px] text-[19px] leading-[29px] text-sage">{post.excerpt}</p>
          </Container>
        </header>
        <div className="bg-cream">
          <Container className="pt-[28px] pb-[76px]">
            <div className="mx-auto max-w-[720px]">
              {post.sections.map((section) => (
                <section key={section.heading} className="mt-12">
                  <h2 className="text-[28px] leading-9 font-semibold tracking-[-0.02em]">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-[18px] leading-[30px] text-slate">{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>
          </Container>
        </div>
      </article>
      <section className="bg-mist">
        <Container className="pt-[77px] pb-[76px]">
          <PageHeading eyebrow="Keep reading" title="More from the blog." />
          <div className="mt-[33px] grid gap-6 md:grid-cols-3">
            {more.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </Container>
      </section>
    </InteriorPage>
  )
}
