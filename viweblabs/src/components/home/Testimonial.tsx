interface TestimonialProps {
  quote: string
  author: string
}

export function Testimonial({ quote, author }: TestimonialProps) {
  return (
    <figure className="rounded-[20px] border border-white/60 bg-white/15 px-7 pt-[26px] pb-[26px] shadow-[0_14px_36px_rgb(46_70_40/0.12),inset_0_1px_0_rgb(255_255_255/0.7)]">
      <figcaption className="font-mono text-[12px] leading-4 text-forest uppercase">Client feedback</figcaption>
      <blockquote className="mt-[17px] text-[22px] leading-[30px] font-semibold">
        {quote}
      </blockquote>
      <p className="mt-[18px] font-mono text-[14px] leading-[18px] text-forest">{author}</p>
    </figure>
  )
}
