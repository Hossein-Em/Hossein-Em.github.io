import type { Metadata } from "next";
import { Arrow } from "../components/ui";

export const metadata: Metadata = { title: "Ravan-Darman | Hossein Emami", alternates: { canonical: "/ravan/" } };

export default function RavanDarmanPage() {
  return (
    <div className="page" id="page-ravan">

      <header className="hero">
        <div className="wrap">
          <span className="label" data-reveal="">Case Study</span>
          <h1 data-reveal="">Ravan-Darman</h1>
          <p className="lede" data-reveal="">Designing group-based mental health experiences — Events and Community — within a real-world therapy platform.</p>
          <p className="sub" data-reveal="">Mental Health Platform</p>
          <div className="metabar" data-reveal="">
            <div className="m-left"><span>Dec 2025</span><span className="sep">–</span><span>Feb 2026</span></div>
            <div className="m-right">
              <span>Figma</span>
              <span className="sep">/</span>
              <span>FigJam</span>
              <span className="sep">/</span>
              <span>Maze</span>
              <span className="sep">/</span>
              <span>SPSS</span>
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
            <p data-reveal="">This project explored opportunities to expand Ravan-Darman's service ecosystem beyond one-to-one therapy sessions. Working across <b>research, strategy, UX, and UI design</b>, the goal was to evaluate, design, and validate group-based experiences that could create value for users, specialists, and the business.</p>

            <a className="cta-card mini-cta about-cta" href="https://www.behance.net/gallery/252454335/Mental-Health-Platform-Product-Design" target="_blank" rel="noopener" data-reveal="">
              <div>
                <div className="mini-cta-title">View on Behance</div>
                <p className="mini-cta-desc">Read the complete case study write-up.</p>
              </div>
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">My Role</span>
          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Product Designer</div></div>
            <p className="desc">Worked across research, synthesis, ideation, UX, UI, prototyping, and validation, with primary ownership of <b>statistical analysis</b>, insight synthesis, and usability testing.</p>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Process</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Research &amp; Discovery</div></div>
            <div className="stage-tags"><span className="b-tag">• Stage 1</span><span className="b-tag">• 4 Weeks</span></div>
            <p className="desc">Combining qualitative and quantitative research methods to uncover user needs, validate assumptions, and identify opportunities for product improvement.</p>
            <p className="tools-line"><b>Tools:</b> User Interviews, Insight Generation, Thematic Analysis, Statistical Analysis</p>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Ideation &amp; Strategy</div></div>
            <div className="stage-tags"><span className="b-tag">• Stage 2</span><span className="b-tag">• 2 Weeks</span></div>
            <p className="desc">Transforming research insights into product opportunities, prioritizing ideas, and defining strategic features with the highest user and business value.</p>
            <p className="tools-line"><b>Tools:</b> User Flow, Opportunity Mapping, Feature Strategy, Idea Prioritization</p>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Design Execution</div></div>
            <div className="stage-tags"><span className="b-tag">• Stage 3</span><span className="b-tag">• 4 Weeks</span></div>
            <p className="desc">Converting validated concepts into structured experiences through wireframing, prototyping, and interface design.</p>
            <p className="tools-line"><b>Tools:</b> UI Design, Design System, Wireframing, Prototyping</p>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Validation &amp; Refinement</div></div>
            <div className="stage-tags"><span className="b-tag">• Stage 4</span><span className="b-tag">• 2 Weeks</span></div>
            <p className="desc">Evaluating design effectiveness through usability testing and validating key product decisions using real user feedback.</p>
            <p className="tools-line"><b>Tools:</b> Iteration, Task-Based Testing, Usability Testing, Maze Testing</p>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Problem Framing</span>
          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Stakeholder Interviews</div></div>
            <p className="desc">Stakeholder interviews revealed an opportunity to expand the platform beyond individual therapy sessions. The challenge was to understand how group-based services could create <b>business value</b>, improve <b>retention</b>, and fit naturally within the existing product ecosystem.</p>
              <blockquote data-reveal="">"Group-based services are already a valuable part of mental health care. The challenge is understanding how they fit into our product ecosystem."<span className="bq-label" style={{"fontSize": "12.5px", "color": "var(--faint)", "display": "block", "marginTop": "6px"}}>— Ravan-Darman Stakeholder</span></blockquote>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label with-tag" data-reveal="">Research &amp; Discovery <span className="b-tag">• Stage 1</span></span>
          <p className="desc-j" data-reveal="">To build a reliable understanding of user needs, we combined qualitative interviews with quantitative survey analysis. Through thematic analysis and statistical validation, we identified recurring behavioral patterns, key pain points, and unmet expectations. These insights formed the basis for our strategic decisions and feature prioritization.</p>

          <span className="label" data-reveal="" style={{"marginTop": "64px", "display": "block"}}>Key Insights</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Need for a Multimedia Content Strategy</div></div>
            <p className="desc-j">Users prefer learning through visual and auditory content over reading long texts.</p>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Evidence</span>
              <blockquote>Most popular formats: Podcast (52.8%) and Video (30.3%).</blockquote>
            </div>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Action Plan</span>
              <blockquote>Restructuring the blog's Information Architecture (IA) to a media-centric approach and strategically utilizing short audio and video formats.</blockquote>
            </div>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Friction in Loyal Users&rsquo; Experience</div></div>
            <p className="desc-j">Users with the highest platform engagement — who are the primary customers — suffer the most from technical challenges and financial processes.</p>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Evidence</span>
              <blockquote>High correlation between user engagement and payment challenges. Satisfaction drop has a systemic root, independent of demographics.</blockquote>
            </div>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Action Plan</span>
              <blockquote>Completely redesigning and simplifying the payment flows and providing alternative financial solutions to facilitate the payment process.</blockquote>
            </div>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Trust &amp; Decision-Making Barriers</div></div>
            <p className="desc-j">Clients face ambiguity when selecting a therapist and lack sufficient trust in the platform's information, relying heavily on external recommendations.</p>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Evidence</span>
              <blockquote>Selection source for 73.9% of users: &lsquo;Friends&rsquo; recommendations.&rsquo; High level of ambiguity in understanding therapists&rsquo; specialties (38.6%) and resumes (30.7%).</blockquote>
            </div>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Action Plan</span>
              <blockquote>Simplifying profile copywriting, highlighting key decision-making factors, and designing a verified review system to build trust.</blockquote>
            </div>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Fear of the Unknown in Group Services</div></div>
            <p className="desc-j">Research revealed that uncertainty around privacy and how group services work mattered more than lower costs.</p>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Evidence</span>
              <blockquote>67.8% lack any conception of the session process. Direct correlation between fear for privacy and unfamiliarity with session structure.</blockquote>
            </div>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Action Plan</span>
              <blockquote>Changing the copywriting tone to safer terms, clarifying the session process before registration, and visually emphasizing confidentiality guarantees.</blockquote>
            </div>
          </div>

          <span className="label" data-reveal="" style={{"marginTop": "64px", "display": "block"}}>Persona</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Saara — 29 Years Old</div></div>
              <blockquote data-reveal="">"I want to know who is leading the session, what to expect, and whether it feels relevant to my needs before I join a group."<span className="bq-label" style={{"fontSize": "12.5px", "color": "var(--faint)", "display": "block", "marginTop": "6px"}}>— Saara</span></blockquote>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label with-tag" data-reveal="">Ideation &amp; Strategy <span className="b-tag">• Stage 2</span></span>
          <p className="desc-j section-intro" data-reveal="">Research findings were translated into actionable opportunities through a structured ideation process. By evaluating ideas based on user value, business impact, and implementation effort, we prioritized solutions that addressed both user needs and stakeholder goals. This process ultimately led to the development of two core concepts: Events and Community.</p>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Event</div></div>
            <p className="desc-j">Research findings showed that users often lacked enough information and confidence before participating in group-based services. A dedicated Events experience organizes workshops, therapy groups, and educational sessions in one place — letting users explore activities, pre-register for an initial assessment, and access facilitator introductions and supporting media.</p>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Goal</span>
              <blockquote>Help users discover and confidently join group-based services.</blockquote>
            </div>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Community</div></div>
            <p className="desc-j">Research findings highlighted the need for ongoing engagement beyond individual therapy sessions. A structured community space organizes discussions around mental-health topics, letting users participate in conversations and engage with others in a moderated environment.</p>
            <div className="bq-wrap" data-reveal="">
              <span className="bq-k">Goal</span>
              <blockquote>Increase engagement and long-term retention.</blockquote>
            </div>
          </div>

          <span className="label" data-reveal="" style={{"marginTop": "64px", "display": "block"}}>Information Architecture</span>
          <p className="desc-j" data-reveal="">Following the model influenced by the new features, we restructured the platform's information architecture — isolating Events from individual-session booking so the new features complemented rather than competed with the platform's core offering.</p>
          <img className="ia-shot" src="/images/image-008.png" alt="Information Architecture" width={1924} height={692} />
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label with-tag" data-reveal="">Design Execution <span className="b-tag">• Stage 3</span></span>
          <p className="desc-j" data-reveal="">After defining the product direction, concepts were translated into tangible experiences through sketches, wireframes, interaction design, and high-fidelity interfaces. The focus was on creating a clear, accessible, and cohesive experience while maintaining consistency across the platform. Interactive prototypes were then developed to evaluate usability before validation.</p>

          <span className="label" data-reveal="" style={{"marginTop": "64px", "display": "block"}}>UI Design</span>
          <p className="desc-j" data-reveal="">Our visual strategy focused on creating a calm, clear, and accessible experience for users. A UI Style Guide was developed alongside screen explorations to ensure consistency across the platform. We utilized a <b>soft, pastel-based color palette</b> to reinforce a sense of safety and approachability, while typography was selected for high legibility and reduced cognitive load in a sensitive context.</p>

          <div className="proto-break"><img className="proto-shot" src="/images/image-009.png" alt="Community flow prototype" width={2754} height={1389} /></div>
          <div className="proto-break"><img className="proto-shot" src="/images/image-010.png" alt="Event flow prototype" width={2901} height={2023} /></div>

          <a className="cta-card mini-cta proto-cta" href="https://www.figma.com/proto/8KQkxMCTV0owOILNoDdPxu/%D8%B1%D9%88%D8%A7%D9%86-%D8%AF%D8%B1%D9%85%D8%A7%D9%86?node-id=51-1116&starting-point-node-id=51%3A1116" target="_blank" rel="noopener" data-reveal="">
            <div>
              <div className="mini-cta-title">Figma Prototype</div>
              <p className="mini-cta-desc">Click through the final product — explore the actual Event and Community flows.</p>
            </div>
            <Arrow />
          </a>

          <div className="ds-box" data-reveal="">
            <div className="cta-card">
              <div className="cta-head">
                <div className="ds-grid2x2">
                  <div>
                    <div className="ds-item-k">Typography</div>
                    <div className="ds-item-v">Headline 20/16/14px · Body 14/12/10px</div>
                  </div>
                  <div>
                    <div className="ds-item-k">Spacing</div>
                    <div className="ds-item-v">4 · 8 · 12 · 16 · 24 · 32 · 48 · 64px</div>
                  </div>
                  <div>
                    <div className="ds-item-k">Layout</div>
                    <div className="ds-item-v">375px · 4 columns · 16px gutter · 24px margin</div>
                  </div>
                  <div>
                    <div className="ds-item-k">Colors</div>
                    <div className="ds-swatch-row">
                      <span className="ds-swatch" style={{"background": "#37ACB1"}}></span>
                      <span className="ds-swatch" style={{"background": "#6853F2"}}></span>
                      <span className="ds-swatch" style={{"background": "#18181B"}}></span>
                      <span className="ds-swatch" style={{"background": "#FEFDFF"}}></span>
                      <span className="ds-swatch-more">+55</span>
                    </div>
                    <div className="ds-color-doc">Teal #37ACB1 · Purple #6853F2 · Neutral #18181B · Neutral #FEFDFF · part of a larger system</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="note-box" data-reveal="">
            <div className="cta-card">
              <div className="cta-head">
                <div className="note-k">Note:</div>
                <p>Beside categorizing events, we included search filters such as <b>city</b> and <b>price</b> for users to find what they're looking for faster.</p>
                <p>We used distinct color-coding across event types and community topics, helping users quickly recognize and navigate different categories as they browse.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label with-tag" data-reveal="">Validation &amp; Refinement <span className="b-tag">• Stage 4</span></span>
          <p className="desc-j section-intro" data-reveal="">To assess the effectiveness of the proposed solutions, we conducted scenario-based usability testing using interactive prototypes. The results provided valuable insights into navigation, task completion, and overall user understanding. Findings indicated that the new features aligned with user expectations and effectively supported the intended experience.</p>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Event — Booking a Prescreening Interview</div></div>
            <p className="desc-j">Participants completed the booking flow with minimal navigational issues. Many recorded interactions reflected engagement with supporting content — such as the specialist introduction and session details — rather than friction in the booking process.</p>
            <div className="val-stats">
              <div className="val-stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4a3 3 0 0 0 3 5M17 6h3a3 3 0 0 1-3 5"/></svg><div><div className="vs-num">95.8%</div><div className="vs-lbl">Completion</div></div></div>
              <div className="val-stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 17l6-6 4 4 8-8M21 7v6h-6"/></svg><div><div className="vs-num">4.2%</div><div className="vs-lbl">Drop-off</div></div></div>
              <div className="val-stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg><div><div className="vs-num">85.12s</div><div className="vs-lbl">Median Duration</div></div></div>
            </div>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Community — Interacting Within a Specific Thread</div></div>
            <p className="desc-j">Participants completed the task quickly and consistently. While some reached the target through alternative navigation paths, these variations did not appear to create noticeable friction — the community hierarchy and labeling were clear enough to locate discussions and interact efficiently.</p>
            <div className="val-stats">
              <div className="val-stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4a3 3 0 0 0 3 5M17 6h3a3 3 0 0 1-3 5"/></svg><div><div className="vs-num">100%</div><div className="vs-lbl">Completion</div></div></div>
              <div className="val-stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 17l6-6 4 4 8-8M21 7v6h-6"/></svg><div><div className="vs-num">0.0%</div><div className="vs-lbl">Drop-off</div></div></div>
              <div className="val-stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg><div><div className="vs-num">27.32s</div><div className="vs-lbl">Median Duration</div></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Final Comments</span>
          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Research Before Assumptions</div></div>
            <p className="desc-j">User interviews, thematic analysis, and statistical validation revealed patterns that were not immediately visible — transforming raw observations into actionable insights that informed every major product decision.</p>
          </div>
          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Designing With Evidence</div></div>
            <p className="desc-j">From ideation to usability testing, each stage was grounded in research and user feedback. Validating concepts before implementation increased confidence in the final solution and reduced the risk of designing on assumptions alone.</p>
          </div>
        </div>
      </section>

      <section className="cs-sec">
        <div className="wrap">
          <div className="cta-card" data-reveal="">
            <div className="cta-head">
              <div className="cta-title">Explore the full case study</div>
              <p className="cta-sub">Research, ideation &amp; strategy, information architecture, UI design, and validation.</p>
            </div>
            <div className="cta-links">
              <a className="cta-link" href="https://www.figma.com/proto/8KQkxMCTV0owOILNoDdPxu/%D8%B1%D9%88%D8%A7%D9%86-%D8%AF%D8%B1%D9%85%D8%A7%D9%86?node-id=51-1116&starting-point-node-id=51%3A1116" target="_blank" rel="noopener">
                <span><span className="cl-t">Figma Prototype</span><span className="cl-d">Click through the case study, screen by screen</span></span>
                <Arrow />
              </a>
              <a className="cta-link" href="https://www.behance.net/gallery/252454335/Mental-Health-Platform-Product-Design" target="_blank" rel="noopener">
                <span><span className="cl-t">Behance</span><span className="cl-d">Read the full write-up on Behance</span></span>
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
