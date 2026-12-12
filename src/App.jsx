import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import Lenis from 'lenis';
import { portfolio2026 } from './data/portfolio2026.js';
import { loadGithubActivity } from './lib/github.js';

const WorldStage = lazy(() => import('./components/WorldStage.jsx'));
const { profile, projects, github } = portfolio2026;
const anchorLinks = [
  { label: 'Work', href: '#projects', index: '01' },
  { label: 'Signals', href: '#signals', index: '02' },
  { label: 'Connect', href: '#connect', index: '03' },
];

const skillNodes = ['Python', 'Django', 'DRF', 'PostgreSQL', 'AI imaging', 'Geolocation', 'Automation', 'Operations', 'Commerce'];
const skillMatch = {
  Python: 'Python',
  Django: 'Django',
  DRF: 'DRF',
  PostgreSQL: 'PostgreSQL',
  'AI imaging': 'AI imaging',
  Geolocation: 'Geolocation',
  Automation: 'Automation',
  Operations: 'Operations',
  Commerce: 'Commerce',
};

function MagneticLink({ href, children, className = '', ...props }) {
  const x = useSpring(0, { stiffness: 190, damping: 14 });
  const y = useSpring(0, { stiffness: 190, damping: 14 });

  function move(event) {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.18);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.18);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      className={className}
      href={href}
      onPointerLeave={reset}
      onPointerMove={move}
      style={{ x, y }}
      {...props}
    >
      {children}
    </motion.a>
  );
}

function CursorLight({ reducedMotion }) {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const springX = useSpring(x, { stiffness: 48, damping: 18, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 48, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return undefined;
    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [reducedMotion, x, y]);

  if (reducedMotion) return null;
  return <motion.div aria-hidden="true" className="cursor-light" style={{ left: springX, top: springY }} />;
}

function Dock({ active, setActive }) {
  return (
    <nav aria-label="Portfolio sections" className="dock">
      <a aria-label={`${profile.name}, home`} className="dock-brand" href="#home">
        <span className="brand-glyph">N<span>/</span>26</span>
        <span className="brand-name">{profile.name}</span>
      </a>
      <div className="dock-links">
        {anchorLinks.map((link) => (
          <a
            aria-current={active === link.href.slice(1) ? 'location' : undefined}
            className={active === link.href.slice(1) ? 'is-active' : ''}
            href={link.href}
            key={link.href}
            onClick={() => setActive(link.href.slice(1))}
          >
            <span className="dock-index">{link.index}</span>
            <span>{link.label}</span>
          </a>
        ))}
      </div>
      <a className="availability" href="#connect">
        <span className="pulse-dot" />
        <span>2026 / AVAILABLE</span>
      </a>
    </nav>
  );
}

function SectionMark({ number, eyebrow }) {
  return (
    <div className="section-mark">
      <span>{number}</span>
      <span className="section-mark-rule" />
      <span>{eyebrow}</span>
    </div>
  );
}

function StaticWorld() {
  return (
    <div aria-hidden="true" className="world-fallback">
      <div className="fallback-orb" />
      <div className="fallback-ring fallback-ring-a" />
      <div className="fallback-ring fallback-ring-b" />
    </div>
  );
}

function Hero() {
  const reducedMotion = useReducedMotion();
  const [stamp, setStamp] = useState('RANCHI / INDIA');

  useEffect(() => {
    const updateTime = () => {
      const time = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      setStamp(`RANCHI / ${time} IST`);
    };
    updateTime();
    const interval = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero-section" id="home">
      <div className="hero-grain" />
      <div className="hero-layout page-frame">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="hero-overline">
            <span className="mono-label">INDEPENDENT ENGINEERING / 2026</span>
            <span className="live-stamp"><i /> {stamp}</span>
          </div>
          <h1 className="hero-title">
            Make systems
            <br />
            <span>feel simple.</span>
          </h1>
          <p className="hero-position">{profile.role}</p>
          <p className="hero-bio">{profile.bio}</p>
          <div className="hero-actions">
            <MagneticLink className="button button-dark" href="#projects">
              Explore 2026 work <span aria-hidden="true">↘</span>
            </MagneticLink>
            <MagneticLink className="button button-outline" href={profile.socials.find((social) => social.label === 'Email').href}>
              Start a conversation <span aria-hidden="true">↗</span>
            </MagneticLink>
          </div>
        </motion.div>
        <motion.aside
          animate={{ opacity: 1, x: 0 }}
          className="hero-index"
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.26 }}
        >
          <span className="hero-index-kicker">FIELD NOTES / 2026</span>
          <div className="hero-index-number">10<span>+</span></div>
          <p>systems shaped around the people who use them.</p>
          <span className="hero-index-coordinate">23°20&apos;N&nbsp; 85°19&apos;E</span>
        </motion.aside>
      </div>
      <div className="hero-bottom page-frame">
        <span>SCROLL TO MOVE THROUGH THE WORK</span>
        <span className="scroll-line" />
        <span>01 — 04</span>
      </div>
      <div className="hero-orbit-label mono-label">A WORLD IN MOTION <span>✳</span> 3D / 2026</div>
    </section>
  );
}

