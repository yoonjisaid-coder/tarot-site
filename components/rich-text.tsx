import type {ReactNode} from 'react';
import type {Block} from '@/lib/content/types';
import {localizedPath,type Lang} from '@/lib/i18n';

// Inline links in content copy: [text](href). Site paths get the page language's prefix; other links open in a new tab.
export function Inline({text,lang}:{text:string;lang:Lang}){
 const parts:ReactNode[]=[];const re=/\[([^\]]+)\]\(([^)]+)\)/g;let last=0;let m:RegExpExecArray|null;
 while((m=re.exec(text))){
  if(m.index>last)parts.push(text.slice(last,m.index));
  const href=m[2];
  parts.push(href.startsWith('/')?<a key={m.index} href={localizedPath(lang,href)}>{m[1]}</a>:<a key={m.index} href={href} target="_blank" rel="noreferrer">{m[1]}</a>);
  last=m.index+m[0].length;
 }
 if(last<text.length)parts.push(text.slice(last));
 return <>{parts}</>;
}
export function Blocks({blocks,lang}:{blocks:Block[];lang:Lang}){
 return <>{blocks.map((b,i)=>b.h2?<h2 key={i}>{b.h2}</h2>:<p key={i}><Inline text={b.p??''} lang={lang}/></p>)}</>;
}
