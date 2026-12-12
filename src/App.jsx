import { useState, useEffect } from "react";
import Lenis from "lenis";
import {
  motion,
  MotionConfig,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects2026 from "./components/Projects2026";
import GithubHighlights2026 from "./components/GithubHighlights2026";
import SkillsAndExperience from "./components/SkillsAndExperience";
import ContactFooter from "./components/ContactFooter";
import { portfolio2026 } from "./data/portfolio2026";
import { loadGithubActivity, loadRepositories } from "./lib/github";
export default function App() {
  const reduced = useReducedMotion(),
    x = useSpring(-600),
    y = useSpring(-600);
  const [repos, setRepos] = useState(portfolio2026.repositories),
    [activity, setActivity] = useState({
      commits: portfolio2026.github.cachedCommits,
      source: "snapshot",
    });
  useEffect(() => {
    let alive = true;
    loadGithubActivity().then((v) => alive && setActivity(v));
    loadRepositories().then((v) => alive && setRepos(v));
    return () => {
      alive = false;
    };
  }, []);
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    function move(e) {
      if (e.pointerType === "mouse") {
        x.set(e.clientX);
        y.set(e.clientY);
      }
    }
    window.addEventListener("pointermove", move);
    return () => {
      lenis.destroy();
      window.removeEventListener("pointermove", move);
    };
  }, [reduced, x, y]);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Navbar />
      {!reduced && <motion.div className="spot" aria-hidden style={{ x, y }} />}
      <main>
        <Hero />
        <Projects2026 repos={repos} />
        <GithubHighlights2026 repos={repos} {...activity} />
        <SkillsAndExperience repos={repos} />
        <ContactFooter />
      </main>
    </MotionConfig>
  );
}
