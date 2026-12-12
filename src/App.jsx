import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import Projects2026 from './components/Projects2026';
import GithubHighlights2026 from './components/GithubHighlights2026';
import SkillsAndExperience from './components/SkillsAndExperience';
import ContactFooter from './components/ContactFooter';
import { portfolio2026 } from './data/portfolio2026';
import { loadGithubActivity, loadRepositories } from './lib/github';
export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [repos,setRepos] = useState(portfolio2026.repositories);
  const [activity,setActivity] = useState({commits:portfolio2026.github.cachedCommits,source:'snapshot'});
  const {scrollYProgress} = useScroll();
  const scaleX=useSpring(scrollYProgress,{stiffness:120,damping:30,restDelta:.001});
  useEffect(()=>{let alive=true;loadGithubActivity().then(v=>{if(alive&&v?.commits?.length)setActivity(v)});loadRepositories().then(v=>{if(alive&&v?.length)setRepos(v)});return()=>{alive=false}},[]);
  return <MotionConfig reducedMotion="user"><a className="skip-link" href="#work">Skip to work</a><motion.div className="scroll-progress" style={{scaleX}} aria-hidden="true"/><Navbar onOpenPalette={()=>setPaletteOpen(true)}/><CommandPalette open={paletteOpen} onClose={setPaletteOpen}/><main><Hero/><Projects2026 repos={repos}/><GithubHighlights2026 repos={repos} commits={activity.commits} source={activity.source}/><SkillsAndExperience/><ContactFooter/></main></MotionConfig>;
}
