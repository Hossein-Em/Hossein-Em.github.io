import type { Metadata } from "next";
import { CaseFigure } from "../components/ui";

export const metadata: Metadata = { title: "Tiararah | Hossein Emami", alternates: { canonical: "/case/" } };

export default function TiararahPage() {
  return (
    <div className="page" id="page-case">
      <header className="hero">
        <div className="wrap">
          <span className="label" data-reveal="">Case Study</span>
          <h1 data-reveal="">Tiararah</h1>
          <p className="lede" data-reveal="">Rebuilding a children's product around daily routines and recurring engagement.</p>
          <p className="sub" data-reveal="">Children's EdTech</p>
          <div className="metabar" data-reveal="">
            <div className="m-left"><span>Jul 2025</span><span className="sep">–</span><span>Present</span></div>
            <div className="m-right">
              <span>Figma</span>
              <span className="sep">/</span>
              <span>FigJam</span>
              <span className="sep">/</span>
              <span>Photoshop</span>
              <span className="sep">/</span>
              <span>Gemini</span>
            </div>
          </div>
        </div>
      </header>

      <section className="about-sec divide">
        <div className="wrap grid2">
          <div className="col-l">
            <span className="label" data-reveal="">About the Project</span>
          </div>
          <div className="col-r about-text">
            <p data-reveal="">Tiararah is an early-stage EdTech product designed for children, teenagers, and the families around them. The experience begins with a public website introducing the platform and the team, then moves into a personalized, subscription-based dashboard.</p>
            <p data-reveal="">The dashboard brings the platform's core concepts together in one place: a recurring engagement program, nightly bedtime stories, monthly book and game picks, curated recreational experiences, and tools for personal reflection — with presentation adapted to each age group.</p>
            <p data-reveal="">The product is pre-launch — selected parts of the work are shown here in limited form. Additional workflows, system architecture, and internal explorations are not publicly included.</p>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">My Role</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Product Designer</div></div>
            <p className="desc">Owned the product's design end to end — strategy, information architecture, interaction design, UI, and prototyping — as the startup's sole designer, working across web and mobile in close collaboration with the founder and the engineering team.</p>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Process</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Reframing the problem</div></div>
            <p className="desc">When I joined, a complete design for the product already existed — but the team no longer felt aligned with its direction and didn't want to build on it.</p>
            <p className="desc">My mandate became defining a clearer foundation for the experience — from structure and interaction patterns to the overall visual direction — and bringing the team along with every decision, moving fast within the ambiguity of an early-stage product.</p>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Key Decisions</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Content where users already are</div></div>
            <p className="desc-j">Features planned as standalone pages risked being visited once and forgotten. Gratitude and goal-setting became part of the journal; the recurring engagement program was surfaced directly on the dashboard, its audio sessions one tap away.</p>
            <div className="bq-wrap" data-reveal=""><span className="bq-k">Action Plan</span><blockquote>Consolidated standalone pages into the dashboard &amp; journal.</blockquote></div>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Designing for recurring engagement</div></div>
            <p className="desc-j">Lightweight patterns reinforce continuity — daily streaks, reminders, and calendar-based daily tasks. Bedtime stories unlock in a fixed evening window, so a live countdown on the story card turns the constraint into nightly rhythm.</p>
            <div className="bq-wrap" data-reveal=""><span className="bq-k">Action Plan</span><blockquote>Introduced streaks, reminders, daily tasks &amp; the story countdown.</blockquote></div>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Reflection as part of the experience</div></div>
            <p className="desc-j">The journal was designed as a low-friction space for capturing thoughts and moments across formats — text, voice, and imagery — personal and expressive rather than a productivity feature.</p>
            <div className="bq-wrap" data-reveal=""><span className="bq-k">Action Plan</span><blockquote>Designed the journal around expression, not tasks.</blockquote></div>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">One product, two moods</div></div>
            <p className="desc-j">Serving ages 3–16 takes more than responsive layouts. Two complete visual themes run across web and mobile — one calmer and more atmospheric, the other brighter and more playful — without fragmenting the system.</p>
            <div className="bq-wrap" data-reveal=""><span className="bq-k">Action Plan</span><blockquote>Designed &amp; systematized both themes end to end.</blockquote></div>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Design Execution</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Landing page</div></div>
            <p className="desc-j">The public entry to the platform — setting tone and character before sign-up.</p>
            <CaseFigure><img src="/images/image-001.jpg" alt="Landing page design" width={1500} height={843} /></CaseFigure>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Dashboard — first theme</div></div>
            <p className="desc-j">The calmer, more atmospheric direction. Ongoing activities, stories, and monthly picks live together on one surface.</p>
            <CaseFigure><img src="/images/image-002.jpg" alt="Web dashboard — first theme" width={1500} height={1017} /></CaseFigure>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Dashboard — second theme</div></div>
            <p className="desc-j">The brighter, more playful direction of the same system.</p>
            <CaseFigure><img src="/images/image-003.jpg" alt="Web dashboard — second theme" width={1500} height={1017} /></CaseFigure>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">The journal</div></div>
            <p className="desc-j">Daily reflection in text, voice, and imagery — adapting to different ages and communication styles.</p>
            <CaseFigure><img src="/images/image-004.jpg" alt="Personal journal" width={1500} height={980} /></CaseFigure>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Reading</div></div>
            <p className="desc-j">The monthly book, read inside the platform.</p>
            <CaseFigure><img src="/images/image-005.jpg" alt="Reading experience" width={1500} height={1017} /></CaseFigure>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Night stories</div></div>
            <p className="desc-j">Available in a fixed evening window — counted down on the dashboard as part of the nightly rhythm.</p>
            <CaseFigure><img src="/images/image-006.jpg" alt="Night stories" width={1500} height={1025} /></CaseFigure>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Beyond these screens</div></div>
            <p className="desc-j">The screens above are a selected view. Across web and mobile, the full product also included the landing page, log-in and sign-up, subscription plans, the dashboard, book and game introductions, night stories, the journal, profile, and a support / ticketing flow — along with notifications and in-app pop-ups such as the success box and goal-setting prompts.</p>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Outcome</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Outcome</div></div>
            <p className="desc-j">The platform is preparing to launch, so outcome metrics aren't available yet. What the redesign delivered:</p>
            <ul>
              <li data-reveal="">A direction the <b>whole team stands behind</b> — full stakeholder alignment on the new design, in contrast to the version it replaced.</li>
              <li data-reveal="">Core content restructured into <b>daily surfaces</b>, built to be encountered rather than searched for.</li>
              <li data-reveal="">A <b>brand character</b> woven through the screens, adopted into the live product.</li>
            </ul>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Brand character</div></div>
            <CaseFigure><img src="/images/image-007.png" alt="Tiararah brand character" style={{"maxWidth": "190px", "margin": "auto"}} width={440} height={440} /></CaseFigure>
          </div>
        </div>
      </section>
    </div>
  );
}
