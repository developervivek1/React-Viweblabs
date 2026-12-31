import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { navLinks } from '../../data/home'
import { Arrow } from '../ui/Arrow'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>())
  const [indicator, setIndicator] = useState<{ x: number; y: number } | null>(null)
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  // Sub-pages such as /blog/<article> keep their parent link highlighted.
  const isActive = (href: string) => path === href || path.startsWith(`${href}/`)
  const activeHref = navLinks.find((link) => isActive(link.href))?.href

  const moveIndicatorTo = useCallback((href?: string) => {
    const nav = navRef.current
    const link = href ? linkRefs.current.get(href) : undefined
    if (!nav || !link) return

    const navBounds = nav.getBoundingClientRect()
    const linkBounds = link.getBoundingClientRect()
    if (!linkBounds.width) return

    setIndicator({
      x: linkBounds.left - navBounds.left + 2,
      y: linkBounds.top - navBounds.top + (linkBounds.height - 6) / 2,
    })
  }, [])

  useLayoutEffect(() => {
    moveIndicatorTo(activeHref)
    const handleResize = () => moveIndicatorTo(activeHref)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [activeHref, open, moveIndicatorTo])

  return (
    <header className="border-b border-line bg-ink">
      <Container className="flex h-[83px] items-center justify-between">
        <Logo />

        <button
          type="button"
          className="rounded-md border border-line px-4 py-2 text-[14px] font-semibold text-paper md:hidden"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>

        <nav
          id="primary-nav"
          ref={navRef}
          aria-label="Primary"
          onPointerLeave={() => moveIndicatorTo(activeHref)}
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-[84px] z-10 flex-col gap-5 border-b border-line bg-ink p-6 md:relative md:inset-x-auto md:top-auto md:flex md:flex-row md:items-center md:gap-[35px] md:border-0 md:p-0`}
        >
          {indicator && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 size-1.5 rounded-full bg-lime transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)` }}
            />
          )}
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              ref={(element) => {
                if (element) linkRefs.current.set(link.href, element)
                else linkRefs.current.delete(link.href)
              }}
              aria-current={isActive(link.href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
              onPointerEnter={() => moveIndicatorTo(link.href)}
              className="flex items-center gap-2 pl-3 text-[14px] leading-5 font-medium text-sage hover:text-paper aria-[current=page]:text-paper"
            >
              {link.label}
            </a>
          ))}
          <a href="/contact" className="text-[14px] font-medium text-lime md:hidden" onClick={() => setOpen(false)}>
            Contact us
          </a>
        </nav>

        <Button href="/contact" variant="outline" size="lg" className="w-[139px] gap-[17px] !text-[14px] max-md:hidden">
          Contact us
          <Arrow direction="down" className="text-lime" />
        </Button>
      </Container>
    </header>
  )
}
