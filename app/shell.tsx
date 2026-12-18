"use client"
import {useState,useEffect,useRef} from "react"
import {Search,Menu,X,Compass,BookOpen,Bookmark,Network,LayoutGrid,AudioLines,Clock3,NotebookPen,Check,Plus,Trash2,Pencil,Pause,Play} from "lucide-react"
import {topics,papers,brand,cases} from "./content"
import {Account} from "./account"
import {validate,type RecordItem} from "./records"
import {Guide,Policy,Workspace} from "./views"
export type Decision={choice:string,reason:string,priorities:number[]}
export type Data={records?:RecordItem[],saved:number[],queue:number[],progress:Record<number,number>,notes:string[],questions:string[],paperNotes?:Record<number,string>,decision?:Decision}
export type Store={data:Data,update:(patch:Partial<Data>)=>void,saveQ:(s:string)=>void}
const initial:Data={saved:[],queue:[],progress:{},notes:[],questions:[]}
export const match=(s:string,q:string)=>s.toLowerCase().includes(q.trim().toLowerCase())
function Logo(){return <a className="logo" href="#home"><svg width="39" height="39" viewBox="0 0 40 40" fill="none" aria-hidden><g transform="rotate(32 20 20)" stroke="currentColor" strokeWidth="1.6">{[5,11,16].map(r=><ellipse key={r} cx="20" cy="20" rx={r} ry="18"/>)}</g></svg>{brand}</a>}
export default function App(){
const [route,setRoute]=useState("home"),[menu,toggle]=useState(false),[query,search]=useState(""),[data,set]=useState(initial),[warning,warn]=useState(false)
const dialog=useRef<HTMLDialogElement>(null)
useEffect(()=>{
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) navigator.serviceWorker.register('/sw.js').catch(()=>{})
try{set(validate(JSON.parse(localStorage.getItem("fi-v1")||"null")||initial))}catch{warn(true)}
function navigate(){const path=location.hash.slice(1)||'home';setRoute(path);toggle(false);dialog.current?.close();requestAnimationFrame(()=>{document.querySelector('main')?.focus({preventScroll:true});window.scrollTo(0,0)})}
function keys(e:KeyboardEvent){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialog.current?.showModal()}if(e.key==='Escape')toggle(false)}
navigate();window.addEventListener('hashchange',navigate);window.addEventListener('keydown',keys);return()=>{window.removeEventListener('hashchange',navigate);window.removeEventListener('keydown',keys)}
},[])
function update(p:Partial<Data>){let next={...data,...p};set(next);try{localStorage.setItem("fi-v1",JSON.stringify(next))}catch{warn(true)}}
const store={data,update,saveQ:(s:string)=>{if(!data.questions.includes(s))update({questions:[s,...data.questions]})}}
const [page,num]=route.split('/'), n=Number(num)||0
const results=[...topics.map((t,i)=>[t[0],'topic/'+i,t[1]]),...papers.map((p,i)=>[p[0],'paper/'+i,p[1]]),['Account and cloud copies','account','Sign in or transfer a workspace'],['Personal papers','workspace/personal','Collections and evidence notes'],['Modified mosquitoes and dengue','policy','Policy case'],['Research workspace','workspace','Saved papers, notes and questions']].filter(x=>match(x.join(' '),query))
return <>
<header><div className="wrap flex items-center justify-between"><Logo/><nav className={menu?'open':''} onClick={()=>toggle(false)}>{[['home','Home'],['observatory','Observatory'],['workspace','Workspace'],['policy','Policy lab'],['account','Account']].map(([key,label])=><a key={key} aria-current={(page==='topic'?'observatory':page==='paper'?'workspace':page)===key?'page':undefined} href={'#'+key}>{label}</a>)}</nav>
<div className="flex items-center gap-3"><button className="search" aria-label="Search index" onClick={()=>{search('');dialog.current?.showModal()}}><Search size={18}/><span>Search</span><kbd>Ctrl K</kbd></button><button aria-label="Menu" aria-expanded={menu} className="hamb" onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div></div></header>
<dialog ref={dialog} aria-label="Search index"><div className="row"><input autoFocus placeholder="Search topics and papers" aria-label="Search topics and papers" value={query} onChange={e=>search(e.target.value)}/><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>{results.map(([s,h,d])=><a key={h} className="list" href={'#'+h} onClick={()=>dialog.current?.close()}>{s}<small>{d}</small></a>)}{!results.length&&<p>Try “genome” or “energy”.</p>}</dialog>
{warning&&<p role="alert">Browser storage unavailable. Changes may last only for this session.</p>}
<main tabIndex={-1} key={route}>
{page==='account'?<Account store={store}/>:page==='workspace'||page==='paper'?<Workspace {...store} personal={num==='personal'} paper={page==='paper'&&papers[n]?n:undefined}/>:page==='topic'&&topics[n]?<Guide {...store} i={n}/>:page==='policy'?<Policy {...store}/>:<>
{page!=='observatory'&&<section className="hero"><Film/><div className="wrap relative"><div className="eyebrow"><i/> Science observatory</div>
<h1>Understand the<br/>science shaping<br/><em>tomorrow.</em></h1>
<p>Explore emerging fields, examine the evidence and<br className="wide"/> weigh the choices that shape our future.</p>
<div className="actions"><a href="#observatory" className="primary"><Compass/>Explore the observatory</a><a className="btn" href="#workspace"><BookOpen/>Open research workspace</a></div>
<aside className="signal"><a href="#paper/0"><img alt="" src="/0.webp"/><div><small className="eyebrow"><AudioLines size={17}/>Featured signal</small>CRISPR and the future of<br/>sickle cell treatment</div></a><Save {...store} i={0}/></aside></div></section>}
<div className="wrap"><Topics full={page==='observatory'}/>
<section className="split panel"><div><div className="eyebrow"><NotebookPen/>Workspace</div><h2>Pick up your research</h2><p>{data.saved.length} saved · {data.queue.length} in queue · {data.questions.length} questions</p><a href="#workspace" className="btn">Open research workspace</a></div><div><small>{data.queue.length?'Next in your queue':'Sample reading'} · 15 minutes</small><Paper i={data.queue.find(i=>data.progress[i]!==100)??Math.max(0,papers.findIndex((_,i)=>data.progress[i]!==100))} {...store}/></div></section>
<section className="closing"><h2>Would you approve a mosquito release?</h2><p>Consider the evidence and make a case for your decision.</p><a className="primary" href="#policy">Enter the policy lab</a></section></div></>}
</main><footer className="wrap row"><Logo/><small><a href="#account">Account and cloud copies</a> · <a href="#workspace/personal">My papers</a></small></footer></>}
function Topics({full}:{full:boolean}){const [links,set]=useState(false),[selected,select]=useState(0)
return <section className="topics"><div className="row">{full?<h1>Observatory</h1>:<h2>Explore by topic</h2>}<div className="switch"><button aria-label="Topics" aria-pressed={!links} onClick={()=>set(false)}><LayoutGrid/>Topics</button><button aria-pressed={links} onClick={()=>set(true)}><Network/>Connections</button></div></div>
{links?<div className="connection-view"><div className="connection-menu" aria-label="Choose a topic to explore its connection">{topics.map(([name],i)=><button key={name} className="connection-choice" aria-pressed={selected===i} onClick={()=>select(i)}>{name}</button>)}</div><article className="connection-detail"><div className="eyebrow">A connection to explore</div><h3>{topics[selected][0]} <Network aria-label="connects with"/> {topics[topics[selected][6]][0]}</h3><p>{topics[selected][5]}</p><div className="actions"><a className="btn" href={'#topic/'+selected}>Explore {topics[selected][0]}</a><a className="btn" href={'#topic/'+topics[selected][6]}>Explore {topics[topics[selected][6]][0]}</a></div></article></div>:<div className="tiles">{topics.map(([name,q],i)=><a href={'#topic/'+i} key={i}><img src={'/'+i+'.webp'} alt=""/><strong>{name}</strong>{full&&<p>{q}</p>}</a>)}</div>}</section>}
export function Save({i,data,update}:Store&{i:number}){let on=data.saved.includes(i)
return <button aria-label={on?'Unsave paper':'Save paper'} title={on?'Unsave paper':'Save paper'} aria-pressed={on} onClick={()=>update({saved:on?data.saved.filter(x=>x!==i):[i,...data.saved]})}><Bookmark fill={on?'currentColor':'none'}/></button>}
export function Paper(props:Store&{i:number}){const {i,data,update}=props,p=papers[i],on=data.queue.includes(i)
return <article className="list"><div className="row"><a href={'#paper/'+i}>{p[0]}</a><Save {...props}/></div><small>{p[1]} · {data.progress[i]||0}% read</small><button className="text" onClick={()=>update({queue:on?data.queue.filter(x=>x!==i):[...data.queue,i]})}>{on?'Remove from queue':'Add to queue'}</button></article>}
function Film(){
 const ref=useRef<HTMLVideoElement>(null),[playing,set]=useState(false),[failed,fail]=useState(false)
 useEffect(()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)ref.current?.play().catch(()=>{})},[])
 return <><video className="film" aria-label="Illustrative rotating DNA double helix" ref={ref} muted playsInline loop preload="none" poster="/helix.webp" src="/dna.webm" onPlay={()=>set(true)} onPause={()=>set(false)} onError={()=>fail(true)}/>{!failed&&<button className="control" aria-label={playing?"Pause animation":"Play animation"} onClick={()=>playing?ref.current?.pause():ref.current?.play()}>{playing?<Pause/>:<Play/>}</button>}</>
}


