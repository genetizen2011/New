import {Cases} from './fields'
import {useState} from 'react'
import {Store} from './shell'
import {Question} from './guide'
import {cases} from './content'
export function Policy(store:Store){
 const {decision}=store.data
 const [review,show]=useState(!!decision),[choice,pick]=useState(decision?.choice||''),[reason,write]=useState(decision?.reason||''),[priorities,set]=useState<number[]>(decision?.priorities||[])
 return <div className="wrap reading article"><div className="eyebrow">Policy lab · Fictional case</div><h1>A vote on dengue prevention</h1>
 <p>A border district faces recurring dengue outbreaks. Its council is considering a limited release of genetically modified, self-limiting Aedes aegypti mosquitoes to reduce the local mosquito population. Existing prevention services would continue. How should the council respond?</p>
 <h2>Evidence and trade-offs</h2><p>Open each consideration to examine the claim and a stakeholder perspective. The perspectives are illustrative.</p>
 {cases.map(([s,t,v])=><details key={s} className="list"><summary>{s}</summary><p>{t}</p><p className="violet">{v}</p></details>)}
 <div className="actions"><a className="text" target="_blank" rel="noreferrer" href="https://doi.org/10.1371/journal.pntd.0003864">Brazilian field study</a><a className="text" target="_blank" rel="noreferrer" href="https://www.who.int/publications/i/item/9789240025233">WHO guidance</a></div>
 <Cases/>{review&&decision?<section className="panel"><small>Recorded decision</small><h2>{decision.choice}</h2><p className="whitespace-pre-wrap">{decision.reason}</p><h3>Your priorities</h3>{decision.priorities.map(i=><p key={i}><b>{cases[i][0]}.</b> {cases[i][1]}</p>)}
 <h3>Other voices to consider</h3>{cases.filter((_,i)=>!decision.priorities.includes(i)).slice(0,2).map(c=><p key={c[0]}>{c[2]}</p>)}
 <h3 className="amber">What remains uncertain</h3><p>Local disease reduction, long-term ecological effects and the cost of other options remain unresolved. {decision.choice.startsWith('Approve')?'What evidence would make you withdraw support?':'What would justify revisiting the decision if cases rise?'}</p>
 <button className="btn" onClick={()=>show(false)}>Revisit decision</button></section>:<section className="panel"><h2>Record your position</h2>
 {['Approve subject to independent review','Defer pending more evidence','Decline and fund other measures'].map(s=><button className="option" aria-pressed={choice===s} key={s} onClick={()=>pick(s)}>{s}</button>)}
 <h3>Choose one to three priorities</h3><div className="actions">{cases.map(([s],i)=><button key={i} className="btn" aria-pressed={priorities.includes(i)} disabled={priorities.length===3&&!priorities.includes(i)} onClick={()=>set(priorities.includes(i)?priorities.filter(x=>x!==i):[...priorities,i])}>{s}</button>)}</div>
 <label className="block mt-6">Why do these considerations matter most?<textarea value={reason} onChange={e=>write(e.target.value)}/></label><button className="primary" disabled={!choice||!reason.trim()||!priorities.length} onClick={()=>{store.update({decision:{choice,reason,priorities}});show(true);requestAnimationFrame(()=>document.querySelector('.panel')?.scrollIntoView())}}>Save and review</button></section>}
 {review&&<Question store={store} q="How would the cost per dengue case prevented compare with other local prevention programmes?"/>}</div>}
