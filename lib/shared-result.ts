import {cards} from './tarot';
import {localizedPath,type Lang} from './i18n';
import {resolveQuestion} from './questions';
export type SharedReading={v:1;q:string;cards:[number,boolean][];oracle:number;message:number};
const CLARIFIERS=12,MESSAGES=30;
export function parseSharedReading(hash:string):SharedReading|null {
 try{
  if(!hash.startsWith('#result=')||hash.length>1200)return null;
  const data=JSON.parse(decodeURIComponent(hash.slice(8)));
  const meta=data?.v===1&&typeof data.q==='string'?resolveQuestion(data.q):null;
  if(!meta)return null;
  if(!Array.isArray(data.cards)||data.cards.length!==meta.count)return null;
  if(!data.cards.every((c:unknown)=>Array.isArray(c)&&c.length===2&&Number.isInteger(c[0])&&c[0]>=0&&c[0]<cards.length&&typeof c[1]==='boolean'))return null;
  if(new Set(data.cards.map((c:[number,boolean])=>c[0])).size!==data.cards.length)return null;
  if(!Number.isInteger(data.oracle)||data.oracle<0||data.oracle>=CLARIFIERS||!Number.isInteger(data.message)||data.message<0||data.message>=MESSAGES)return null;
  return {...data,q:meta.id};
 }catch{return null}
}
// The result link lives on the question page in the reader's language: /ja/reading/confess#result=…
export function readingUrl(origin:string,lang:Lang,data:SharedReading){return `${origin}${localizedPath(lang,`/reading/${data.q}`)}#result=${encodeURIComponent(JSON.stringify(data))}`}
