import { portfolio2026 as data } from "../data/portfolio2026";
import { CopyEmail, resume } from "./controls";
export default function ContactFooter() {
  return (
    <footer id="contact">
      <div className="contact panel">
        <div>
          <small className="kicker">CONTACT</small>
          <h2>
            Get in touch<span>.</span>
          </h2>
          <a href={data.profile.socials[2].href}>
            {data.profile.socials[2].href.slice(7)}
          </a>
        </div>
        <CopyEmail />
      </div>
      <div className="foot">
        <span>© 2026 {data.profile.name}</span>
        <div>
          {data.profile.socials.slice(0, 2).map((s) => (
            <a key={s.label} href={s.href}>
              {s.label} ↗
            </a>
          ))}
          <a href={resume} download>
            Résumé ↓
          </a>
        </div>
      </div>
    </footer>
  );
}
