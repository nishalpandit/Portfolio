import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { portfolio2026 as data } from "../data/portfolio2026";
import { dateLabel } from "./Projects2026";
const groups = {
  "Backend & APIs": ["Python", "Django", "Django REST Framework"],
  "Databases & Infra": ["PostgreSQL", "SQLite", "Render"],
  "Frontend & Automation": ["JavaScript", "Quill", "Bootstrap", "Pillow"],
};
export default function SkillsAndExperience({ repos }) {
  const ref = useRef(null),
    { scrollYProgress } = useScroll({
      target: ref,
      offset: ["start 85%", "end 65%"],
    });
  return (
    <section id="experience">
      <small className="kicker">ENGINEERING / 2026</small>
      <h2>
        Stack & experience<span>.</span>
      </h2>
      <div className="columns">
        <div
          className="panel stack-panel"
          onPointerMove={(event) => {
            const panel = event.currentTarget;
            const bounds = panel.getBoundingClientRect();
            panel.style.setProperty(
              "--pointer-x",
              event.clientX - bounds.left + "px",
            );
            panel.style.setProperty(
              "--pointer-y",
              event.clientY - bounds.top + "px",
            );
          }}
        >
          <h3>Technology stack</h3>
          {Object.entries(groups).map(([name, tools]) => (
            <details key={name} open>
              <summary>{name}</summary>
              <div className="tags">
                {tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </details>
          ))}
        </div>
        <div className="panel" ref={ref}>
          <h3>Engineering timeline</h3>
          <div className="timeline">
            <motion.i style={{ scaleY: scrollYProgress }} />
            {data.projects
              .map((p) => ({ p, r: repos.find((r) => r.name === p.repo) }))
              .filter((x) => x.r)
              .sort((a, b) => b.r.created_at.localeCompare(a.r.created_at))
              .map(({ p, r }) => (
                <details key={p.repo}>
                  <summary>
                    <small>{dateLabel(r.created_at)}</small>
                    {p.name}
                  </summary>
                  <p>
                    {p.outcome} <a href={r.html_url}>Repository ↗</a>
                  </p>
                </details>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
