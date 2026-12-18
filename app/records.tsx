import {useState} from 'react'
import {Plus, LibraryBig, Pencil, BookOpen} from 'lucide-react'
import type {Store,Data} from './shell'
import {papers,cases} from './content'
export type RecordItem={id:string,title:string,authors:string,source:string,collection:string,tags:string,claim:string,evidence:string,limits:string,progress:number}
const empty:RecordItem={id:'',title:'',authors:'',source:'',collection:'',tags:'',claim:'',evidence:'',limits:'',progress:0}
function link(s:string){
 try{const u=new URL(s.startsWith('10.')?'https://doi.org/'+s:s);return u.protocol==='https:'?u.href:''}catch{return ''}
}
export function validate(d:any):Data{
 const ids=(a:any,n:number)=>Array.isArray(a)&&a.every(i=>Number.isInteger(i)&&i>=0&&i<n)
 const strings=(a:any)=>Array.isArray(a)&&a.every(i=>typeof i==='string')
 const pct=(v:any)=>Number.isFinite(v)&&v>=0&&v<=100
 const dict=(o:any,test:(v:any)=>boolean)=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.entries(o).every(([k,v])=>/^\d+$/.test(k)&&Number(k)<papers.length&&test(v))
 const list=d?.records??[],vote=d?.decision
 if(!d||!ids(d.saved,papers.length)||!ids(d.queue,papers.length)||!strings(d.notes)||!strings(d.questions)||!dict(d.progress,pct)||!dict(d.paperNotes??{},x=>typeof x==='string')||!Array.isArray(list)||!list.every(r=>r&&Object.keys(empty).every(k=>k==='progress'?pct(r[k]):typeof r[k]==='string')&&r.id&&r.title.trim()&&(!r.source||link(r.source)))||new Set(list.map(r=>r.id)).size!==list.length||(vote&&(!ids(vote.priorities,cases.length)||typeof vote.reason!=='string'||typeof vote.choice!=='string')))throw Error('Invalid workspace data. Your current copy is unchanged.')
 return {saved:d.saved,queue:d.queue,notes:d.notes,questions:d.questions,progress:d.progress,paperNotes:d.paperNotes??{},decision:vote||undefined,records:list}
}
const fields={title:'Paper title',authors:'Authors and year',source:'DOI or HTTPS link',collection:'Collection',tags:'Tags, separated by commas',claim:'Main claim',evidence:'Supporting evidence',limits:'Limitations and open questions'}
export function Personal({store,q}:{store:Store,q:string}){
 const [draft,set]=useState<RecordItem>(),[filter,by]=useState(''),[err,error]=useState('')
 const all=store.data.records||[],groups=Array.from(new Set(all.map(r=>r.collection).filter(Boolean)))
 const visible=all.filter(r=>(!filter||r.collection===filter)&&Object.values(r).join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 function save(records:RecordItem[]){store.update({records});set(undefined);by('');error('')}
 if(draft)return <form className="panel" onSubmit={e=>{e.preventDefault();if(!draft.title.trim()||(draft.source&&!link(draft.source))){error('Enter a title and use a DOI or an HTTPS address for the optional source.');return}
 const r={...draft,id:draft.id||crypto.randomUUID(),title:draft.title.trim(),collection:draft.collection.trim()}
 save(draft.id?all.map(v=>r.id===v.id?r:v):[r,...all])}}>
 <h2>{draft.id?'Edit paper':'Add a paper'}</h2>
 <div className="fieldgrid">{(Object.keys(fields) as (keyof typeof fields)[]).map(k=><label key={k}>{fields[k]}{['claim','evidence','limits'].includes(k)?<textarea value={draft[k]} onChange={e=>set({...draft,[k]:e.target.value})}/>:<input required={k==='title'} list={k==='collection'?'groups':undefined} value={draft[k]} onChange={e=>set({...draft,[k]:e.target.value})}/>}</label>)}</div>
 <datalist id="groups">{groups.map(g=><option key={g}>{g}</option>)}</datalist>
 <label>Reading progress · {draft.progress}%<input type="range" value={draft.progress} onChange={e=>set({...draft,progress:+e.target.value})}/></label>
 <p role="alert">{err}</p><div className="actions"><button className="primary">Save paper</button><button type="button" onClick={()=>set(undefined)}>Cancel</button>{draft.id&&<button className="coral" type="button" onClick={()=>{if(confirm('Remove this paper and its evidence notes?'))save(all.filter(r=>r.id!==draft.id))}}>Delete paper</button>}</div></form>
 return <section><div className="actions"><button className="primary" onClick={()=>set(empty)}><Plus/>Add paper</button><select style={{width:'min(100%,260px)'}} value={filter} onChange={e=>by(e.target.value)} aria-label="Collection"><option value="">All collections</option>{groups.map(g=><option key={g}>{g}</option>)}</select></div>
 {!visible.length&&<div className="panel"><LibraryBig/><h3>{all.length?'No matching papers':'Build your own reading list'}</h3><p>{all.length?'Try another collection or keyword.':'Add a paper by title and link. Keep the claim, evidence and unanswered questions together.'}</p></div>}
 {visible.map(r=><article className="list" key={r.id}><small>{r.collection||'Unfiled'} · {r.tags} · {r.progress}% read</small><h3>{r.title}</h3><small>{r.authors}</small><progress aria-label="Reading progress" value={r.progress} max="100"/>
 {(['claim','evidence','limits'] as const).map(k=>r[k]&&<p key={k}><b>{fields[k]}</b><br/>{r[k]}</p>)}<div className="actions mt-5">{r.source&&<a className="btn" href={link(r.source)} target="_blank" rel="noreferrer"><BookOpen/>Read source</a>}<button onClick={()=>set(r)}><Pencil/>Edit notes and progress</button><button className="text" onClick={()=>save(all.map(v=>v===r?{...r,progress:r.progress===100?0:100}:v))}>{r.progress===100?'Mark unread':'Complete'}</button></div></article>)}</section>
}
