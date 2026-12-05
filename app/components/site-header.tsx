import Link from "next/link";
import { ResumeLink } from "./resume-link";
import { ThemeButton } from "./theme-button";

export default function SiteHeader() {
  return (
    <div className="site-head">
      <div className="topbar">
        <div className="wrap">
          <div className="brand"><Link className="nm" href="/">Hossein Emami<span className="caret">_</span></Link></div>
          <div className="head-center">Open to full-time &amp; freelance work <span className="sep">/</span> <span className="email">Hosseinem77@gmail.com</span></div>
          <div className="right">
            <ResumeLink />
            <ThemeButton />
          </div>
        </div>
      </div>
    </div>
  );
}
