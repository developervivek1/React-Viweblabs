import type { Post } from '../../data/blog'
import { TextLink } from '../ui/TextLink'
import { PostMeta } from './PostMeta'

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="flex flex-col rounded-lg border border-rule bg-white px-[23px] pt-6 pb-[23px]">
      <PostMeta post={post} className="text-forest" />
      <h3 className="mt-4 text-[23px] leading-[30px] font-semibold">{post.title}</h3>
      <p className="mt-3 mb-5 text-[15px] leading-[22px] text-slate">{post.excerpt}</p>
      <TextLink
        href={`/blog/${post.slug}`}
        aria-label={`Read article: ${post.title}`}
        className="mt-auto self-start text-[14px] leading-5 text-forest"
      >
        Read article
      </TextLink>
    </article>
  )
}
