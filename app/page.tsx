import { StressGame } from "@/components/stress-game";
import { ProjectCard } from "@/components/project-card";
import { SiteFooter } from "@/components/site-footer";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <main>
      <section className="hero dot-paper" id="home">
        <div className="hero-title-block">
          <span className="hero-kicker">✦ Psychology · People · Product · Curiosity ✦</span>
          <div className="hero-composition">
            <div className="hero-name-wrap">
              <h1 className="hero-title"><span>Anshu Kumari</span></h1>
              <div className="hero-illustrations" aria-label="Anshu's blue hand-drawn illustrations">
                <span className="hero-doodle hero-doodle-paint"><img src="/images/illustration-creative.png" alt="Anshu painting" /></span>
                <span className="hero-doodle hero-doodle-guitar"><img src="/images/illustration-guitar.png" alt="Anshu playing a guitar" /></span>
                <span className="hero-doodle hero-doodle-balloon"><img src="/images/illustration-search.png" alt="Anshu holding a balloon" /></span>
                <span className="hero-doodle hero-doodle-stand"><img src="/images/illustration-character.png" alt="Anshu standing" /></span>
              </div>
            </div>
            <p className="hero-tagline">Understanding people, decoding decisions,<br className="desktop-break" /> shaping experiences</p>
          </div>
        </div>
        <svg className="hero-loop hero-loop-left" viewBox="0 0 180 520" aria-hidden="true"><path d="M10 5C120 44 115 120 50 151S7 224 83 246s116 68 77 105-89 21-104 54 14 72 78 108" /></svg>
        <svg className="hero-loop hero-loop-right" viewBox="0 0 180 520" aria-hidden="true"><path d="M170 5C60 44 65 120 130 151s43 73-33 95S-19 314 20 351s89 21 104 54-14 72-78 108" /></svg>
        <span className="hero-scribble hero-scribble-star" aria-hidden="true">✳</span>
        <span className="hero-scribble hero-scribble-spark" aria-hidden="true">✧</span>
        <span className="hero-scribble hero-scribble-smile" aria-hidden="true">☺</span>
        <section className="reset-section hero-reset" id="reset">
          <StressGame />
        </section>
        <a className="scroll-cue after-reset" href="#work">Scroll to explore <span aria-hidden="true">↓</span></a>
      </section>

      <section className="section-wrap work-section" id="work">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A few things I’ve been curious about</span>
            <h2>Proof that good questions lead somewhere.</h2>
          </div>
        </div>
        <div className="work-group-label"><span>01</span> Personal UX case studies</div>
        <div className="project-grid">
          {projects.filter((project) => project.type === "Personal UX case study").map((project) => (
            <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />
          ))}
        </div>
        <div className="work-group-label academic-label"><span>02</span> Academic research</div>
        <div className="project-grid">
          {projects.filter((project) => project.type === "Academic research").map((project) => (
            <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />
          ))}
        </div>
      </section>

      <section className="about-peek section-wrap">
        <div className="about-peek-copy">
          <span className="eyebrow">A little more than the work</span>
          <h2>Professional curiosity.<br />Personal creative chaos.</h2>
          <a className="pill-link" href="/about">Get to know me <span aria-hidden="true">↗</span></a>
        </div>
        <a className="about-peek-photo" href="/about" aria-label="Read Anshu’s story">
          <img src="/images/about-portrait.jpeg" alt="Anshu smiling beneath festive lights" loading="lazy" />
          <span>currently in my character development era ✷</span>
        </a>
      </section>

      <SiteFooter />
    </main>
  );
}
