import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Hero } from '../components/Hero'
import { Process } from '../components/Process'
import { Services } from '../components/Services'
import { Work } from '../components/Work'

export function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <Work />
      <Process />
      <About />
      <Contact />
    </main>
  )
}
