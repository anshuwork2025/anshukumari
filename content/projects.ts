export type Project = {
  slug: string;
  title: string;
  type: "Personal UX case study" | "Academic research";
  short: string;
  cover: string;
  accent: string;
  subtitle: string;
  context: string;
  methods: string;
  caseUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "airbnb-ux-audit",
    title: "Airbnb UX Audit",
    type: "Personal UX case study",
    short: "A first-time guest walkthrough surfaced five friction points, prioritized with Nielsen’s heuristics and severity ratings, then translated into concept fixes.",
    cover: "/images/cover-airbnb.png",
    accent: "airbnb",
    subtitle: "Proof that good taste is good business.",
    context: "An exploratory review of Airbnb’s Android app, focused on the small moments where a polished trip-planning flow asked guests to repeat themselves or guess what a control would do.",
    methods: "First-time-user walkthrough · heuristic review · severity rating · concept design",
  },
  {
    slug: "myntra-ai-maya",
    title: "Myntra AI — Maya",
    type: "Personal UX case study",
    short: "Five think-aloud sessions explored Maya’s discoverability, relevance and confidence; synthesis produced three user themes and concept directions to validate.",
    cover: "/images/cover-myntra.png",
    accent: "pink",
    subtitle: "Exploring the Myntra AI assistant.",
    context: "A practice study of Myntra’s Maya assistant using a realistic wedding-outfit task. The concepts are exploratory directions, not a shipped or validated redesign.",
    methods: "Five 30–40 minute think-aloud sessions · thematic coding · concept exploration",
  },
  {
    slug: "between-logic-and-closeness",
    title: "Between Logic and Closeness",
    type: "Academic research",
    short: "Eight semi-structured interviews analyzed with IPA examine how technical work and emotional attunement meet in romantic relationships.",
    cover: "/images/cover-relationships-v2.svg",
    accent: "blue",
    subtitle: "Exploring emotional attunement, empathy and romantic relationship dynamics among tech professionals.",
    context: "An independent master’s research project that listens to how Indian tech professionals notice, respond to and share emotions with their partners.",
    methods: "8 participants · semi-structured interviews · Interpretative Phenomenological Analysis",
    caseUrl: "/case-studies/between-logic-and-closeness.html",
  },
  {
    slug: "always-starting-over",
    title: "Always Starting Over",
    type: "Academic research",
    short: "Nine wives of non-commissioned Air Force personnel describe how repeated relocations shape friendship, work, marriage, identity and coping.",
    cover: "/images/cover-iaf-research-v2.svg",
    accent: "cream",
    subtitle: "Navigating social, emotional and identity challenges.",
    context: "A psychology research project on the lived experiences of spouses of Indian Air Force personnel, including the social, emotional, and identity challenges shaped by repeated relocations.",
    methods: "9 participants · telephone interviews · phenomenological qualitative study",
    caseUrl: "/case-studies/always-starting-over.html",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
