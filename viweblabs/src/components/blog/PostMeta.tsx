import type { Post } from '../../data/blog'

const formatDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export function PostMeta({ post, className = '' }: { post: Post; className?: string }) {
  const words = post.sections.flatMap((section) => [section.heading, ...section.paragraphs]).join(' ').split(/\s+/)

  return (
    <p className={`flex flex-wrap gap-x-3 font-mono text-[12px] leading-4 font-medium uppercase ${className}`}>
      <span>{post.category}</span>
      <span aria-hidden="true">/</span>
      <time dateTime={post.date}>{formatDate.format(new Date(post.date))}</time>
      <span aria-hidden="true">/</span>
      <span>{Math.ceil(words.length / 200)} min read</span>
    </p>
  )
}
