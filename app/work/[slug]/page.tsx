import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { SiteFooter } from "@/components/site-footer";
import { AirbnbCaseStudy } from "@/components/airbnb-case-study";
import { MayaCaseStudy } from "@/components/maya-case-study";

// Some source PDFs preserve character tracking as literal spaces inside words.
// This small vocabulary repairs those extraction artifacts without merging
// neighboring words or rewriting the source copy.
const repairWords = `abandonment ability able about above accessibility according across action actions additional after all always ambiguity an and another any app apply appropriate ask assistant assume at attunement available avoid back barrier based because before benefit between both browsing build business but by calm can cards change check checked choice choose chosen clarity clear clearer close clothing compact committing concept concepts confidence confident confusing contextual control controls conversation could current customer decision decisions describe described describes discovery discover discoverability discoveries distance do does doing done down drafts effects effort each emotional empathy ended enough entry entrypoint entirely especially experience experiences every explain explained explains explanation explore explored exploring farm farmstay first fit follow following finding findings five focus followed footer for from full further future generic get getting give go good guest guests guide had has have help helping hidden high history home house how human i idea ideas impact important include included including individual information initial interaction interactive interest interpret interpretive interview interviews into intuitively involves is it its journey judge keep key know known kodagu language lead learn less let life like listing listings lists little load long look looking made make making major manage many matters maya may me means measure measures method methods methodology metrics might minutes moment moments more most move much my myntra name natural need needs nielsen no non observe observation observed occur of offer offers on one only open opportunity option options or organizational others outfit outfits overall overview page pages pairing pairings participant participants personal personalization personalized personalize personally phone people percent percentage perform persists person phenomenological planning platform possible practical practice preexisting preferences prepare problem problems product professional project prompts prompt provide provided psychological psychology qualify quantify questions quick quite rate ratings read recent recently recommendations recommendation recommend reference refinement relevance relevant remote remove repeat repeating report research response responses results return review reviews rewrite right roman row rule runs same say screen screens search searches searching section sections see selected self semi semi-structured session sessions set share shoppers shopping shop shortlist show showing sign simple single situations skill skills social spoken start starting states stay sticky structured student study styles success suggest suggested suggestions suits support supporting surface system task tasks technology tell ten test tested testing that the theme themes there these they thing things think this thought three throughout time to too top toward trust try type unclear understanding understand unhide user users using usually ux validate validation valuable various very view viewed visual voices wanted was way ways we web website what when where which while who why will with without women word words work workable working would write writing z zomato`.split(" ");

export function generateStaticParams() { return projects.filter((p) => !p.caseUrl).map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: `${project.title} — Anshu Kumari`, description: project.short } : {};
}

function paragraphsFor(slug: string) {
  const filename = slug === "airbnb-ux-audit" ? "airbnb.txt" : "maya.txt";
  const source = fs.readFileSync(path.join(process.cwd(), "tmp", "pdfs", filename), "utf8");
  const lines = source.split(/\r\n|\n|\r/).map((line) => line.trim()).filter(Boolean);
  if (slug === "airbnb-ux-audit" && lines[0]?.startsWith("Airbnb UX AuditFinding the friction")) lines.shift();
  const paragraphs: string[] = [];
  let current = "";
  const flush = () => { if (current.trim()) paragraphs.push(current.replace(/\s+/g, " ").trim()); current = ""; };
  for (const rawLine of lines) {
    let line = rawLine;
    for (const word of repairWords) {
      const spacedWord = new RegExp(`\\b${[...word].join("\\s*")}\\b`, "gi");
      line = line.replace(spacedWord, (match) => {
        const compact = match.replace(/\s/g, "");
        if (compact === compact.toUpperCase()) return word.toUpperCase();
        return compact[0] === compact[0].toUpperCase() ? word[0].toUpperCase() + word.slice(1) : word;
      });
    }
    line = line
      .replace(/(?<=\d)\s+(?=\d)/g, "")
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/\s+([’'])\s+/g, "$1")
      .replace(/\b([A-Za-z]+[’'][A-Za-z])\s+([A-Za-z])\b/g, "$1$2")
      .replace(/\bA bout\b/g, "About")
      .replace(/\ba bout\b/g, "about")
      .replace(/\bA bility\b/g, "Ability")
      .replace(/\ba bility\b/g, "ability")
      .replace(/\bA b le\b/g, "Able")
      .replace(/\ba b le\b/g, "able")
      .replace(/\bA b andonment\b/g, "Abandonment")
      .replace(/\ba b andonment\b/g, "abandonment")
      .replace(/\b([A-Z])\/\s+([A-Z])\b/g, "$1/$2")
      .replace(/\s+/g, " ")
      .trim();
    if (isSectionHeading(line)) { flush(); paragraphs.push(line); continue; }
    current += `${current ? " " : ""}${line}`;
    if (/[.!?][”’\"]?$/.test(line)) flush();
  }
  flush();
  return paragraphs;
}

function isSectionHeading(text: string) {
  return text.length < 90 && (/^(finding|the process|the findings|how i rated|findings at a glance|project at a glance|what maya|what i|what participants|why it matters|expected benefit|current maya|current ·|concept ·|learning|limitations|next steps|method|research question|research questions|validation|reflection|conclusion|references|product history|i explored|the problem|key takeaways|what changed|observation|what i noticed|potential impact|how i would validate|what i learned|finding theme severity|product at a glance|additional concept|how i explored)/i.test(text) || /^[A-Z0-9 ·—–,.:’'“”()/-]{5,}$/.test(text));
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.caseUrl) notFound();
  if (slug === "airbnb-ux-audit") return <AirbnbCaseStudy Footer={SiteFooter} />;
  if (slug === "myntra-ai-maya") return <MayaCaseStudy />;
  const paragraphs = paragraphsFor(slug);
  return (
    <main className="case-page web-case-page web-case-airbnb">
      <div className={`case-hero case-${project.accent}`}>
        <a className="back-link" href="/#work">← Back to Projects</a>
        <div className="case-copy"><span className="eyebrow">{project.type}</span><h1>{project.title}</h1><p className="case-subtitle">{project.subtitle}</p><p className="case-context">{project.context}</p><div className="case-methods"><span className="eyebrow">At a glance</span><p>{project.methods}</p></div></div>
        <img src={project.cover} alt="" />
      </div>
      <article className="web-case-body">
        <div className="web-case-intro"><span className="eyebrow">Full case study</span><h2>Finding the friction in a polished app</h2><p>An exploratory review, from the first walkthrough to five concept directions.</p></div>
        {paragraphs.map((text, index) => {
          const isHeading = isSectionHeading(text);
          return isHeading ? <h2 key={index}>{text}</h2> : <p key={index}>{text}</p>;
        })}
      </article>
      <div className="case-next"><span className="eyebrow">Keep exploring</span><a href="/#work">See the other projects ↗</a></div>
      <SiteFooter />
    </main>
  );
}
