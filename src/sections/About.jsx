import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-inner">
        <SectionHeader index="01" label="About" id="about-title" title={<>An engineer who starts with <em>the problem</em>.</>} />

        <div className="about-text">
          <Reveal as="p" className="lede">
            I’m Vasundhara, a 2026 B.Tech graduate in Electronics and Communication Engineering from
            Vignan’s Institute of Engineering for Women, building my career in software — across
            full-stack development and AI engineering.
          </Reveal>
          <Reveal as="p" delay={0.05}>
            My most meaningful project began with a real client: a local cricket tournament organizer
            whose auction software, spreadsheets and paper bid sheets couldn’t keep up. I worked with
            them on what they needed and built CrickBid, which ran their live player auction. On the AI
            side, I build RAG pipelines, multi-agent systems and assistants that use tools safely — and
            I like understanding how each piece works, not treating the model as a black box.
          </Reveal>
        </div>
      </div>
    </section>
  )
}
