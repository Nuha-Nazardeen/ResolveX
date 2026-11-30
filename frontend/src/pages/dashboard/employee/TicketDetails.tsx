import {useState} from 'react';import {useParams} from 'react-router-dom';import {useMutation,useQuery,useQueryClient} from '@tanstack/react-query';
import {api} from '../../../services/api';import {useAuth} from '../../../context/AuthContext';import {Badge,Loading,PageHeader} from '../../../components/common/ui';
export default function TicketDetails(){
const {id}=useParams();const {user}=useAuth();const qc=useQueryClient();const [msg,setMsg]=useState('');const [agent,setAgent]=useState('');
const {data:t}=useQuery({queryKey:['ticket',id],queryFn:()=>api.ticket(id!)});const {data:users=[]}=useQuery({queryKey:['users'],queryFn:api.users});
const done={onSuccess:()=>qc.invalidateQueries()};
const status=useMutation({mutationFn:(s:any)=>api.setStatus(id!,s,user!.name),...done});
const assign=useMutation({mutationFn:()=>api.assign(id!,agent,user!.name),...done});
const comment=useMutation({mutationFn:()=>api.addComment(id!,user!.name,msg),onSuccess:()=>{setMsg('');qc.invalidateQueries()}});
if(!t)return <Loading/>;const staff=user!.role!=='EMPLOYEE';const isAdmin=user!.role==='ADMIN';
const canAssign=isAdmin&&t.status==='OPEN',canStart=staff&&t.status==='ASSIGNED',canResolve=staff&&t.status==='IN_PROGRESS',canClose=!staff&&t.status==='RESOLVED';
return <><PageHeader title={`${t.id} · ${t.title}`} sub={`Raised by ${t.requester} on ${t.createdAt}`} action={<div className="flex gap-2"><Badge v={t.priority}/><Badge v={t.status}/></div>}/>
<div className="grid gap-6 lg:grid-cols-3"><div className="space-y-6 lg:col-span-2">
<div className="card"><h2 className="mb-2 font-bold">Description</h2><p className="text-sm text-slate-700">{t.description}</p><dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3"><div><dt className="text-slate-500">Category</dt><dd className="font-semibold">{t.category}</dd></div><div><dt className="text-slate-500">Department</dt><dd className="font-semibold">{t.department}</dd></div><div><dt className="text-slate-500">Assigned agent</dt><dd className="font-semibold">{t.agent||'Not assigned'}</dd></div></dl></div>
<div className="card"><h2 className="mb-3 font-bold">Comments</h2>{t.comments.length===0&&<p className="text-sm text-slate-500">No comments yet. Start the conversation below.</p>}
<ul className="space-y-3">{t.comments.map(c=><li key={c.id} className="rounded-lg bg-slate-50 p-3 text-sm"><p className="font-semibold">{c.user} <span className="font-normal text-slate-500">· {c.at}</span></p><p>{c.message}</p></li>)}</ul>
<form className="mt-4 flex gap-2" onSubmit={e=>{e.preventDefault();if(msg.trim())comment.mutate()}}><input className="input" placeholder="Write a comment" value={msg} onChange={e=>setMsg(e.target.value)}/><button className="btn-primary">Send</button></form></div></div>
<div className="space-y-6"><div className="card"><h2 className="mb-3 font-bold">Actions</h2><div className="space-y-3">
{canAssign&&<><select className="input" value={agent} onChange={e=>setAgent(e.target.value)}><option value="">Select agent</option>{users.filter(u=>u.role==='AGENT').map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select><button className="btn-primary w-full" disabled={!agent} onClick={()=>assign.mutate()}>Assign agent</button></>}
{canStart&&<button className="btn-primary w-full" onClick={()=>status.mutate('IN_PROGRESS')}>Start work</button>}
{canResolve&&<button className="btn-primary w-full" onClick={()=>status.mutate('RESOLVED')}>Mark as resolved</button>}
{canClose&&<><button className="btn-primary w-full" onClick={()=>status.mutate('CLOSED')}>Confirm and close</button><button className="btn-ghost w-full" onClick={()=>status.mutate('IN_PROGRESS')}>Reopen</button></>}
{!(canAssign||canStart||canResolve||canClose)&&<p className="text-sm text-slate-500">No actions available at this stage.</p>}</div></div>
<div className="card"><h2 className="mb-3 font-bold">History</h2><ol className="space-y-3 border-l-2 border-brand-100 pl-4">{t.history.map((h,i)=><li key={i} className="text-sm"><Badge v={h.status}/><p className="mt-1 text-xs text-slate-500">{h.at} · {h.by}</p></li>)}</ol></div></div></div></>}
