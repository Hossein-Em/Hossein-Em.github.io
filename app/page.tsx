import Link from "next/link";
import { Arrow } from "./components/ui";
import { CopyButton } from "./components/copy-button";

export default function WorkPage() {
  return (
    <div className="page" id="page-work">
      <header className="hero">
        <div className="wrap">
          <span className="label" style={{"color": "var(--faint)"}} data-reveal="">Product Designer</span>
          <h1 data-reveal="">Hossein Emami</h1>
          <p className="lede" data-reveal="">Connect user needs and business goals to design decisions that deliver real value.</p>
          <p className="sub" data-reveal="">Open to full-time, freelance, and remote.</p>
          <div className="metabar" data-reveal="">
            <div className="m-left"><span>Tehran, Iran</span><span className="sep">/</span><span>English, Persian</span></div>
            <div className="m-right">
              <a href="https://linkedin.com/in/hosseinem" target="_blank" rel="noopener">LinkedIn</a>
              <span className="sep">/</span>
              <CopyButton className="metacopy" value="Hosseinem77@gmail.com">Email Address</CopyButton>
              <span className="sep">/</span>
              <CopyButton className="metacopy" value="+98 936 463 7537">Phone Number</CopyButton>
            </div>
          </div>
        </div>
      </header>

      <section className="about-sec divide">
        <div className="wrap grid2">
          <div className="col-l">
            <span className="label" data-reveal="">About</span>
          </div>
          <div className="col-r about-text">
            <p data-reveal="">I'm a <b>product designer</b> with a background in computer software engineering. I work across the whole process — research and synthesis through to validated, shipped decisions — and make sure they hold up rather than just get assumed.</p>
            <p data-reveal="">I've worked across EdTech and mental-health products, comfortable owning the full design process from discovery and strategy through to shipped product, and working closely with engineers, PMs, and founders to keep decisions solid in production.</p>
            <p data-reveal="">I'm available for full-time and freelance work, and open to fully remote roles.</p>
            <Link className="morelink" href="/about" data-reveal="">More About Me <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Work History</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Ravan-Darman <span className="slash">/</span> <span className="role">Product Designer</span></div><div className="date">Dec 2025 <span className="dash">–</span> Feb 2026</div></div>
            <div className="meta">Collaborative project<span className="dotsep"></span>Mental Health Platform</div>
            <p className="desc">Worked across the strategy and design of group-based mental health experiences within a real-world therapy platform. A collaborative project moving from research and discovery through ideation, design execution, and validation — shaping two group-based concepts, Events and Community, validated through usability testing.</p>
            <Link className="morelink" href="/ravan">View Case Study <Arrow /></Link>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Tiararah <span className="slash">/</span> <span className="role">Product Designer</span></div><div className="date">Jul 2025 <span className="dash">–</span> Present</div></div>
            <div className="meta">Children's EdTech Startup</div>
            <p className="desc">Sole designer on an early-stage children's education platform (ages 3–16), owning the end-to-end design process from research to handoff. I consolidated low-impact pages into high-visibility surfaces and introduced habit-building patterns for recurring use. The product is preparing to launch.</p>
            <Link className="morelink" href="/case">View Case Study <Arrow /></Link>
          </div>

          <p className="subgroup" data-reveal="">Freelance</p>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Music Platform <span className="slash">/</span> <span className="role">Sole Designer</span></div></div>
            <div className="meta">EdTech &amp; E-commerce</div>
            <p className="desc">Sole designer for a music education and instrument-sales platform, owning the end-to-end design.</p>
            <a className="morelink" href="https://nadermodir.com" target="_blank" rel="noopener">View Live <Arrow /></a>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Additional Projects</div></div>
            <div className="meta">Web &amp; Branding</div>
            <p className="desc">Delivered web and branding projects for small businesses, including landing page customization, interface improvements, and visual identity work (banners, logos, icons).</p>
          </div>

          <p className="subgroup" data-reveal="">Earlier Experience</p>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Ministry of Science <span className="slash">/</span> <span className="role">IT Operations Specialist</span></div><div className="date">Jul 2023 <span className="dash">–</span> Jul 2025</div></div>
            <div className="meta">Research and Technology</div>
            <p className="desc">Worked closely with users and the technical team on a large-scale academic recruitment platform, developing a hands-on understanding of real user problems and system constraints. Deployed and configured Zabbix monitoring on Linux servers, setting up infrastructure tracking and alerting.</p>
          </div>
        </div>
      </section>

        <section className="wh divide">
        <div className="wrap">
          <span className="label" data-reveal="">Skill</span>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Research &amp; Strategy</div></div>
            <p className="desc">UX Research, User Interviews, Usability Testing, Statistical Analysis, Research Synthesis, Benchmarking, Product Strategy, Prioritization</p>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Design &amp; Craft</div></div>
            <p className="desc">Interaction Design, Information Architecture, User Flows, Wireframing, Prototyping, Visual / UI Design, Design Systems</p>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Technical</div></div>
            <p className="desc">Software-engineering foundation, Technical Feasibility, Developer Handoff, Basic Frontend Understanding</p>
          </div>

          <div className="job" data-reveal="">
            <div className="job-head"><div className="co">Tools</div></div>
            <p className="desc">Figma, FigJam, Framer, Maze, SPSS, Adobe Suite, AI Prompting (LLMs)</p>
          </div>
        </div>
      </section>
    </div>
  );
}
