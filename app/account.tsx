import {useState} from 'react'
import type {Data, Store} from './shell'
import {validate} from './records'
import {Cloud, UserRound} from 'lucide-react'
const url=process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/,'')
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()
type Session={access_token:string,user:{email:string,id:string},expires_in:number}
export function Account({store}:{store:Store}){
 const [session,login]=useState<Session>(),[busy,lock]=useState(false),[status,say]=useState(''),[signup,mode]=useState(false)
 const [cloud,show]=useState<{payload:Data,revision:string,updated_at:string}|null>()
 async function api(path:string,method:string,body?:unknown,token?:string){
  if(!url||!key||!key.startsWith('sb_publishable_'))throw Error('Account access needs the Supabase project configuration.')
  const res=await fetch(url+path,{method,cache:'no-store',headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),Prefer:'return=representation'},body:body?JSON.stringify(body):undefined})
  const json=await res.json().catch(()=>null)
  if(!res.ok){
   if(res.status===401&&token){login(undefined);show(undefined);throw Error('Session expired. Sign in again.')}
   if(res.status===409)throw Error('A newer copy exists. Refresh the cloud copy first.')
   if(path.startsWith('/rest'))throw Error('Cloud storage unavailable. Check the workspace migration and account permissions. Your local copy is safe.')
   throw Error(json?.msg||json?.message||'Sign-in failed. Check your email and password.')
  }
  return json
 }
 async function task(work:()=>Promise<void>){lock(true);say('Connecting…');try{await work()}catch(e){say(e instanceof Error?e.message:'Please try again.')}finally{lock(false)}}
 async function read(s:Session){
  const rows=await api('/rest/v1/frontier_workspaces?owner_id=eq.'+s.user.id+'&select=payload,revision,updated_at','GET',undefined,s.access_token)
  if(rows[0])validate(rows[0].payload)
  show(rows[0]||null);say(rows[0]?'Cloud copy available. Review the counts before restoring.':'No cloud copy yet.')
 }
 async function upload(){
  if(!session||cloud===undefined)return
  if(!confirm('Save this browser’s workspace to '+session.user.email+'? This replaces the previous cloud copy.'))return
  const next={payload:store.data,revision:crypto.randomUUID(),updated_at:new Date().toISOString()}
  const rows=await api('/rest/v1/frontier_workspaces'+(cloud?'?owner_id=eq.'+session.user.id+'&revision=eq.'+cloud.revision:''),cloud?'PATCH':'POST',next,session.access_token)
  if(!rows?.length)throw Error('The cloud copy changed. Refresh before saving.')
  show(rows[0]);say('Saved to your account.')
 }
 return <div className="wrap article reading"><div className="eyebrow"><Cloud/>Account</div><h1>Your research, across devices</h1>
 <p>Work locally or sign in to transfer a private copy. Saving and restoring are manual. This browser keeps its local workspace after sign-out.</p>
 <section className="panel">{!session?<form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);void task(async()=>{
  const s=await api(signup?'/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin):'/auth/v1/token?grant_type=password','POST',{email:f.get('email'),password:f.get('password')})
  if(!s?.access_token){mode(false);say('Check your inbox to confirm your email, then sign in here.');return}
  login(s);await read(s)
 })}}>
 <h2>{signup?'Create account':'Sign in'}</h2><label>Email<input required name="email" autoComplete="email" type="email"/></label><label>Password<input type="password" name="password" required minLength={signup?8:1} autoComplete={signup?'new-password':'current-password'}/></label>
 <div className="actions"><button disabled={busy} className="primary"><UserRound/>{signup?'Create account':'Sign in'}</button><button type="button" disabled={busy} onClick={()=>{mode(!signup);say('')}}>{signup?'Use existing account':'Create account'}</button></div></form>:<>
 <strong>{session.user.email}</strong>
 {cloud&&<p>Cloud copy from {new Date(cloud.updated_at).toLocaleString()} · {cloud.payload.saved.length} bookmarks · {cloud.payload.records?.length||0} personal papers · {cloud.payload.questions.length} questions</p>}
 <div className="actions"><button className="primary" disabled={busy||cloud===undefined} onClick={()=>task(upload)}>Save to cloud</button><button disabled={busy} className="btn" onClick={()=>task(()=>read(session))}>Refresh</button>
 {cloud&&<button className="btn" disabled={busy} onClick={()=>{if(confirm('Replace the local workspace with this cloud copy? Export a local backup first to keep both.')){store.update(validate(cloud.payload));say('Cloud copy loaded into this browser.')}}}>Restore to browser</button>}
 <button disabled={busy} onClick={()=>task(async()=>{login(undefined);show(undefined);await api('/auth/v1/logout?scope=local','POST',undefined,session.access_token);say('Signed out.')})}>Sign out</button></div></>}
 <p role="status" className="amber">{status}</p></section><a className="text" href="#workspace">Open local workspace</a></div>
}
