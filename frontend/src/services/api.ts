// Real API client for the Spring Boot backend (Vite proxies /api to localhost:8080).
import {Ticket,User,Status} from '../types';
const call=async<T>(path:string,method='GET',body?:unknown):Promise<T>=>{
const tk=localStorage.getItem('rx_token');
const r=await fetch('/api'+path,{method,headers:{'Content-Type':'application/json',...(tk?{Authorization:`Bearer ${tk}`}:{})},body:body===undefined?undefined:JSON.stringify(body)});
if(r.status===401&&!path.startsWith('/auth')){localStorage.clear();location.href='/login'}
const text=await r.text();const data=text?JSON.parse(text):undefined;
if(!r.ok)throw new Error(data?.message||'Request failed');return data as T};
const saveAuth=(r:{token:string;user:User})=>{localStorage.setItem('rx_token',r.token);return r.user};
export const api={
login:async(email:string,password:string)=>saveAuth(await call('/auth/login','POST',{email,password})),
register:async(d:{name:string;email:string;department:string;password:string})=>saveAuth(await call('/auth/register','POST',d)),
users:()=>call<User[]>('/users'),
tickets:()=>call<Ticket[]>('/tickets'),
ticket:(id:string)=>call<Ticket>('/tickets/'+id),
createTicket:(d:Pick<Ticket,'title'|'description'|'category'|'priority'|'department'>,_requester?:string)=>call<Ticket>('/tickets','POST',d),
setStatus:(id:string,status:Status,_by?:string)=>call<Ticket>(`/tickets/${id}/status`,'PATCH',{status}),
assign:(id:string,agentId:string,_by?:string)=>call<Ticket>(`/tickets/${id}/assign`,'POST',{agentId:Number(agentId)}),
addComment:(id:string,_user:string,message:string)=>call<Ticket>(`/tickets/${id}/comments`,'POST',{message}),
departments:()=>call<{name:string;head:string}[]>('/departments'),
categories:()=>call<{name:string;description:string}[]>('/categories'),
sla:()=>call<any[]>('/sla'),
audit:()=>call<{time:string;user:string;action:string}[]>('/audit'),
notifications:()=>call<{id:number;message:string;at:string;read:boolean}[]>('/notifications'),
addUser:(r:any)=>call('/users','POST',r),addDepartment:(r:any)=>call('/departments','POST',r),addCategory:(r:any)=>call('/categories','POST',r)};
