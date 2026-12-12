import {useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion,useInView,useScroll,useSpring,useTransform,useMotionValueEvent} from 'framer-motion';
import {portfolio2026 as data} from '../data/portfolio2026';
import {Arrow,ease} from './motionKit';
import ScrollText from './ScrollText';
import {KioskStage,OpticalStage} from './ProjectStages';
const meta=[{id:'source-2-destination',date:'DEC 2026',category:'Operational systems',theme:'kiosk'},{id:'draftly',date:'NOV 2026',category:'Collaborative software',theme:'draft'},{id:'smart-flex',date:'NOV 2026',category:'Creative automation',theme:'brand'},{id:'nainjyoti',date:'DEC 2026',category:'Commerce APIs',theme:'optical'}];
const flows=[['Role portals','Device auth','Kiosk API','Call policy'],['Rich text','Debounced JSON','Sanitize + RBAC','Document'],['Brand kit','Template','Pillow render','Poster'],['Catalog','Prescription','Order','Vendor tracking']];
function Flow({index}){const reduced=useReducedMotion();const flowRef=useRef(null);const visible=useInView(flowRef,{amount:.2});const [step,setStep]=useState(0);const explanations=[['Super Admin, Franchise and School Admin portals.','X-Device-Token authentication.','Enrollment, heartbeats and telemetry.','Server-side call authorization and session expiry.'],['Quill editor for rich-text content.','Debounced JSON updates.','Server-side sanitization and viewer/editor permission checks.','Owned and shared documents in Django.'],['Reusable logos, colors and contact details.','Select a poster template.','Generate artwork using Django and Pillow.','Campaign-ready poster output.'],['Browse the optical frame catalog.','Configure prescription details.','Dedicated checkout and order endpoints.','Vendor order tracking and status workflows.']];return <div className="flow-visual" ref={flowRef}><div className="flow-head micro"><span>INTERACTIVE SYSTEM MAP</span><span>0{step+1} / 04</span></div><div className="flow-diagram">{flows[index].map((name,i)=><div className="flow-unit" key={name}>{i>0&&<span className={'flow-connector '+(i<=step?'is-lit':'')} aria-hidden="true"><motion.i initial={false} animate={reduced||!visible||i!==step?{opacity:0}:{x:['-100%','100%'],opacity:[0,1,0]}} transition={{duration:reduced||!visible||i!==step?0:1.8,repeat:reduced||!visible||i!==step?0:Infinity,delay:0,ease:'linear'}}/></span>}<button type="button" className={'flow-node '+(step===i?'is-selected':'')} aria-pressed={step===i} onClick={()=>setStep(i)}><small>0{i+1}</small><strong>{name}</strong><span>↗</span></button></div>)}</div><div className="flow-description" aria-live="polite"><AnimatePresence mode="wait"><motion.div key={step} initial={reduced?false:{opacity:0,y:7}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.22}}><small>MODULE / 0{step+1}</small><p>{explanations[index][step]}</p></motion.div></AnimatePresence></div><span className="micro flow-disclaimer">Conceptual architecture · select a module to inspect</span></div>}
function EditorDemo(){const [value,setValue]=useState('A shared workspace for writing, reviewing and collaborating.');const [snapshot,setSnapshot]=useState(value);const [json,setJson]=useState(false);useEffect(()=>{const id=setTimeout(()=>setSnapshot(value),650);return()=>clearTimeout(id)},[value]);return <div className="editor-preview"><div className="editor-top"><span className="editor-logo">d.</span><strong>Draftly</strong><span className="editor-state"><i/> {snapshot===value?'Demo ready':'Debouncing…'}</span></div><div className="editor-inner"><span className="micro">DOCUMENT / INTERACTIVE DEMO</span><h3>Ideas into words.</h3><div className="editor-tools"><span>Document text</span><button className="ml-auto" type="button" aria-pressed={json} onClick={()=>setJson(!json)}>{json?'Hide JSON':'Inspect JSON'} ↗</button></div><textarea aria-label="Try the local Draftly editor demo" value={value} onChange={e=>setValue(e.target.value)}/>{json&&<pre className="json-demo">{JSON.stringify({text:snapshot},null,2)}</pre>}<p className="editor-note">Local debounce demo · no server request or persistence.</p></div></div>}
function ProjectVisual({p,i}){const [view,setView]=useState('experience');const reduced=useReducedMotion();return <div className="project-lab"><div className="lab-bar micro"><span><i/> PROJECT / 0{i+1}</span><div role="group" aria-label={`${p.name} visualization`}><button aria-pressed={view==='experience'} onClick={()=>setView('experience')}>{i===1?'EDITOR':i===2?'ARTWORK':'EXPERIENCE'}</button>{<button aria-pressed={view==='system'} onClick={()=>setView('system')}>SYSTEM MAP</button>}</div></div><div className={'project-visual '+meta[i].theme}><AnimatePresence mode="wait" initial={false}><motion.div className="lab-content" key={view} initial={reduced?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.22}}>{view==='system'?<Flow index={i}/>:i===0?<KioskStage/>:i===3?<OpticalStage/>:i===1?<EditorDemo/>:<div className="brand-visual"><img src={`${import.meta.env.BASE_URL}${p.image}`} alt="Smart Flex brand-kit and poster mockups" loading="lazy" width="1500" height="850"/><span className="micro">BRAND-KIT ARTWORK / PROVIDED ASSET</span></div>}</motion.div></AnimatePresence></div></div>}
function CaseDialog({selected,onClose}){const ref=useRef(null);useEffect(()=>{const d=ref.current;if(selected&&!d.open)d.showModal();if(!selected&&d.open)d.close()},[selected]);return <dialog ref={ref} className="case-dialog" aria-label={selected?`${selected.name} case study`:'Project case study'} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}>{selected&&<div className="case-content"><div className="case-top"><span className="micro">ENGINEERING CASE STUDY / 2026</span><button className="close-button" onClick={onClose} aria-label="Close case study">✕</button></div><h2>{selected.name}</h2><p className="case-lead">{selected.outcome}</p>{[['Context',selected.problem],['Architecture',selected.architecture],['Engineering decision',selected.decision]].map(([title,copy])=><div className="case-part" key={title}><h3>{title}</h3><p>{copy}</p></div>)}<div className="case-actions">{selected.live&&<a className="primary-link" href={selected.live} target="_blank" rel="noreferrer">Live workspace <Arrow diagonal/></a>}<a className="text-link" href={`https://github.com/nishalpandit/${selected.repo}`} target="_blank" rel="noreferrer">Repository <Arrow diagonal/></a></div></div>}</dialog>}
const headlines=['Connected operations','A space for ideas','Design at scale','From frame to order'];
function ProjectChapter({p,i,onOpen}){
 const ref=useRef(null),reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
 const y=useTransform(scrollYProgress,[0,.5,1],[24,0,-24]);
 return <article ref={ref} data-project data-index={i} id={'project-'+meta[i].id} className={'project-spread spread-'+meta[i].theme}>
   <div className="spread-top micro"><span>CASE 0{i+1} / {meta[i].category.toUpperCase()}</span><span>{meta[i].date}</span></div>
   <div className="spread-body">
     <div className="spread-copy">
       <span className="spread-index micro">0{i+1} / 04 <span>————</span></span>
       <ScrollText as="h3" text={p.name} className="spread-title"/>
       <ScrollText as="p" text={headlines[i]} className="spread-headline" kind="body"/>
       <ScrollText as="p" text={p.outcome} className="spread-outcome" kind="body"/>
       <div className="spread-stack">{p.stack.map((s,n)=><span key={s}><small>0{n+1}</small>{s}</span>)}</div>
       <div className="spread-actions"><button type="button" className="spread-case" onClick={()=>onOpen(p)}>Read case study <Arrow diagonal/></button><a className="spread-repo" href={`https://github.com/nishalpandit/${p.repo}`} target="_blank" rel="noreferrer" aria-label={`${p.name} repository`}>Code <Arrow diagonal/></a></div>
     </div>
     <motion.div className="spread-stage" style={reduced?{}:{y}}><ProjectVisual p={p} i={i}/><div className="spread-foot micro"><span>FIG. 0{i+1} / {i===2?'SUPPLIED ARTWORK':'INTERACTIVE DEMONSTRATION'}</span><span>EXPLORE THE SYSTEM ↗</span></div></motion.div>
   </div>
 </article>
}
function VerticalProjects({onOpen}){
 const [active,setActive]=useState(0);const section=useRef(null);
 const {scrollYProgress}=useScroll({target:section,offset:['start center','end center']});const progress=useSpring(scrollYProgress,{stiffness:110,damping:30});
 const reduced=useReducedMotion();
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible.length)setActive(Number(visible[0].target.dataset.index))},{rootMargin:'-15% 0px -40% 0px'});section.current.querySelectorAll('[data-project]').forEach(x=>observer.observe(x));return()=>observer.disconnect()},[]);
 return <section ref={section} id="work" className="work-section work-v4"><div className="shell">
   <div className="work-intro"><span className="micro section-kicker">02 / THE PROJECT INDEX</span><div className="work-intro-main"><ScrollText lines={['SELECTED','WORK.']} className="work-title"/><div className="work-intro-side"><span className="work-count">04<span>/ 2026</span></span><ScrollText as="p" kind="body" text="Four systems. Four different problems. Explore the engineering behind each interface."/></div></div></div>
   <nav className="work-tabs" aria-label="Project index">{data.projects.map((p,i)=><a key={p.repo} href={'#project-'+meta[i].id} aria-current={active===i?'location':undefined} onClick={()=>setActive(i)}><span className="micro">0{i+1}</span><strong>{p.name}</strong>{active===i&&<motion.i layoutId="work-active" transition={reduced?{duration:0}:{type:'spring',stiffness:220,damping:28}}/>}</a>)}<motion.div aria-hidden="true" className="work-reading-line" style={{scaleX:reduced?scrollYProgress:progress}}/></nav>
   <div className="work-spreads">{data.projects.map((p,i)=><ProjectChapter p={p} i={i} key={p.repo} onOpen={onOpen}/>)}</div>
 </div></section>
}

