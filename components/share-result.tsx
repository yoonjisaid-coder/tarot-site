'use client';
import {useState} from 'react';
import {Share2} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {content} from '@/lib/content';
import type {Lang} from '@/lib/i18n';
// One CTA: native share sheet where supported, otherwise copy the same result URL.
export default function ShareResult({lang,title,getUrl}:{lang:Lang;title:string;getUrl:()=>string}) {
 const [status,setStatus]=useState('');const [manual,setManual]=useState('');const T=content(lang).ui.share;
 async function share(){
  const url=getUrl();setStatus('');setManual('');
  if(navigator.share){try{await navigator.share({title:`UNTOLD · ${title}`,url});return}catch(error){if(error instanceof Error&&error.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);setStatus(T.resultCopied)}catch{setManual(url);setStatus(T.resultManual)}
 }
 return <div className="share-result"><Button className="secondary-btn" onClick={share}><Share2 size={18}/>{T.result}</Button><p role="status">{status}</p>{manual&&<input aria-label={T.resultLinkAria} readOnly value={manual} onFocus={e=>e.currentTarget.select()}/>}</div>;
}
