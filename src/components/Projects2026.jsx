import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio2026 as data } from "../data/portfolio2026";
export const dateLabel = (date) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
function Preview({ project }) {
  if (project.image)
    return (
      <div className="art">
        <img
          loading="lazy"
          alt={project.name + " repository artwork"}
          src={import.meta.env.BASE_URL + project.image}
        />
      </div>
    );
  return (
    <div className="draft-preview" aria-label="Draftly editor architecture">
      <div className="draft-window">
        <div className="window-head">
          <i />
          <i />
          <i />
          <span>Draftly</span>
        </div>
        <div className="editor">
          <small>DOCUMENT WORKSPACE</small>
          <strong>
            Draftly<span>.</span>
          </strong>
          <div className="editor-line" />
          <div className="editor-line short" />
          <div className="toolbar">
            B &nbsp; <em>I</em> &nbsp; <u>U</u>
          </div>
        </div>
      </div>
      <div className="layers">{project.layers.join(" → ")}</div>
    </div>
  );
}
function Study({ p, r, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <motion.dialog
      ref={ref}
      aria-labelledby="study-title"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <article>
        <button
          className="close"
          aria-label="Close case study"
          onClick={onClose}
        >
          ×
        </button>
        <small>CASE STUDY · {dateLabel(r.created_at)}</small>
        <h2 id="study-title">{p.name}</h2>
        {[
          ["Problem", p.problem],
          ["Architecture", p.architecture],
          ["Key engineering decisions", p.decision],
        ].map(([title, body]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
        <div className="actions">
          <a href={r.html_url}>GitHub repository ↗</a>
          {(p.live || r.homepage) && (
            <a href={p.live || r.homepage}>Live demo ↗</a>
          )}
        </div>
      </article>
    </motion.dialog>
  );
}
export default function Projects2026({ repos }) {
  const [selected, setSelected] = useState(null);
  const featured = data.projects
    .map((p) => ({ p, r: repos.find((r) => r.name === p.repo) }))
    .filter((x) => x.r?.created_at.startsWith("2026"));
  return (
    <section id="work">
      <small className="kicker">PORTFOLIO / 2026</small>
      <div className="section-head">
        <h2>
          Selected work<span>.</span>
        </h2>
        <a href="https://github.com/nishalpandit?tab=repositories">
          All repositories ↗
        </a>
      </div>
      <div className="project-grid">
        {featured.map(({ p, r }) => (
          <button
            className="project"
            key={p.repo}
            onClick={() => setSelected({ p, r })}
          >
            <Preview project={p} />
            <div className="project-copy">
              <small>
                {r.archived ? "ARCHIVED" : "PUBLIC"} · PUBLISHED{" "}
                {dateLabel(r.created_at)}
              </small>
              <h3>
                {p.name}
                <span>↗</span>
              </h3>
              <p>{p.outcome}</p>
              <div className="tags">
                {p.stack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {selected && <Study {...selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