// Desktop is a native-scroll sticky sequence; small/short screens use the original vertical chapters.
function useSpatialMode(){
 const reduced=useReducedMotion();const query='(min-width: 1150px) and (min-height: 820px) and (pointer: fine)';
 const [wide,setWide]=useState(()=>window.matchMedia(query).matches);
 useEffect(()=>{const m=window.matchMedia(query);const update=()=>setWide(m.matches);m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[]);
 return wide&&!reduced;
}
function SpatialSlide({p,i,progress,active,onOpen}){
 const center=i/3;const distance=useTransform(progress,v=>Math.min(1,Math.abs(v-center)*3));
 const rotation=useTransform(progress,v=>Math.max(-5,Math.min(5,(v-center)*15)));
 const shift=useTransform(progress,v=>Math.max(-35,Math.min(35,(v-center)*105)));
 const titleY=useTransform(distance,[0,1],[0,36]);const opacity=useTransform(distance,[0,1],[1,.45]);
 return <article className={'spatial-slide spread-'+meta[i].theme} aria-label={`${i+1} of 4: ${p.name}`} aria-hidden={!active} inert={active?undefined:''}>
  <div className="spread-top micro"><span>CASE 0{i+1} / {meta[i].category.toUpperCase()}</span><span>{meta[i].date}</span></div>
  <div className="spatial-composition">
    <div className="spatial-copy"><span className="spread-index micro">0{i+1} / 04 <span>————</span></span><h3 className="spatial-title" aria-label={p.name}>{p.name.split(' ').map((word,n)=><span aria-hidden="true" key={n} className="spatial-word"><motion.span style={{y:titleY,opacity}}>{word}</motion.span></span>)}</h3><p className="spread-headline">{headlines[i]}</p><p className="spread-outcome">{p.outcome}</p><div className="spread-stack">{p.stack.map((s,n)=><span key={s}><small>0{n+1}</small>{s}</span>)}</div><div className="spread-actions"><button type="button" className="spread-case" onClick={()=>onOpen(p)}>Read case study <Arrow diagonal/></button><a className="spread-repo" href={`https://github.com/nishalpandit/${p.repo}`} target="_blank" rel="noreferrer">Code <Arrow diagonal/></a></div></div>
    <div className="spatial-perspective"><motion.div className="spatial-art" style={{rotateY:rotation,x:shift}}><ProjectVisual p={p} i={i}/><div className="spread-foot micro"><span>FIG. 0{i+1} / {i===2?'SUPPLIED ARTWORK':'INTERACTIVE DEMONSTRATION'}</span><span>EXPLORE THE SYSTEM ↗</span></div></motion.div></div>
  </div>
 </article>
}
function SpatialProjects({onOpen}){
 const trackRef=useRef(null);const pinRef=useRef(null);const activeRef=useRef(0);const [active,setActive]=useState(0);
 const {scrollYProgress}=useScroll({target:trackRef,offset:['start 57px','end end']});
 const x=useTransform(scrollYProgress,[0,1],['0%','-300%']);
 useMotionValueEvent(scrollYProgress,'change',v=>{const next=Math.max(0,Math.min(3,Math.round(v*3)));if(next!==activeRef.current){activeRef.current=next;setActive(next)}});
 const go=(i)=>{const el=trackRef.current,pin=pinRef.current;if(!el||!pin)return;const start=window.scrollY+el.getBoundingClientRect().top-57;const distance=el.offsetHeight-pin.offsetHeight;window.scrollTo({top:start+distance*Math.max(0,Math.min(3,i))/3,behavior:'smooth'})};
 useEffect(()=>{const handle=()=>{const i=meta.findIndex(m=>window.location.hash==='#project-'+m.id);if(i>=0)requestAnimationFrame(()=>go(i))};window.addEventListener('hashchange',handle);handle();return()=>window.removeEventListener('hashchange',handle)},[]);
 return <section id="work" className="work-section work-v4 spatial-work"><div className="shell"><div className="work-intro"><span className="micro section-kicker">02 / THE PROJECT INDEX</span><div className="work-intro-main"><ScrollText lines={['SELECTED','WORK.']} className="work-title"/><div className="work-intro-side"><span className="work-count">04<span>/ 2026</span></span><ScrollText as="p" kind="body" text="Four systems. Four different problems. Explore the engineering behind each interface."/></div></div></div></div>
  <div ref={trackRef} className="spatial-scroll-zone"><div className="spatial-pin shell" ref={pinRef}>
    <nav className="spatial-tabs" aria-label="Project gallery navigation">{data.projects.map((p,i)=><button type="button" key={p.repo} aria-current={active===i?'location':undefined} onClick={()=>go(i)}><span className="micro">0{i+1}</span><strong>{p.name}</strong>{active===i&&<motion.i layoutId="spatial-active" transition={{type:'spring',stiffness:230,damping:30}}/>}</button>)}</nav>
    <div className="spatial-window"><motion.div className="spatial-track" style={{x}}>{data.projects.map((p,i)=><SpatialSlide p={p} i={i} key={p.repo} progress={scrollYProgress} active={active===i} onOpen={onOpen}/>)}</motion.div></div>
    <div className="spatial-controls micro"><span>0{active+1} / 04</span><div className="spatial-progress" aria-hidden="true"><motion.i style={{scaleX:scrollYProgress}}/></div><div className="spatial-arrows"><button aria-label="Previous project" disabled={active===0} onClick={()=>go(active-1)}>←</button><button aria-label="Next project" disabled={active===3} onClick={()=>go(active+1)}>→</button></div><a href="#signals">SKIP TO GITHUB ↘</a></div>
  </div></div></section>
}
export default function Projects2026(){const spatial=useSpatialMode();const [selected,setSelected]=useState(null);return <>{spatial?<SpatialProjects onOpen={setSelected}/>:<VerticalProjects onOpen={setSelected}/>}<CaseDialog selected={selected} onClose={()=>setSelected(null)}/></>}
