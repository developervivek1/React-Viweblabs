import { contactLines, footerLinks, location, socialLinks } from '../../data/home'
import { Arrow } from '../ui/Arrow'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'

const columnTitle = 'font-mono text-[12px] leading-4 font-semibold uppercase text-lime'

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink">
      {/* Accent hairline and soft glows. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-lime/70 to-transparent" />
      <div aria-hidden="true" className="absolute -top-48 -left-40 -z-10 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(217_250_116/0.13),transparent)]" />
      <div aria-hidden="true" className="absolute -right-32 bottom-0 -z-10 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(47_90_60/0.45),transparent)]" />

      <Container className="pt-[72px] pb-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1.1fr] lg:gap-16">
          <div className="md:col-span-2 lg:col-span-1">
            <Logo size="footer" />
            <p className="mt-5 max-w-[420px] text-[16px] leading-[26px] text-sage">
              An independent web development and design studio serving clients worldwide.
            </p>
            <ul className="mt-7 flex gap-3">
              {socialLinks.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`ViWebLabs on ${social.label}`}
                    title={social.label}
                    className="flex size-11 items-center justify-center rounded-lg border border-line bg-panel text-paper transition hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-ink hover:shadow-[0_10px_24px_rgb(217_250_116/0.22)] motion-reduce:transform-none"
                  >
                    <Icon name={social.platform} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className={columnTitle}>Explore</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] leading-6 text-paper">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="group inline-flex items-center gap-2 transition-colors hover:text-lime">
                    {link.label}
                    <Arrow className="opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={columnTitle}>Get in touch</h2>
            <address className="mt-5 space-y-3 text-[15px] leading-6 text-sage not-italic">
              {contactLines.map((line) => (
                <a key={line.label} href={line.href} className="flex w-fit items-center gap-3 transition-colors hover:text-lime">
                  <Icon name="mail" className="size-4 text-lime" />
                  {line.label}
                </a>
              ))}
              <p className="flex items-center gap-3">
                <Icon name="pin" className="size-4 text-lime" />
                {location}
              </p>
            </address>
          </div>
        </div>

        {/* Oversized wordmark, scaled to the column width at every screen size. */}
        <svg aria-hidden="true" viewBox="0 0 1000 200" className="mt-14 block w-full select-none">
          <defs>
            <linearGradient id="footer-wordmark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d9fa74" stopOpacity="0.5" />
              <stop offset="1" stopColor="#d9fa74" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="164"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#footer-wordmark)"
            className="font-sans text-[200px] font-bold tracking-[-0.04em]"
          >
            ViWebLabs
          </text>
        </svg>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[12px] leading-4 text-sage">
          <p>© 2026 ViWebLabs</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-lime">
              Terms and Conditions
            </a>
            <a href="#top" className="flex items-center gap-2 hover:text-lime">
              Back to top
              <Arrow direction="down" className="rotate-180" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