function ProjectArtwork({ project, index }) {
  return (
    <div aria-hidden="true" className={`project-art art-${project.visual}`}>
      <div className="art-coordinate">N° {project.index} / 2026</div>
      <div className="art-frame">
        <div className="art-sheen" />
        <div className="art-window">
          <div className="art-window-top"><i /><i /><i /><span>{project.category}</span></div>
          <div className="art-ui">
            <div className="art-rail"><b /><b /><b /><b /></div>
            <div className="art-main">
              <span className="art-eyebrow">SYSTEM / 0{index + 1}</span>
              <strong>{project.name}</strong>
              <div className="art-visualization">
                <i /><i /><i /><i /><i />
              </div>
              <div className="art-lines"><i /><i /><i /></div>
            </div>
          </div>
        </div>
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <span className="art-glint">✳</span>
      </div>
      <div className="art-caption"><span>{project.category}</span><span>SHIPPED / 2026</span></div>
    </div>
  );
}

function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="drawer-scrim"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.aside
        aria-labelledby="drawer-title"
        aria-modal="true"
        className="project-drawer"
        initial={{ x: '105%' }}
        animate={{ x: 0 }}
        exit={{ x: '105%' }}
        role="dialog"
        transition={{ type: 'spring', damping: 28, stiffness: 230 }}
      >
        <div className="drawer-topline">
          <span className="mono-label">CASE FILE / {project.index}—2026</span>
          <button aria-label="Close project details" className="drawer-close" onClick={onClose} type="button">×</button>
        </div>
        <div className="drawer-body">
          <span className="project-ship"><i /> SHIPPED / 2026</span>
          <h2 id="drawer-title">{project.name}</h2>
          <p className="drawer-role">{project.role} <span>·</span> {project.category}</p>
          <div className="drawer-section">
            <span className="mono-label">01 / THE PROBLEM</span>
            <p>{project.problem}</p>
          </div>
          <div className="drawer-section">
            <span className="mono-label">02 / SYSTEM ARCHITECTURE</span>
            <p>{project.architecture}</p>
          </div>
          <div className="drawer-section">
            <span className="mono-label">03 / STACK</span>
            <div className="tag-cloud">
              {project.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
          <div className="drawer-actions">
            {project.liveUrl ? (
              <a className="button button-dark" href={project.liveUrl} rel="noreferrer" target="_blank">Live demo ↗</a>
            ) : (
              <span className="button button-unavailable">Live demo not listed</span>
            )}
            {project.repoUrl ? (
              <a className="button button-outline" href={project.repoUrl} rel="noreferrer" target="_blank">GitHub repository ↗</a>
            ) : (
              <span className="button button-unavailable">Repository not public</span>
            )}
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}

