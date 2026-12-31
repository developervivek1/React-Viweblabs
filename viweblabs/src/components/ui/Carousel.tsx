import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Arrow } from './Arrow'

const arrowButton =
  'flex size-11 cursor-pointer items-center justify-center rounded-md bg-ink text-lime transition hover:bg-panel-raised'

/** Scroll-snap carousel: one slide on small screens, two from `md` up. */
export function Carousel({ label, slides }: { label: string; slides: ReactNode[] }) {
  const track = useRef<HTMLDivElement>(null)
  // Set while a button-initiated scroll is in flight, so repeated clicks keep advancing.
  const target = useRef<number | null>(null)
  const [active, setActive] = useState(0)
  const [positions, setPositions] = useState(slides.length)

  const slideStep = (element: HTMLDivElement) =>
    (element.children[0] as HTMLElement).offsetWidth + parseFloat(getComputedStyle(element).columnGap)

  const sync = () => {
    const element = track.current!
    const position = Math.round(element.scrollLeft / slideStep(element))
    if (target.current !== null && position !== target.current) return
    target.current = null
    setActive(position)
  }

  useEffect(() => {
    const element = track.current!
    const observer = new ResizeObserver(() => {
      target.current = null
      setPositions(Math.round((element.scrollWidth - element.clientWidth) / slideStep(element)) + 1)
      sync()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [slides.length])

  const goTo = (index: number) => {
    const element = track.current!
    const next = (index + positions) % positions
    target.current = next
    setActive(next)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollTo({ left: next * slideStep(element), behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const releaseTarget = () => {
    target.current = null
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        tabIndex={0}
        onScroll={sync}
        onPointerDown={releaseTarget}
        onWheel={releaseTarget}
        onKeyDown={releaseTarget}
        // Padding with matching negative margins leaves room for the card shadows inside the scroll clip.
        className="-mx-6 -mt-6 -mb-12 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pt-6 pb-12 [scrollbar-width:none]"
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            className="shrink-0 basis-full snap-start md:basis-[calc(50%-12px)]"
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="relative mt-8 flex items-center justify-between gap-4">
        <div className="flex">
          {Array.from({ length: positions }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show position ${index + 1} of ${positions}`}
              aria-current={index === active}
              onClick={() => goTo(index)}
              className="group flex h-6 cursor-pointer items-center px-1"
            >
              <span className="h-2 w-2 rounded-full bg-forest/30 transition-all group-aria-[current=true]:w-6 group-aria-[current=true]:bg-forest" />
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <button type="button" aria-label="Previous testimonial" onClick={() => goTo(active - 1)} className={arrowButton}>
            <Arrow direction="left" />
          </button>
          <button type="button" aria-label="Next testimonial" onClick={() => goTo(active + 1)} className={arrowButton}>
            <Arrow direction="right" />
          </button>
        </div>
      </div>
    </div>
  )
}
