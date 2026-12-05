import type { Metadata } from "next";


export const metadata: Metadata = { title: "About | Hossein Emami", alternates: { canonical: "/about/" } };

export default function AboutPage() {
  return (
    <div className="page" id="page-about">
      <header className="pagehead">
        <div className="wrap">
          <span className="label" data-reveal="">About</span>
          <h1 data-reveal="">Hossein Emami</h1>
        </div>
      </header>
      <section className="divide"><div className="wrap">
        <div className="abt-grid">
          <div className="abt-bio">
            <p data-reveal="">I'm a <b>product designer</b> with a background in computer software engineering. I work across the whole design process — from research and synthesis through to validated, shipped decisions.</p>
            <p data-reveal="">My engineering background gives me a systematic read on product systems and technical constraints. I'm strongest where <b>behavioral analysis meets product direction</b> — connecting user needs and business goals to decisions that hold up in production.</p>
            <p data-reveal="">Recently I've worked across EdTech and mental-health products. I'm open to new product design roles — working with local teams and open to remote.</p>
          </div>
        </div>
      </div></section>
      <section className="block divide"><div className="wrap">
        <span className="label" data-reveal="">Education &amp; Certification</span>
        <ul>
          <li data-reveal=""><b>Product Design Bootcamp</b> — Rahnema College · 2026 — 80h in-person classes + 180h of study and project work.</li>
          <li data-reveal=""><b>B.Sc. Computer Software Engineering</b> — Behbahan Khatam Alanbia University of Technology · 2017 – 2023.</li>
        </ul>
      </div></section>
    </div>
  );
}
