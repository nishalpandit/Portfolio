import {motion,useReducedMotion} from 'framer-motion';
export const ease=[0.22,1,0.36,1];
export function Reveal({children,className='',delay=0,as='div'}){const reduced=useReducedMotion();const Tag=motion[as];return <Tag className={className} initial={reduced?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.72,delay,ease}}>{children}</Tag>}
export function Arrow({diagonal=false}){return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{diagonal?<path d="M6 18 18 6M7 6h11v11"/>:<path d="M4 12h15m-6-6 6 6-6 6"/>}</svg>}
