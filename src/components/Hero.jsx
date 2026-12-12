import {useRef,useState} from 'react';
import {motion,AnimatePresence,useMotionValue,useSpring,useReducedMotion,useScroll,useTransform} from 'framer-motion';
import {portfolio2026 as data} from '../data/portfolio2026';
import {ease} from './motionKit';
const root=import.meta.env.BASE_URL;
const disciplines=[['Backend architecture','Multi-role Django systems and application logic.'],['Secure REST APIs','Token-authenticated interfaces and permission checks.'],['Workflow automation','Reusable brand kits and automated poster rendering.'],['Full-stack applications','Collaborative document and operational workspaces.']];
const spring={stiffness:115,damping:25,mass:.7};
function NameLine({text,index,reduced}){return <span className={`archive-name-mask line-${index}`} aria-hidden="true"><span className="hero-letter-line">{Array.from(text).map((char,i)=><motion.span className={char==='.'?'hero-period':char===' '?'hero-letter-space':'hero-letter'} key={i} initial={reduced?false:{y:'112%',rotate:5}} animate={{y:0,rotate:0}} transition={{duration:reduced?0:.82,delay:reduced?0:.06+index*.16+i*.034,ease}}>{char===' '?'\u00a0':char}</motion.span>)}</span></span>}
function HeroCopy({reduced}){return <h2 aria-label="I build what works behind the interface.">{['I build','what works','behind the','interface.'].map((line,i)=><span className="hero-copy-mask" aria-hidden="true" key={line}><motion.span initial={reduced?false:{y:'110%'}} animate={{y:0}} transition={{duration:reduced?0:.7,delay:reduced?0:.48+i*.10,ease}}>{line}</motion.span></span>)}</h2>}
export default function Hero(){
 const reduced=useReducedMotion();const [active,setActive]=useState(null);const heroRef=useRef(null);const portraitRef=useRef(null);
 const {scrollYProgress}=useScroll({target:heroRef,offset:['start 57px','end start']});
 const titleY=useTransform(scrollYProgress,[0,.65],[0,-55]);const titleScale=useTransform(scrollYProgress,[0,.75],[1,.96]);
 const photoY=useTransform(scrollYProgress,[0,1],[0,30]);const photoScale=useTransform(scrollYProgress,[0,1],[1.02,1.10]);
 const mx=useMotionValue(0),my=useMotionValue(0);const x=useSpring(mx,spring),y=useSpring(my,spring);
 const enter=(delay=0)=>({initial:reduced?false:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:reduced?0:.68,delay:reduced?0:delay,ease}});
 return <section ref={heroRef} id="home" className="hero shell archive-hero cinematic-hero">
  <div className="hero-edition micro"><span><i/> PERSONAL PORTFOLIO</span><span>ENGINEERING / 2026</span></div>
  <div className="archive-masthead">
   <motion.h1 className="archive-name" aria-label={data.profile.name} style={reduced?{}:{y:titleY,scale:titleScale}}><NameLine text="NISHAL KUMAR" index={0} reduced={reduced}/><NameLine text="PANDIT." index={1} reduced={reduced}/></motion.h1>
   <motion.div className="archive-location micro" {...enter(.45)}><span>BASED IN</span><strong>RANCHI, INDIA</strong><span>PYTHON / DJANGO</span></motion.div>
  </div>
  <div className="archive-triptych">
   <motion.div className="archive-profile archive-panel" {...enter(.28)}>
    <span className="micro accent">01 — PROFILE</span><HeroCopy reduced={reduced}/><p>Full-stack Python &amp; Django developer.</p>
    <svg className="archive-signal" viewBox="0 0 160 16" aria-hidden="true"><path d="M0 8H160" stroke="#77756b" strokeWidth=".5" strokeDasharray="2 4"/><motion.path d="M0 8H42L50 2L60 14L69 8H160" stroke="currentColor" fill="none" strokeWidth="1" initial={reduced?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:reduced?0:1.3,delay:reduced?0:.75,ease}}/></svg>
    <a className="archive-link micro" href="#work">VIEW MY WORK <span>↘</span></a>
   </motion.div>
   <div ref={portraitRef} className="archive-portrait" onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const b=e.currentTarget.getBoundingClientRect();mx.set((e.clientX-b.left-b.width/2)*.025);my.set((e.clientY-b.top-b.height/2)*.025)}} onPointerLeave={()=>{mx.set(0);my.set(0)}}>
    <motion.div className="hero-photo-reveal" initial={reduced?false:{clipPath:'inset(100% 0 0 0)'}} animate={{clipPath:'inset(0% 0 0 0)'}} transition={{duration:reduced?0:1.05,delay:reduced?0:.24,ease}}><motion.div className="hero-photo-depth" style={reduced?{}:{y:photoY,scale:photoScale}}><motion.div className="archive-photo" style={reduced?{}:{x,y}}><img src={`${root}portrait.jpg`} alt={data.profile.name} width="1280" height="1280" fetchPriority="high"/></motion.div></motion.div></motion.div>
    <motion.div className="photo-corners" aria-hidden="true" {...enter(.85)}><i/><i/><i/><i/></motion.div>
    <motion.div className="archive-photo-label micro" {...enter(.85)}><span>FIG. 01 / PORTRAIT</span><span>NKP — 2026</span></motion.div>
   </div>
   <motion.div className="archive-engineering archive-panel" {...enter(.38)}>
    <span className="micro">02 — ENGINEERING</span>
    <div className="discipline-list">{disciplines.map(([name,desc],i)=><motion.div key={name} {...enter(.48+i*.085)}><button aria-expanded={active===i} aria-controls={'discipline-'+i} onClick={()=>setActive(active===i?null:i)}><span className="discipline-number micro">0{i+1}</span><span className="discipline-name">{name}</span><span aria-hidden="true">{active===i?'−':'↗'}</span></button><AnimatePresence initial={false}>{active===i&&<motion.p id={'discipline-'+i} initial={reduced?false:{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.3,ease}}>{desc}</motion.p>}</AnimatePresence></motion.div>)}</div>
    <a className="archive-link micro" href={`${root}Nishal_Pandit_Resume.pdf`} download>DOWNLOAD RÉSUMÉ <span>↓</span></a>
   </motion.div>
  </div>
  <motion.div className="archive-status" {...enter(.85)}><div><span className="micro muted">2026 / DEVELOPMENT ACTIVITY</span><a href="#signals"><strong>530+</strong> contributions <span>↗</span></a></div><div><span className="micro muted">SELECTED WORK / 2026</span><a href="#work"><strong>01 — 04</strong> case studies <span>↗</span></a></div><a className="archive-scroll micro" href="#work">SCROLL TO EXPLORE <motion.span animate={reduced?{}:{y:[0,5,0]}} transition={{duration:1.8,repeat:reduced?0:3}}>↓</motion.span></a></motion.div>
 </section>
}
