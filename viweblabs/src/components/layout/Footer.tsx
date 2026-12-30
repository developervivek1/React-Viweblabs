import { contactLines, footerLinks, location } from '../../data/home'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'

const columnTitle = 'font-mono text-[11px] leading-[14px] font-semibold uppercase text-lime'

export function Footer() {
  return (
    <footer className="bg-ink">
      <Container className="pt-[46px] pb-6">
        <div className="grid gap-10 md:grid-cols-2 lg:min-h-[173px] lg:grid-cols-[687px_221px_1fr] lg:gap-0">
          <div className="pt-px">
            <Logo size="footer" />
            <p className="mt-[13px] text-[15px] leading-[22px] text-sage">
              An independent web development and design studio serving clients worldwide.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className={columnTitle}>Explore</h2>
            <ul className="mt-[5px] text-[15px] leading-7 text-paper">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-lime">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={columnTitle}>Get in touch</h2>
            <address className="mt-[5px] text-[15px] leading-7 text-sage not-italic">
              {contactLines.map((line) => (
                <a key={line.label} href={line.href} className="block hover:text-lime">
                  {line.label}
                </a>
              ))}
              <span className="block">{location}</span>
            </address>
          </div>
        </div>

        <div className="mt-[9px] flex justify-between gap-4 border-t border-panel-raised pt-[26px] font-mono text-[12px] leading-4 text-sage">
          <p>© 2026 ViWebLabs</p>
          <a href="#" className="hover:text-lime">
            Terms and Conditions
          </a>
        </div>
      </Container>
    </footer>
  )
}
