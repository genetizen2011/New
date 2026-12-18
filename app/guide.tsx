import {Field} from './fields'
import {useState,useRef} from 'react'
import {topics,papers} from './content'
import {Store,Paper} from './shell'
export function Question({store,q}:{store:Store,q:string}){const saved=store.data.questions.includes(q);return <div className="panel"><div className="eyebrow">Research question</div><h3>{q}</h3>{saved?<a className="text" href="#workspace">Saved in workspace</a>:<button className="primary" onClick={()=>store.saveQ(q)}>Save research question</button>}</div>}
const stages=[['Recognition','A short guide RNA helps the Cas9 protein recognise a corresponding stretch of DNA. Similar stretches can sometimes be mistaken for the target.'],['Cut','Cas9 can break both DNA strands. A break alone does not determine what the final DNA will say.'],['Repair','The cell repairs the break. The sequence can change, sometimes in unexpected ways. The green mark illustrates one possible change.']]
function Lesson(){
 const [step,set]=useState(0),[answer,choose]=useState(-1),ref=useRef<HTMLVideoElement>(null)
 return <>
 <h2>How CRISPR works</h2><p>DNA stores information in a sequence of chemical letters. Genome engineering changes some of those letters. In one form of CRISPR editing, a protein called Cas9 makes a break and the cell’s own repair machinery shapes the result.</p>
 <div className="panel"><div className="eyebrow">Established mechanism · simplified model</div>
 <video ref={ref} className="lesson" controls playsInline muted poster="/repair.webp" src="/repair.webm" aria-label="A guide recognises DNA, Cas9 cuts both strands and the cell repairs the break" onTimeUpdate={e=>{if(!e.currentTarget.paused)set(Math.min(2,Math.floor(e.currentTarget.currentTime/3)))}}/>
 <div className="actions">{stages.map(([s],j)=><button key={s} className="btn" aria-pressed={step===j} onClick={()=>{set(j);if(ref.current){ref.current.pause();ref.current.currentTime=j*3+2.35}}}>{s}</button>)}</div><p>{stages[step][1]}</p>
 <details><summary>Read the full explanation</summary>{stages.map(([s,t])=><p key={s}>{s}. {t}</p>)}</details></div>
 <h2>From a cell to a treatment</h2>
 <h3>Established · Sickle cell disease</h3><p>In 2023 the US FDA approved Casgevy for certain patients with sickle cell disease. Edited blood stem cells can produce red blood cells with more fetal haemoglobin, making them less likely to sickle. The treatment involves intensive preparation and specialist care.</p><a className="text" href="https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease" target="_blank" rel="noreferrer">Read the FDA announcement</a>
 <h3 className="violet">Emerging · Long-term evidence</h3><p>Researchers are following patients over time. A period free from severe pain crises is meaningful, but it cannot tell us whether benefits will persist for decades.</p>
 <h3 className="amber">Experimental · Editing inside the body</h3><p>Early research on transthyretin amyloidosis measured a fall in a disease-related protein. Researchers also need evidence about symptoms and long-term health.</p>
 <h3 className="coral">Risks and limits</h3><p>An unintended DNA change may affect another function. Even at the intended location, repair can vary. Access to care, treatment burden and the ability to reach the right cells limit who might benefit.</p>
 <h3>Ethics and policy</h3><p>Who should pay for years of follow-up? Changes in blood cells stay with the patient. Heritable changes could affect future generations who cannot consent. Claims that editing could reliably enhance complex traits such as intelligence remain speculative.</p>
 <div className="panel"><div className="eyebrow">Knowledge check</div><h3>Why might two cells end up with different DNA after a cut at the same location?</h3>
 {['The location determines a single outcome.','Cells can repair the break differently.','Every edit is inherited by future generations.'].map((s,i)=><button className="option" key={s} aria-pressed={answer===i} onClick={()=>choose(i)}>{s}</button>)}
 <p role="status">{answer>=0&&['Think again. The location tells us where the break is, not how it is repaired.','Correct. Repair can produce different sequence changes at the same site.','Try again. Changes in ordinary body cells are not passed on to children.'][answer]}</p></div></>}
export function Guide(props:Store&{i:number}){
 const {i}=props,[title,q,fields,intro,open,link,j]=topics[i]
 return <div className="wrap article"><a href="#observatory" className="text">All topics</a><div className="split intro"><div><small>{fields}</small><h1>{title}</h1><h3>{q}</h3><p>{intro}</p></div><img alt="" src={'/'+i+'.webp'}/></div>
 <div className="reading">{!i?<Lesson/>:<><Field i={i}/><h2>Where the fields meet</h2><p>{link}</p><a className="text" href={'#topic/'+j}>{topics[j][0]}</a></>}
 <Question store={props} q={open}/><h2>Related research</h2><p>Sample reading list · Original publications with editorial summaries</p>{papers.map((p,x)=>p[5]===i&&<Paper {...props} i={x} key={x}/>)}<a className="btn" href="#policy">Explore the policy case</a></div></div>}
