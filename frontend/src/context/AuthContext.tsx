import {createContext,useContext,useState,ReactNode} from 'react';
import {User} from '../types';import {api} from '../services/api';
interface Ctx{user:User|null;login:(e:string,p:string)=>Promise<void>;register:(d:{name:string;email:string;department:string;password:string})=>Promise<void>;logout:()=>void}
const C=createContext<Ctx>(null!);
export const useAuth=()=>useContext(C);
export function AuthProvider({children}:{children:ReactNode}){
const [user,setUser]=useState<User|null>(()=>JSON.parse(localStorage.getItem('rx_user')||'null'));
const save=(u:User|null)=>{setUser(u);if(u)localStorage.setItem('rx_user',JSON.stringify(u));else{localStorage.removeItem('rx_user');localStorage.removeItem('rx_token')}};
return <C.Provider value={{user,login:async(e,p)=>save(await api.login(e,p)),register:async d=>save(await api.register(d)),logout:()=>save(null)}}>{children}</C.Provider>}