function Projects({ activeIndex, setActiveIndex, setActiveProject, selectedProject, onClose, lenisRef }) {
  useEffect(() => {
    if (selectedProject) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [selectedProject, lenisRef]);

  const project = projects[activeIndex];
  const openProject = () => {
    setActiveProject(project);
  };

  return (
    <section className="projects-section page-frame" id="projects">
      <div className="projects-heading">
        <SectionMark number="01" eyebrow="Selected systems" />
        <div className="projects-heading-copy">
          <h2>Built for the<br /><em>real world.</em></h2>
          <p>A 2026 field log of marketplaces, intelligent workflows, and operational software.</p>
        </div>
        <span className="heading-stamp">10 PROJECTS<br />ALL SHIPPED IN ’26</span>
      </div>

      <div className="project-stage">
        <div className="project-list" role="tablist" aria-label="2026 featured projects">
          {projects.map((item, index) => (
            <button
              aria-selected={activeIndex === index}
              className={`project-list-item ${activeIndex === index ? 'is-current' : ''}`}
              key={item.id}
              onClick={() => setActiveIndex(index)}
              role="tab"
              type="button"
            >
              <span className="project-list-index">{item.index}</span>
              <span className="project-list-name">{item.name}</span>
              <span aria-hidden="true" className="project-list-arrow">↗</span>
            </button>
          ))}
          <div className="project-list-foot mono-label">10 / 10 SELECTED PROJECTS · 2026</div>
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            animate={{ opacity: 1, y: 0 }}
            className="featured-project"
            exit={{ opacity: 0, y: 12 }}
            initial={{ opacity: 0, y: 12 }}
            key={project.id}
            transition={{ duration: 0.34 }}
          >
            <ProjectArtwork index={activeIndex} project={project} />
            <div className="featured-project-copy">
              <div className="featured-project-meta">
                <span className="project-ship"><i /> SHIPPED / 2026</span>
                <span className="mono-label">{project.index} / 10</span>
              </div>
              <h3>{project.name}</h3>
              <p className="project-category">{project.category} <span>—</span> {project.role}</p>
              <p className="project-summary">{project.problem}</p>
              <div className="tag-cloud">
                {project.stack.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <button className="text-link" onClick={openProject} type="button">
                Open case file <span aria-hidden="true">↗</span>
              </button>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div aria-label="Project navigation" className="project-paging">
        <span>{String(activeIndex + 1).padStart(2, '0')} <i /> {String(projects.length).padStart(2, '0')}</span>
        <div>
          <button aria-label="Previous project" onClick={() => setActiveIndex((activeIndex + projects.length - 1) % projects.length)} type="button">←</button>
          <button aria-label="Next project" onClick={() => setActiveIndex((activeIndex + 1) % projects.length)} type="button">→</button>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && <ProjectDrawer onClose={onClose} project={selectedProject} />}
      </AnimatePresence>
    </section>
  );
}

function ContributionMap() {
  const days = useMemo(() => new Map(
    github.activeDays.split(',').map((entry) => {
      const [date, count] = entry.split(':');
      return [date, Number(count)];
    }),
  ), []);
  const weeks = useMemo(() => {
    const first = new Date(Date.UTC(github.contributionYear, 0, 1));
    first.setUTCDate(first.getUTCDate() - first.getUTCDay());
    return Array.from({ length: 53 }, (_, weekIndex) => (
      Array.from({ length: 7 }, (_, dayIndex) => {
        const date = new Date(first);
        date.setUTCDate(first.getUTCDate() + weekIndex * 7 + dayIndex);
        const key = date.toISOString().slice(0, 10);
        return { date: key, count: days.get(key) || 0, inYear: date.getUTCFullYear() === github.contributionYear };
      })
    ));
  }, [days]);
  const monthLabels = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  return (
    <div className="heatmap-card">
      <div className="bento-card-head">
        <div><span className="mono-label">GITHUB / CONTRIBUTIONS</span><h3>The year, in commits.</h3></div>
        <span className="heatmap-year">’26</span>
      </div>
      <div className="heatmap-months" aria-hidden="true">
        {monthLabels.map((month) => <span key={month}>{month}</span>)}
      </div>
      <div aria-label={`2026 GitHub contribution activity, ${github.totalContributions} contributions through ${github.snapshotDate}`} className="heatmap-scroll" role="img">
        <div className="heatmap-grid">
          {weeks.flatMap((week, index) => week.map((day) => (
            <span
              aria-label={`${day.count} contributions on ${day.date}`}
              className={`heatmap-cell ${day.inYear ? '' : 'outside-year'}`}
              data-level={day.count === 0 ? 0 : day.count < 4 ? 1 : day.count < 10 ? 2 : day.count < 20 ? 3 : 4}
              key={`${index}-${day.date}`}
              title={day.inYear ? `${day.count} contributions · ${day.date}` : ''}
            />
          )))}
        </div>
      </div>
      <div className="heatmap-foot">
        <span><strong>{github.totalContributions}</strong> contributions</span>
        <span>{days.size} active days</span>
        <span className="heatmap-legend">LESS <i data-level="0" /><i data-level="1" /><i data-level="2" /><i data-level="3" /><i data-level="4" /> MORE</span>
      </div>
      <p className="data-caption">GitHub GraphQL snapshot · {github.snapshotDate}</p>
    </div>
  );
}

function CommitFeed({ commits, source }) {
  return (
    <div className="commit-card">
      <div className="bento-card-head">
        <div><span className="mono-label">ACTIVITY / PUBLIC REPOSITORIES</span><h3>Latest dispatches.</h3></div>
        <span className={`api-state ${source}`}><i /> {source === 'live' ? 'LIVE API' : 'CACHED'}</span>
      </div>
      <div className="terminal-top"><span>nkp@github</span><span>~/2026/commits</span><span>•••</span></div>
      <div className="commit-list">
        {commits.slice(0, 5).map((commit) => (
          <a className="commit-row" href={commit.url} key={commit.sha} rel="noreferrer" target="_blank">
            <span className="commit-sha">{commit.sha.slice(0, 7)}</span>
            <span className="commit-detail">
              <strong>{commit.repo.split('/').pop()}</strong>
              <span>{commit.message}</span>
            </span>
            <time dateTime={commit.date}>{new Date(commit.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase()}</time>
          </a>
        ))}
      </div>
      <a className="feed-link" href="https://github.com/nishalpandit?tab=repositories" rel="noreferrer" target="_blank">
        ALL PUBLIC REPOSITORIES <span>↗</span>
      </a>
    </div>
  );
}

function Signals({ commits, source, activeSkill, setActiveSkill }) {
  const tags = useMemo(() => {
    const selected = ['Django', 'Python', 'DRF', 'PostgreSQL', 'AI imaging', 'Geolocation', 'Automation', 'Operations', 'Commerce'];
    return selected.map((name) => ({
      name,
    count: projects.filter((project) => (
      project.stack.some((item) => item.toLowerCase().includes(name.toLowerCase()))
      || project.category.toLowerCase().includes(name.toLowerCase())
    )).length,
    }));
  }, []);

  return (
    <section className="signals-section page-frame" id="signals">
      <div className="signals-heading">
        <SectionMark number="02" eyebrow="Engineering signals" />
        <h2>Proof of work,<br /><em>not promises.</em></h2>
        <p>Live public commits, a cached contribution year, and the tools showing up in 2026 builds.</p>
      </div>
      <div className="bento-grid">
        <motion.div className="bento-panel bento-commits" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}>
          <CommitFeed commits={commits} source={source} />
        </motion.div>
        <motion.div className="bento-panel bento-heatmap" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: 0.08 }}>
          <ContributionMap />
        </motion.div>
        <motion.div className="bento-panel metric-tile metric-projects" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="mono-label">SELECTED SYSTEMS / 2026</span>
          <strong>10</strong>
          <span className="metric-caption">shipped projects in the field log</span>
          <span className="metric-mark">✳</span>
        </motion.div>
        <motion.div className="bento-panel metric-tile metric-activity" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
          <span className="mono-label">PUBLIC CONTRIBUTIONS</span>
          <strong>530</strong>
          <span className="metric-caption">GitHub contributions this year</span>
          <span className="metric-spark">↗</span>
        </motion.div>
        <motion.div className="bento-panel stack-panel" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
          <div className="stack-panel-copy">
            <span className="mono-label">STACK / FROM 2026 BUILDS</span>
            <h3>Tools with<br />mileage.</h3>
            <p>Hover a discipline to light its node in the world.</p>
          </div>
          <div className="skill-cloud">
            {tags.map(({ name, count }) => {
              const node = skillMatch[name];
              return (
                <button
                  aria-pressed={activeSkill === node}
                  className={activeSkill === node ? 'skill-chip is-lit' : 'skill-chip'}
                  key={name}
                  onBlur={() => setActiveSkill(null)}
                  onFocus={() => setActiveSkill(node)}
                  onMouseEnter={() => setActiveSkill(node)}
                  onMouseLeave={() => setActiveSkill(null)}
                  type="button"
                >
                  {name}<span>{String(count).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
          <span className="stack-panel-orbit orbit-one" />
          <span className="stack-panel-orbit orbit-two" />
        </motion.div>
      </div>
    </section>
  );
}

function Connect() {
  const email = profile.socials.find((social) => social.label === 'Email');
  const githubProfile = profile.socials.find((social) => social.label === 'GitHub');
  const linkedIn = profile.socials.find((social) => social.label === 'LinkedIn');

  return (
    <section className="connect-section page-frame" id="connect">
      <SectionMark number="03" eyebrow="Open channel" />
      <div className="connect-layout">
        <div>
          <span className="mono-label">FOR THE NEXT THING WORTH BUILDING</span>
          <h2>Good work<br />starts <em>somewhere.</em></h2>
        </div>
        <div className="connect-card">
          <span className="connect-card-top">CURRENTLY AVAILABLE / 2026</span>
          <p>Have an ambitious system, a stubborn workflow, or an idea that needs a technical partner?</p>
          <MagneticLink className="button button-acid" href={email.href}>Write me an email <span>↗</span></MagneticLink>
          <div className="connect-socials">
            <a href={githubProfile.href} rel="noreferrer" target="_blank">GitHub <span>↗</span></a>
            <a href={linkedIn.href} rel="noreferrer" target="_blank">LinkedIn <span>↗</span></a>
            <a href={email.href}>Email <span>↗</span></a>
          </div>
        </div>
      </div>
      <div className="footer-line">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>MADE IN THE OPEN / 2026</span>
        <a href="#home">BACK TO THE TOP ↑</a>
      </div>
    </section>
  );
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const interaction = useRef({ x: 0, y: 0, dragX: 0, dragY: 0, lastX: 0, lastY: 0, dragging: false });
  const lenisRef = useRef(null);
  const [activeSection, setActiveSection] = useState('projects');
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [activity, setActivity] = useState({ commits: github.cachedCommits, source: 'cached' });

  useEffect(() => {
    if (reducedMotion) return undefined;
    let frame;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -86 } });
    lenisRef.current = lenis;
    const raf = (time) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    let mounted = true;
    loadGithubActivity().then((result) => {
      if (mounted) setActivity(result);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const move = (event) => {
      interaction.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      interaction.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
      if (interaction.current.dragging) {
        interaction.current.dragX += (event.clientX - interaction.current.lastX) * 0.003;
        interaction.current.dragY += (event.clientY - interaction.current.lastY) * 0.003;
      }
      interaction.current.lastX = event.clientX;
      interaction.current.lastY = event.clientY;
    };
    const down = (event) => {
      if (event.button !== 0 || (event.target instanceof Element && event.target.closest('a,button,input,textarea'))) return;
      interaction.current.dragging = true;
      interaction.current.lastX = event.clientX;
      interaction.current.lastY = event.clientY;
    };
    const up = () => { interaction.current.dragging = false; };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  useEffect(() => {
    const sections = anchorLinks.map((link) => document.querySelector(link.href)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.15, 0.35] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell min-h-screen bg-paper text-ink">
      <div aria-hidden="true" className="paper-halo paper-halo-one" />
      <div aria-hidden="true" className="paper-halo paper-halo-two" />
      <CursorLight reducedMotion={Boolean(reducedMotion)} />
      {reducedMotion ? (
        <StaticWorld />
      ) : (
        <Suspense fallback={<StaticWorld />}>
          <WorldStage
            activeProject={activeIndex}
            activeSkill={activeSkill}
            interaction={interaction}
            progress={scrollYProgress}
            reducedMotion={false}
          />
        </Suspense>
      )}
      <Dock active={activeSection} setActive={setActiveSection} />
      <main>
        <Hero />
        <Projects
          activeIndex={activeIndex}
          lenisRef={lenisRef}
          onClose={() => setActiveProject(null)}
          selectedProject={activeProject}
          setActiveIndex={setActiveIndex}
          setActiveProject={setActiveProject}
        />
        <Signals
          activeSkill={activeSkill}
          commits={activity.commits}
          setActiveSkill={setActiveSkill}
          source={activity.source}
        />
        <Connect />
      </main>
    </div>
  );
}
