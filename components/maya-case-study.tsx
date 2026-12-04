import { SiteFooter } from "@/components/site-footer";

type EvidenceImage = {
  src: string;
  alt: string;
  label: string;
  caption: string;
};

function EvidencePair({ current, concept }: { current: EvidenceImage; concept: EvidenceImage }) {
  return (
    <div className="maya-evidence-pair">
      {[current, concept].map((item) => (
        <figure className="maya-evidence-card" key={item.src}>
          <h4>{item.label}</h4>
          <img src={item.src} alt={item.alt} />
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="maya-detail"><h4>{label}</h4><div>{children}</div></div>;
}

function Finding({
  number,
  category,
  title,
  summary,
  children,
}: {
  number: string;
  category: string;
  title: string;
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <section className="maya-finding" aria-labelledby={`maya-finding-${number}`}>
      <span className="maya-label">FINDING {number} · {category}</span>
      <h3 id={`maya-finding-${number}`}>{title}</h3>
      <p className="maya-finding-summary">{summary}</p>
      {children}
    </section>
  );
}

export function MayaCaseStudy() {
  return (
    <main className="case-page web-case-page web-case-maya maya-report">
      <header className="maya-case-intro">
        <a className="back-link" href="/#work">← Back to Projects</a>
        <span className="maya-label">UX RESEARCH / MYNTRA AI</span>
        <h1>Exploring Myntra AI assistant- Maya</h1>
        <p className="maya-question">How might Myntra’s AI shopping assistant help people move from a shopping need to a confident, relevant choice?</p>
        <p className="maya-project-type">Personal Project</p>

        <section className="maya-overview" aria-labelledby="maya-overview-title">
          <span className="maya-label">PROJECT AT A GLANCE</span>
          <h2 id="maya-overview-title">A practice study of Maya in Myntra’s shopping journey.</h2>
          <dl>
            <div><dt>PRODUCT</dt><dd>Maya is Myntra’s AI-powered fashion shopping assistant.</dd></div>
            <div><dt>MY ROLE</dt><dd>I planned and facilitated the study, analyzed and coded sessions, developed themes, and created sample concepts in Figma with ChatGPT support.</dd></div>
            <div><dt>METHOD</dt><dd>Five 30-40 minute think-aloud sessions. Most participants were friends from my personal network.</dd></div>
            <div><dt>OUTPUT</dt><dd>Three user themes, concept directions, and a plan for validating them. This is a practice study, not a shipped or tested redesign.</dd></div>
          </dl>
        </section>
      </header>

      <article className="maya-case-body">
        <section className="maya-section">
          <span className="maya-label">WHAT MAYA IS, AND WHY I CHOSE IT</span>
          <h2>The product opportunity started with a question I had as a shopper.</h2>
          <ul className="maya-bullets">
            <li><strong>What is Maya?</strong><p>Maya lets shoppers describe an occasion, outfit need, or style preference in natural language and explore product ideas within Myntra.</p></li>
            <li><strong>Why I chose it</strong><p>AI is appearing across apps I use, from Hotstar to Zomato. I also ask ChatGPT or Gemini for clothing suggestions or help choosing a vibe, and find that useful. I wanted to explore whether Myntra’s AI could offer similar help closer to the shopping journey.</p></li>
          </ul>
          <h3 className="maya-subsection-label">PRODUCT HISTORY</h3>
          <p>Myntra’s 2023 MyFashionGPT announcement described a ChatGPT 3.5-powered fashion discovery feature, with natural-language prompts, cross-category ensemble suggestions, and follow-up refinements. I used it as historical context for the product idea; I did not assume those launch details describe today’s Maya experience.</p>
        </section>

        <section className="maya-section">
          <span className="maya-label">I EXPLORED MAYA BEFORE PLANNING THE STUDY</span>
          <h2>I began by following the experience in the Myntra AI - Maya, my initial observation about the product was the way it provided results.</h2>
          <ul className="maya-bullets">
            <li><p>I began by exploring Myntra’s AI assistant, Maya, with a few prompts. These covered contexts such as budget and occasion, as well as simple, natural-language requests. Overall, Maya felt generic, and the experience did not feel like I was using an AI assistant. I shaped the study to explore the experience in more depth and understand how users felt about using Maya.</p></li>
          </ul>
        </section>

        <section className="maya-section">
          <span className="maya-label">HOW I EXPLORED THE QUESTIONS</span>
          <h2>I used a realistic shopping task to understand discovery, usefulness, and confidence, not just whether a prompt returned products.</h2>
          <Detail label="RESEARCH QUESTION">Could Maya help shoppers find an occasion-appropriate wedding outfit within budget, and how is their shopping experience using Myntra AI - Maya?</Detail>
          <ul className="maya-bullets">
            <li><strong>Participants</strong><p>I spoke with five people: three women and two men. Four sessions were in person and one was remote. Most participants were friends recruited through my personal network, so this was a convenience sample.</p></li>
            <li><strong>Tasks</strong><p>Participants tried to find Maya, use shopping prompts, find a wedding outfit within budget, and describe their overall experience, including whether the responses felt useful.</p></li>
            <li><strong>Session method</strong><p>I ran task-based, think-aloud sessions lasting about 30-40 minutes. I let participants describe what they noticed, expected, and found confusing as they moved through the flow. After that i asked a few questions to understand their experience better.</p></li>
            <li><strong>Synthesis</strong><p>I coded repeated comments and in Miro, grouped recurring codes, and developed the themes below. The findings are directional and may not represent Myntra shoppers broadly.</p></li>
            <li><strong>Concept work</strong><p>After synthesis, I used Figma with ChatGPT support to make sample feature directions easier to discuss. These are concepts to test.</p></li>
          </ul>
        </section>

        <section className="maya-findings">
          <h2>Findings</h2>

          <Finding number="01" category="DISCOVERABILITY" title="Maya was easy to miss" summary="Participants had not noticed Maya before the study and felt there was a lot of things on that particular screen because of which maya ai did not stand out. Discovery was the first barrier to getting any value from the assistant.">
            <Detail label="WHAT I OBSERVED">All five participants said they had not used Maya before because they had not noticed it.</Detail>
            <Detail label="WHAT PARTICIPANTS SAID"><blockquote>“i have not used maya ai before, because i never really noticed it”</blockquote><blockquote>“i think there is alot of things because of which i didn't see it”</blockquote></Detail>
            <Detail label="WHY IT MATTERS">If shoppers do not notice or understand the entry point, they cannot benefit from Maya. Discovery needs to come before we judge whether its recommendations are useful.</Detail>
            <Detail label="WHAT I WOULD TRY — AND WHY">I would give Maya a clearer, need-led entry on the shopping home, then greet shoppers with a contextual welcome and useful starter prompts. The entry explains what Maya can help with; starter ideas lower the effort of beginning. I also explored recent chats so a shopper could return to an unfinished task.</Detail>
            <h4 className="maya-pair-heading">CURRENT MAYA EXPERIENCE / CONCEPT I WOULD TEST</h4>
            <EvidencePair
              current={{ src: "/images/maya-current-home.png", alt: "Current Myntra shopping home screen with an Ask Maya entry", label: "CURRENT · Myntra shopping home", caption: "Current screen - Ask Maya appears within the shopping and browsing experience." }}
              concept={{ src: "/images/maya-concept-entry.png", alt: "Concept Myntra shopping home with a clear Maya entry card", label: "CONCEPT · Clearer Maya entry", caption: "A dedicated entry explains what shoppers can ask Maya to do." }}
            />
            <EvidencePair
              current={{ src: "/images/maya-current-chat.png", alt: "Current Maya chat with a general prompt and open-ended input", label: "CURRENT · Maya opening chat", caption: "Current screen - The chat opens with a general prompt and an open-ended input." }}
              concept={{ src: "/images/maya-concept-welcome.png", alt: "Concept Maya chat with a contextual wedding welcome and starter ideas", label: "CONCEPT · Contextual welcome", caption: "A wedding context and starter ideas make the first step more concrete." }}
            />
            <div className="maya-recent-concept">
              <figure className="maya-evidence-card">
                <h4>ADDITIONAL CONCEPT</h4>
                <img src="/images/maya-concept-recent-chats.png" alt="Concept Maya Recent chats screen with a saved Jaipur wedding outfit conversation" />
              </figure>
              <div><h4>Recent chats</h4><p>I added a return point for an unfinished shopping task. This is a continuity concept from the same discovery theme, not a direct replacement for a current screen.</p></div>
            </div>
            <Detail label="Expected benefit">More shoppers may find Maya without help and know how to begin. The conversational tone and warm welcome can make the experience more human centric. Recent chats may make it easier to resume a task.</Detail>
            <Detail label="How I would check it">In moderated usability sessions, measure unaided discovery, time to first interaction, starter-prompt use, and success returning to a recent chat. Ask shoppers what they expect Maya to help with before they tap.</Detail>
          </Finding>

          <Finding number="02" category="RELEVANCE AND DECISION SUPPORT" title="Maya felt too much like search" summary="Participants described the experience as generic or mechanical and did not always see what made Maya different from search.">
            <Detail label="WHAT I OBSERVED">All of the participants explicitly compared Maya with search. Four of five described its responses or tone as generic or mechanical. The product cards showed items, which users has to browse through, how they normally do while searching, and the broad descriptions left shoppers to interpret how each matched their occasion and preferences, the response did not connect much with the users. They wanted help deciding what suited the occasion and why.</Detail>
            <Detail label="WHAT PARTICIPANTS SAID"><blockquote>“for me it seems just like when i use the search, i have to scroll alot, use filters and stuff.”</blockquote><blockquote>“i don't find it very different from the search”, “ i would like it to help me decide, and narrow down what i actually want”</blockquote><blockquote>“the responses feels very generic, like i am talking to customer care bot”</blockquote><blockquote>“i feel like the that i am talking to a bot, it sounds very i guess.. mechanical”</blockquote></Detail>
            <Detail label="WHY IT MATTERS">If recommendations look and sound like a catalogue, shoppers still do the work of searching and deciding for hours. Maya needs to make the connection between a request and each suggested item visible, reduce the effort of scrolling endlessly and help them narrow down.</Detail>
            <Detail label="WHAT I WOULD TRY — AND WHY"><p>I would shift the response from a product dump to a small set of curated outfit options with a “Top pick,” concise reasons, and contextual styling tips.</p><p>I would add “See similar styles,” size and detail links, and direct add-to-bag actions so shoppers can go deeper only when a choice interests them.</p><p>I kept refinement suggestion chips and free text together. Shoppers can steer the results without having to guess the perfect prompt.</p></Detail>
            <h4 className="maya-pair-heading">CURRENT MAYA EXPERIENCE / CONCEPT I WOULD TEST</h4>
            <EvidencePair
              current={{ src: "/images/maya-current-product-card.png", alt: "Current Maya product card recommending a georgette floral print saree", label: "CURRENT · Maya product card", caption: "Product imagery and broad copy do not clearly explain the match; “Ask More” is hard to interpret." }}
              concept={{ src: "/images/maya-concept-shortlist.png", alt: "Concept Maya explained shortlist with three wedding outfit options and fit rationale", label: "CONCEPT · Explained shortlist", caption: "A top pick, fit rationale, direct actions, and refinement options support comparison." }}
            />
            <Detail label="Expected benefit">Shoppers may shortlist what they want to buy with less interpretation and feel more confident about why an item fits their request.</Detail>
            <Detail label="How I would check it">Measure task success, time to shortlist, product pages opened, refinement turns.</Detail>
          </Finding>

          <Finding number="03" category="CONTROL AND NEXT STEPS" title="“Ask More” did not make the next step clear" summary="Some participants saw pairing suggestions but were unsure what they were for. Styling help needed to connect to the chosen product and remain optional.">
            <Detail label="WHAT I OBSERVED">Two participants found the “Ask More” pairing content unclear. They could see additional products but were unsure what the feature was showing or how it related to the item they were considering.</Detail>
            <Detail label="WHAT PARTICIPANTS SAID"><blockquote>“these ask more, shows pairing stuffs but i am not really sure for what exactly it is showing”</blockquote><blockquote>“there is the “ask more” option, it actually showing suggestions, but i am not sure for what product, is it like general or for some outfit”</blockquote></Detail>
            <Detail label="WHY IT MATTERS">Unclear pairings can feel like extra browsing instead of useful styling help. If the suggestions are not tied to the chosen item, shoppers may not know whether they are relevant or feel able to move on.</Detail>
            <Detail label="WHAT I WOULD TRY — AND WHY">I made the next step specific to the selected product: after adding an Anarkali, Maya ai offers jewellery, footwear, a dupatta, or a full-look plan, so that users can keep shopping, and I added a clear “Skip for now” action. Styling suggestions remain optional and do not interrupt the primary task. I also suggest to add some stylist tip to make it more human centered.</Detail>
            <h4 className="maya-pair-heading">CURRENT MAYA EXPERIENCE / CONCEPT I WOULD TEST</h4>
            <EvidencePair
              current={{ src: "/images/maya-current-ask-more.png", alt: "Current Maya Ask More saree product card with unclear styling pairings", label: "CURRENT · “Ask More” product card", caption: "Pairings appear, but participants were unsure why they were shown." }}
              concept={{ src: "/images/maya-concept-finish-look.png", alt: "Concept Maya finish the look screen with optional accessories for a selected Anarkali", label: "CONCEPT · Finish the look", caption: "The selected Anarkali anchors clear styling choices, with an optional way to skip." }}
            />
            <Detail label="Expected benefit">Complementary suggestions may feel more relevant while shoppers stay in control of the main task.</Detail>
            <Detail label="How I would check it">Measure whether shoppers can explain why a pairing is shown, pairing relevance, use of “Skip for now,” and post-task confidence. Monitor dismissals, returns, and task abandonment as guardrails; do not treat attach rate alone as success.</Detail>
          </Finding>
        </section>

        <section className="maya-section maya-validation">
          <span className="maya-label">HOW I WOULD CHECK WHETHER THE CONCEPTS HELP</span>
          <h2>I would test the concepts with a broader mix of Myntra shoppers using the same wedding-outfit task, compare with the current experience, and set success thresholds after establishing a baseline.</h2>
          <ul className="maya-bullets">
            <li><strong>Discoverability</strong><p>Percentage who find Maya without help and time to first interaction.</p></li>
            <li><strong>Task success and efficiency</strong><p>Percentage who find an in-budget, occasion-appropriate item; time to shortlist; product pages opened.</p></li>
            <li><strong>Business guardrails</strong><p>Add-to-bag and complementary-item attach rates alongside returns and recommendation dismissals.</p></li>
          </ul>
        </section>

        <section className="maya-section maya-learning">
          <span className="maya-label">WHAT I LEARNED, AND WHAT I WOULD DO BETTER</span>
          <h2>An AI assistant earns its place by helping someone make a decision, not only by translating a prompt into a catalogue.</h2>
          <ul className="maya-bullets">
            <li><strong>What I learned</strong><p>Personalization needs to be visible in the recommendation and its explanation. Optional questions and refinement choices help people steer the experience.</p></li>
            <li><strong>What I would improve</strong><p>Recruit beyond my personal network, include a wider range of shopping needs and accessibility perspectives, and capture task-level measures consistently.</p></li>
            <li><strong>What I would do next</strong><p>Test the concepts in a follow-up round before making impact claims, then refine the design using observed task success and participants’ explanations.</p></li>
          </ul>
        </section>
      </article>
      <div className="case-next"><span className="eyebrow">Keep exploring</span><a href="/#work">See the other projects ↗</a></div>
      <SiteFooter />
    </main>
  );
}
