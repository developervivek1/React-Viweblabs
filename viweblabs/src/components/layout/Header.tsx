import { useState } from 'react'
import { navLinks } from '../../data/home'
import { Arrow } from '../ui/Arrow'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  // Sub-pages such as /blog/<article> keep their parent link highlighted.
  const isActive = (href: string) => path === href || path.startsWith(`${href}/`)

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
          aria-label="Primary"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-[84px] z-10 flex-col gap-5 border-b border-line bg-ink p-6 md:static md:flex md:flex-row md:items-center md:gap-[35px] md:border-0 md:p-0`}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 text-[14px] leading-5 font-medium text-sage hover:text-paper aria-[current=page]:text-paper"
            >
              {isActive(link.href) && <span className="size-1.5 rounded-full bg-lime" />}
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
