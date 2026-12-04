import type { ComponentType } from "react";

const findings = [
  ["Recent searches cannot be cleared", "Control over my history", "3", "“Clear searches” plus an × on each row"],
  ["Recently viewed has no bulk clear", "Control over my history", "2", "“Clear all” beside “Today”"],
  ["Homes I had ruled out kept coming back", "Browsing in loops", "3", "“Hide this listing” for 30 days, with Undo"],
  ["“All fees included”: included what?", "Clarity before committing", "2", "A “Know more” link"],
  ["Key details are hard to reach on a listing", "Clarity before committing", "2", "Jump links to “What this place offers” and “Things to know”"],
];

const studies: { title: string; paragraphs: [string, string][]; images: string[]; caption: string; imageAlts?: string[]; imagesClass?: string; followImages?: string[]; followCaption?: string; followImageAlts?: string[]; benefit: string; severity: string }[] = [
  {
    title: "Finding 1: Recent searches that cannot be cleared",
    paragraphs: [
      ["Observation.", "Recent searches save the exact destination, dates and number of guests, which is genuinely helpful when you want to pick up where you left off. But I could not remove a single search, and I could not clear them all at once."],
      ["Why it matters.", "Saving full searches is good design because it lets people recognise what they did instead of having to remember it (Recognition over recall). The gap is control. People like personalisation until it feels like their history is on display, and a visible trail of plans can feel exposing. With no clear option, the app also gives no hint of what a person can do about it. In Nielsen’s terms this touches user control and freedom (#3) and efficiency of use (#7)."],
      ["What I would try.", "A quiet “Clear searches” action beside the “Recent searches” heading, and a small × on each row, so people can remove one search or clear the lot."],
    ],
    images: ["finding1-figure.png"], caption: "Figure 1. Recent searches: current app (left) and my concept (right).", imagesClass: "single",
    benefit: "People could manage their history with less guesswork and more confidence in their privacy. I would test whether guests notice the controls, understand what each one removes, and feel sure about using them.",
    severity: "3 (major). It matters most in privacy-sensitive moments, and I found no way around it in the app.",
  },
  {
    title: "Finding 2: Recently viewed with no bulk clear",
    paragraphs: [
      ["Observation.", "The Recently viewed page let me remove homes one by one, but I found no way to clear them all."],
      ["Why it matters.", "Deleting twenty homes one tap at a time is a lot of effort at the very moment someone cares about privacy. When effort is high and the reason is personal, people tend to give up and live with it, and that quietly wears away trust."],
      ["What I would try.", "A “Clear all” action beside “Today” on the full history page, keeping the individual × controls so quick edits and bulk clearing both work."],
    ],
    images: ["recently-viewed-current-phone.png", "recently-viewed-clear-all-phone.png"], caption: "Figure 2. Recently viewed: current app (left) and my concept (right).",
    imageAlts: ["Recently viewed page in the current app, shown in a complete Android phone frame", "Recently viewed page with Clear all in the proposed concept, shown in a complete Android phone frame"],
    benefit: "A bulk action could turn many taps into one. I would measure taps and time to clear history, and test whether a confirmation step prevents accidental deletions.",
    severity: "2 (minor). Deleting is possible, just tedious.",
  },
  {
    title: "Finding 3: Homes I had ruled out kept coming back",
    paragraphs: [
      ["Observation.", "I had looked through many homes and ruled some out because they were not right for me. When I started running out of options, I loosened my filters and explored again. But several homes I had already considered and passed over came back into the feed. Instead of moving on to new possibilities, I found myself repeating the same comparisons. It made browsing feel like a loop."],
      ["Why it matters.", "Seeing a listing again after deciding it was not a fit takes attention away from discovering new options and can make the search feel less productive. Repeating the same evaluation adds to decision fatigue. A temporary, reversible way to set one home aside supports user control and freedom (#3) and saves effort (#7). It has to be reversible, because what a user needs can change."],
      ["What I would try.", "A per-listing “Hide this listing” action that keeps one specific home out of Explore for 30 days, with an Undo in case it was tapped by mistake. A “Hidden listings” area in Account settings lets guests review and restore a home sooner. I kept “Show me fewer like this” as a separate control: it changes similar recommendations, while hiding manages one specific listing."],
    ],
    images: ["original-listing-android-phone.png", "listing-actions---android-phone.png", "after-hiding---android-phone.png"], caption: "Figure 3. My concept flow: the original screen, the listing actions menu, and the confirmation with Undo.",
    imageAlts: ["Original Airbnb listing screen in a complete Android phone frame", "Listing actions menu in a complete Android phone frame", "Listing hidden confirmation with Undo in a complete Android phone frame"],
    imagesClass: "three",
    followImages: ["phone-1---profile---original-ui.png", "phone-2---account-settings---suggested.png", "phone-3---hidden-listings---suggested.png"], followCaption: "Figure 4. Where users could review and restore hidden listings: Profile, then Account settings.",
    followImageAlts: ["Airbnb Profile screen", "Account settings with Hidden listings", "Hidden listings page with the guest house and Unhide control"],
    benefit: "Guests could move past homes they have already ruled out without losing them permanently, and bring one back if their plans change. I would test whether guests understand the 30-day period, can tell the two controls apart, and feel confident about undoing a hide.",
    severity: "3 (major). It repeats across a long search, and I found no way to dismiss a home.",
  },
  {
    title: "Finding 4: “All fees included”: included what?",
    paragraphs: [
      ["Observation.", "The app tells guests they will see one price for their trip, all fees included. It is a welcome promise, but it left me unsure exactly what was inside that price: the number of nights, the number of guests, the taxes."],
      ["Why it matters.", "A price label has to match what a person expects (Nielsen #2 and #10). When it cannot be understood at a glance, people either guess or tap away. Not knowing the full cost also makes people hesitate, and if the final number differs from the one they anchored on, trust drops."],
      ["What I would try.", "A small, underlined “Know more” link below the message, offering details without crowding it."],
    ],
    images: ["ori.png", "sugg.png"], caption: "Figure 5. The fees message: current app (left) and my concept (right).",
    benefit: "Guests could check the explanation before continuing. I would test whether they notice the link and whether it actually answers their question.",
    severity: "2 (minor). The checkout breakdown is clear, so the gap is at the earlier, search stage.",
  },
  {
    title: "Finding 5: Key details that are hard to reach on a listing",
    paragraphs: [
      ["What I noticed.", "On the listing I explored, the details I use to decide, what the place offers and the Things to know (house rules etc), sat further down the page than I expected. Reviews matter and I would never remove them, but reaching a deal-breaker such as whether smoking is allowed meant a lot of scrolling."],
      ["Why it matters.", "Long sections make people scroll more, and the effort of comparing rises with every screen. Earlier items also get more attention than later ones, so deal-breaker information works best when it is easy to find. Loss aversion matters too: discovering a rule after investing so much time in one property feels like a loss."],
      ["What I would try.", "Compact “What this place offers” and “Things to know” links near the top that jump straight to those sections, without removing reviews."],
    ],
    images: ["exact-listing-screenshot---image-layer.png", "suggested-2-improvement---android-phone.png"], caption: "Figure 6. Listing page: current app (left) and my concept with jump links (right).",
    benefit: "Guests could reach decision-critical details faster. I would test whether the links are clear and whether the row still feels uncluttered.",
    severity: "2 (minor). The information is reachable by scrolling, so this is about effort and not a blocker.",
  },
];

