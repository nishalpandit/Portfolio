import {useRef} from 'react';
import {motion,useScroll,useTransform,useReducedMotion} from 'framer-motion';

// Real scrubbed animation: scroll progress controls each word, in both directions.
// One scroll observer per text block; no React state updates during scrolling.
function Word({word,progress,index,total,kind,reduced,accent}){
 const start=.58*index/Math.max(1,total-1);
 const end=Math.min(1,start+.42);
 const y=useTransform(progress,[start,end],[kind==='heading'?'110%':'35%','0%']);
 const opacity=useTransform(progress,[start,end],[kind==='heading'?.15:.38,1]);
 return <span className={'kinetic-word'+(accent?' kinetic-accent':'')}><motion.span style={reduced?{}:{y,opacity}}>{word}</motion.span></span>;
}
export default function ScrollText({text,lines,as:Tag='h2',className='',kind='heading',accentLast=false,finishEarly=false}){
 const ref=useRef(null),reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:finishEarly?['start 100%','start 88%']:['start 98%','end 55%']});
 const rows=(lines||[text]).map(s=>s.split(' '));
 const total=rows.reduce((sum,row)=>sum+row.length,0);let index=0;
 return <Tag ref={ref} className={`kinetic-text kinetic-${kind} ${className}`} ><span className="kinetic-sr">{rows.map(r=>r.join(' ')).join(' ')}</span>{rows.map((row,r)=><span className="kinetic-line" key={r} aria-hidden="true">{row.map((word,w)=>{const i=index++;return <span className="kinetic-token" key={w}><Word word={word} index={i} total={total} progress={scrollYProgress} kind={kind} reduced={reduced} accent={accentLast&&i===total-1}/>{w<row.length-1?' ':''}</span>})}</span>)}</Tag>;
}
