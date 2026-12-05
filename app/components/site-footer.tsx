import { Arrow } from "./ui";
import { CopyButton } from "./copy-button";

export default function SiteFooter() {
  return (
    <footer className="divide">
      <div className="wrap">
        <div className="foot-top">
          <div className="big">Let's build something.<span>Open to full-time &amp; freelance work.</span></div>
          <CopyButton className="pill copy" value="Hosseinem77@gmail.com">Hosseinem77@gmail.com</CopyButton>
        </div>
        <div className="foot-row">
          <a className="pill" href="https://linkedin.com/in/hosseinem" target="_blank" rel="noopener">LinkedIn <Arrow /></a>

          <CopyButton className="pill copy" value="+98 936 463 7537">Copy Number</CopyButton>
        </div>
        <div className="foot-copy"><span className="c">© 2026 Hossein Emami</span></div>
      </div>
    </footer>
  );
}
