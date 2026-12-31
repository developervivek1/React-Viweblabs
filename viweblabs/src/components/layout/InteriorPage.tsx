import type { ReactNode } from 'react'
import { BuildPreview } from '../home/BuildPreview'
import { CtaBanner } from '../home/CtaBanner'
import { Arrow } from '../ui/Arrow'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Footer } from './Footer'
import { Header } from './Header'

interface PageHeroProps {
  eyebrow: string
  title: string
  accent: string
  description: string
  action: string
  actionHref?: string
  /** Shows the "02 / 03" page counter from the Figma frames. */
  counter?: boolean
  secondary: string
  secondaryHref: string
  number: string
  previewLabel: string
  previewHeadline: [string, string]
  modules: string[]
  tags: string[]
  previewFooter: string
}

export function PageHero(props: PageHeroProps) {
  return (
    <section className="bg-ink">
      <Container className="pt-[70px] pb-[52px]">
        <div className="flex flex-col items-start gap-12 lg:min-h-[405px] lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[530px]">
            <p className="flex items-center gap-3 font-mono text-[13px] uppercase text-lime">
              <span className="size-2 rounded-full bg-lime" />{props.eyebrow}
            </p>
            <h1 className="mt-6 text-[clamp(44px,5.3vw,76px)] leading-[1.027] font-semibold tracking-[-0.05em] text-paper">
              {props.title}<br /><span className="text-lime">{props.accent}</span>
            </h1>
            <p className="mt-[23px] max-w-[520px] text-[19px] leading-[29px] text-sage">{props.description}</p>
            <div className="mt-[23px] flex flex-wrap gap-3">
              <Button href={props.actionHref ?? '/contact'} className="gap-4">{props.action}<Arrow /></Button>
              <Button href={props.secondaryHref} variant="outline" className="gap-4">{props.secondary}<Arrow direction="down" className="text-lime" /></Button>
            </div>
          </div>
          <BuildPreview number={props.number} label={props.previewLabel} headline={props.previewHeadline} modules={props.modules} tags={props.tags} footer={props.previewFooter} />
        </div>
        <div className="mt-[46px] flex justify-between border-t border-line pt-11 font-mono text-[11px] uppercase text-sage">
          <p>ViWebLabs &nbsp;/&nbsp; Digital studio</p>
          {(props.counter ?? true) && <p>{props.number} / 03</p>}
        </div>
      </Container>
    </section>
  )
}

export function InteriorPage({ children, cta = true }: { children: ReactNode; cta?: boolean }) {
  return (
    <>
      <Header />
      <main>
        {children}
        {cta && <CtaBanner />}
      </main>
      <Footer />
    </>
  )
}
