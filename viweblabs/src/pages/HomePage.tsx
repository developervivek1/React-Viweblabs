import { Contact } from '../components/home/Contact'
import { CtaBanner } from '../components/home/CtaBanner'
import { Hero } from '../components/home/Hero'
import { SelectedWork } from '../components/home/SelectedWork'
import { Services } from '../components/home/Services'
import { Stats } from '../components/home/Stats'
import { Studio } from '../components/home/Studio'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <SelectedWork />
        <Studio />
        <Contact />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
