import { Arrow } from '../ui/Arrow'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { BuildPreview } from './BuildPreview'

export function Hero() {
  return (
    <section id="home" className="bg-ink">
      <Container className="pt-[70px] pb-[52px]">
        <div className="flex flex-col items-start gap-12 lg:h-[405px] lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:shrink-0">
            <p className="flex items-center gap-3 font-mono text-[13px] leading-4 text-lime uppercase">
              <span className="size-2 shrink-0 rounded-full bg-lime" />
              Independent web development studio
            </p>
            <h1 className="mt-6 text-[clamp(44px,5.3vw,76px)] leading-[1.027] font-semibold tracking-[-0.05em] text-paper">
              Web experiences
              <br />
              <span className="text-lime">built for growth.</span>
            </h1>
            <p className="mt-7 max-w-[500px] text-[19px] leading-[29px] text-sage">
              ViWebLabs designs and develops fast, responsive websites and custom digital platforms for businesses
              ready to grow online.
            </p>
            <div className="mt-[23px] flex flex-wrap gap-3">
              <Button href="#contact" className="w-40 gap-[14px]">
                Start a project
                <Arrow />
              </Button>
              <Button href="#work" variant="outline" className="w-[179px] gap-[15px]">
                Explore our work
                <Arrow direction="down" className="text-lime" />
              </Button>
            </div>
          </div>

          <BuildPreview />
        </div>

        <div className="mt-[46px] flex justify-between border-t border-line pt-11 font-mono text-[11px] leading-4 text-sage uppercase">
          <p className="whitespace-pre">ViWebLabs{'  /  '}Digital studio</p>
          <p>01 / 03</p>
        </div>
      </Container>
    </section>
  )
}
