// Wraps every sentence builder of a language pack so a slot filled with an article-led phrase still reads
// correctly, e.g. Spanish "de el" → "del", Portuguese "de a" → "da".
import type {Templates} from './types';
type Fn=(...args:never[])=>unknown;
function wrap<T>(value:T,fix:(s:string)=>string):T{
 if(typeof value==='function'){const f=value as unknown as Fn;return ((...args:never[])=>{const r=f(...args);return typeof r==='string'?fix(r):r}) as unknown as T}
 if(typeof value==='string')return fix(value) as unknown as T;
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,wrap(v,fix)])) as T;
 return value;
}
export const withContractions=(t:Templates,fix:(s:string)=>string):Templates=>wrap(t,fix);
// Spanish: de el → del, a el → al (also before card names such as "El Loco").
export const esContract=(s:string)=>s.replace(/\b(de|a) (el|El) /g,(_,p:string)=>(p==='de'?'del':'al')+' ');
// Portuguese: de/em + o, a, os, as → do, da, dos, das / no, na, nos, nas (also before "O Louco", "A Lua").
export const ptContract=(s:string)=>s.replace(/\b(de|em) (o|a|os|as|O|A|Os|As) /g,(_,p:string,art:string)=>(p==='de'?'d':'n')+art.toLowerCase()+' ');
