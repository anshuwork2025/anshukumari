import type { Metadata } from "next";
import { PhotoStack } from "@/components/photo-stack";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = { title: "A little about Anshu — Anshu Kumari", description: "A journal-like look at Anshu’s psychology, research, creativity and life outside work." };

export default function AboutPage() {
  return <main className="journal-page">
    <section className="journal-cover">
      <a className="journal-back" href="/">← Back to Anshu’s portfolio</a>
      <div className="journal-cover-copy"><span className="eyebrow">A few pages from my notebook</span><h1>Little things,<br /><i>big questions.</i></h1><p>Psychology, people, research, art—and the small moments that make me, me.</p></div>
      <figure className="journal-portrait"><span className="tape-mark" /><img src="/images/about-portrait.jpeg" alt="Anshu smiling beneath festive lights" /><figcaption>Hi, I’m Anshu ✷</figcaption></figure>
      <span className="journal-spark" aria-hidden="true">✳</span>
    </section>

    <section className="journal-spread spread-intro">
      <article className="sticky-note sticky-blue"><span className="eyebrow">A little about me</span><h2>Curiosity is usually where I start.</h2><p>Hey! I’m Anshu, a psychology graduate who finds people ridiculously interesting. Why do we make the decisions we make? Why do we trust certain products? Why do we abandon shopping carts and come back three days later? I have questions. A lot of them.</p><p>I love observing people, connecting little dots and figuring out what might be happening beneath the surface. Professionally curious, personally a little too observant.</p></article>
      <PhotoStack label="A few things I make" photos={[{src:"/images/digital-illustration.jpeg",alt:"A digital illustration made by Anshu"},{src:"/images/family-sketch.jpeg",alt:"A family sketch drawn by Anshu"},{src:"/images/art-journal-collage.jpeg",alt:"An art journal collage of sketches and visual ideas"}]} />
    </section>

    <section className="journal-spread spread-story">
      <div className="journal-section-heading"><span>01 / the backstory</span><h2>From psychology to people at work.</h2></div>
      <article className="journal-copy"><p>I started out studying Psychology, along with Journalism and Literature, and eventually went on to pursue my MSc in Psychology, specialising in Industrial and Organisational Psychology.</p><p>Research has always followed me. I’ve never wanted to keep psychology in textbooks or academic papers. I’m curious about how it works in the real world—in workplaces, technology, marketing, consumer behaviour and anywhere people are involved.</p><p>That curiosity also led me to HR. At <strong>LoadShare Networks, PurpleRain Tech Safe and NTTF</strong>, I explored HR Operations, Talent Acquisition and HR Analytics. I’ve coordinated onboarding for 330+ employees, supported recruitment and documentation, explored HR data and dashboards, and experimented with workflow automation.</p><p>It’s been an interesting way to understand people in organisational settings—from the moment someone applies for a job to their first day and everything in between.</p></article>
      <PhotoStack label="" photos={[{src:"/images/graduation-memory.jpeg",alt:"Anshu celebrating a milestone with family"},{src:"/images/co-curricular-project.jpeg",alt:"Anshu and classmates working together on a project"},{src:"/images/graduation-main.jpeg",alt:"Anshu at her university graduation"}]} />
    </section>

    <section className="journal-spread spread-research">
      <PhotoStack label="Research, explained out loud" photos={[{src:"/images/research-presentation.jpeg",alt:"Anshu presenting research to an audience"},{src:"/images/research-award.jpeg",alt:"Anshu’s research team celebrating an award"},{src:"/images/psychology-event.jpeg",alt:"Anshu with classmates at a psychology event"}]} />
      <article className="sticky-note sticky-pink"><span className="eyebrow">02 / the research rabbit hole</span><h2>People have a lot to say. I like listening.</h2><p>I’ve explored both qualitative and quantitative research. One of our research presentations won first prize at an international conference.</p><p>More recently, I’ve been exploring how psychology fits into UX Research and Behavioural Science. I enjoy talking to people, conducting interviews and sessions, coding responses, then making sense of the small observations that add up.</p><p>I’m also the person who wonders why we watch cat videos for hours, why Duolingo’s green owl became an internet icon, or what makes a product feel trustworthy.</p></article>
    </section>

    <section className="journal-spread spread-creative">
      <article className="sticky-note sticky-cream"><span className="eyebrow">03 / outside the research bubble</span><h2>A little creative chaos.</h2><p>I’m usually drawing something, making illustrations, editing videos, trying a new hobby, or saving approximately 500 ideas on Pinterest that I <em>will</em> get around to someday.</p><p>I’ve explored content creation and graphic design, too. My little creative corner on <a href="https://www.youtube.com/@anshuonli" target="_blank" rel="noreferrer"><strong>YouTube</strong></a> is where I experiment and express that side of myself.</p></article>
      <PhotoStack label="Paint, clay, and a little adventure" photos={[{src:"/images/pottery-day.jpeg",alt:"Anshu trying pottery"},{src:"/images/painted-clay.jpeg",alt:"Hand-painted clay pieces"},{src:"/images/dance-performance.jpeg",alt:"Anshu performing at a dance event"},{src:"/images/kayaking.jpeg",alt:"Anshu out kayaking"},{src:"/images/painted-memory.jpeg",alt:"A painting inspired by a favourite film"}]} />
    </section>

    <section className="journal-last-note"><span className="eyebrow">And the next chapter?</span><h2>Psychology, UX Research, behavioural science, consumer insights, marketing and technology.</h2><p>I’m excited to understand users, uncover consumer patterns, improve experiences and keep asking better questions along the way.</p><a className="pill-link" href="/#work">Back to the work <span aria-hidden="true">↗</span></a></section>
    <SiteFooter />
  </main>;
}
