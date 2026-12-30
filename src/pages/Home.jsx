import Hero from '../sections/Hero'
import About from '../sections/About'
import CrickBid from '../sections/CrickBid'
import Projects from '../sections/Projects'
import Skills from '../sections/Skills'
import Achievements from '../sections/Achievements'
import Journey from '../sections/Journey'
import Contact from '../sections/Contact'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <About />
      <CrickBid />
      <Projects />
      <Skills />
      <Achievements />
      <Journey />
      <Contact />
    </>
  )
}