function Figure({ images, caption, className = "", alts }: { images: string[]; caption: string; className?: string; alts?: string[] }) {
  return <figure className={`airbnb-figure ${className}`}>
    <div className="airbnb-figure-images">{images.map((image, index) => <img key={image} src={`/images/airbnb/${image}`} alt={alts?.[index] || caption} loading="lazy" />)}</div>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function AirbnbCaseStudy({ Footer }: { Footer: ComponentType }) {
  return <main className="airbnb-report">
    <a className="airbnb-back" href="/#work">← Back to Projects</a>
    <header className="airbnb-report-header">
      <h1>Airbnb UX Audit</h1>
      <p className="airbnb-deck">Finding the friction in a polished app</p>
      <p className="airbnb-byline">A first-time-user study of the Airbnb Android app · Personal project by Anshu Kumari</p>
    </header>
    <section className="airbnb-report-section">
      <h2>Project at a glance</h2>
      <p>Airbnb is matured enough that its friction might hide in quiet moments: hesitation, repetition, or unclear controls. I used the Android app as a first-time guest, found five such moments, rated them, and designed a concept fix for each.</p>
    </section>
    <section className="airbnb-report-section">
      <h2>The Process</h2>
      <p>I chose Airbnb as a polished product, but approached it without a hypothesis. I wanted to experience the journey like a new user and notice where it demanded extra effort.</p>
      <p>The turning point came when I tried to clear my search history for privacy reasons and discovered there was no way to do it. That moment of feeling stuck changed how I read the journey. I began watching for the steps where I hesitated and felt uncertainty about what each control would do.</p>
      <p>I took screenshot of the screens while moving through the app, noting pauses, repetition, confusion, and unclear controls. I grouped these into opportunities and interpreted them through Nielsen’s heuristics and behavioral science concepts like cognitive load, decision fatigue, and ambiguity. I re-checked key moments on a second phone.</p>
      <p>This was an exploratory review. I did not interview users or run usability tests, so the findings and ratings are informed judgements to confirm with real participants. I have also mentioned how I would test these findings further if provided with resources.</p>
    </section>
    <section className="airbnb-report-section">
      <h2>How I rated severity</h2>
      <p>I rated each finding on Nielsen’s 0–4 scale by considering frequency, impact, and persistence. Because I was the sole evaluator, these ratings are prioritisation signals rather than measured results.</p>
      <p>My suggestions should reduce friction without disturbing these strengths of the app.</p>
    </section>
    <section className="airbnb-findings-glance">
      <h2>Findings at a glance</h2>
      <div className="airbnb-table-scroll"><table><thead><tr><th>#</th><th>Finding</th><th>Theme</th><th>Severity</th><th>Concept fix</th></tr></thead>
        <tbody>{findings.map((row, i) => <tr key={i}><td>{i + 1}</td>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>
    </section>
    <section className="airbnb-findings">
      <h2>The findings</h2>
      {studies.map((study) => <section className="airbnb-finding" key={study.title}>
        <h3>{study.title}</h3>
        {study.paragraphs.map(([label, text]) => <p key={label}><strong>{label}</strong> {text}</p>)}
        <Figure images={study.images} caption={study.caption} className={study.imagesClass || ""} alts={study.imageAlts} />
        {study.followImages && <Figure images={study.followImages} caption={study.followCaption!} className="two-plus-one" alts={study.followImageAlts} />}
        <p><strong>Expected benefit and how I would check.</strong> {study.benefit}</p>
        <p><strong>Severity {study.severity.split(".")[0]}.</strong> {study.severity.substring(study.severity.indexOf(".") + 1).trim()}</p>
      </section>)}
    </section>
    <section className="airbnb-report-section closing-section">
      <h2>Potential impact</h2>
      <p>I did not measure impact, so what follows are hypotheses, not results. For users, the changes aim to reduce repeated work, give people more control over their own history, and make prices and rules clearer before they commit. For the business, those same changes could plausibly help users reach a shortlist faster, keep fewer people stuck in long searches, build trust through visible privacy controls, and reduce surprises that lead to support questions or cancellations. Each of these is something I would verify, not assume.</p>
      <h2>How I would validate this</h2>
      <p>The strongest next step is to put these ideas in front of real people. With more time and resources, I would work through the following in order.</p>
      <p><strong>1. Usability testing.</strong> Five to eight participants, three tasks: clear their history, find out whether smoking is allowed, and hide a home and then restore it. I would compare the current app with my concept.</p>
      <p><strong>2. Prototype and compare.</strong> Build a clickable prototype of the five concepts and compare task success, time on task, taps and repeat listing views against the current flows.</p>
      <p><strong>3. Second evaluator.</strong> Ask another researcher to rate severity independently, so the ratings are less dependent on one person’s view.</p>
      <h2>Limitations</h2>
      <p>This was one evaluator, and a small number of devices, on one version of the app, with no real users. My ratings are judgements and not measurements. With more resources I would run the tests above, combine them with usability testing and A/B test the concepts with real users.</p>
      <h2>What I learned</h2>
      <p>Polished products hide their gaps in specific moments, not everywhere. Almost everything in Airbnb worked, and the friction appeared at the edges: a wish for privacy, a long search, a price I could not fully read. Looking at who might be failed in those moments, and how they would feel, was more useful than asking what was wrong.</p>
      <p>Every idea is a trade-off. Privacy controls pull against personalisation, hiding pulls against discovery, and jump links pull against clutter. Treating each idea as a hypothesis with a way to test it is what turns a good idea into evidence, and that is the habit I want to carry into every project.</p>
    </section>
    <div className="airbnb-report-footer"><span>Keep exploring</span><a href="/#work">See the other projects ↗</a></div>
    <Footer />
  </main>;
}

