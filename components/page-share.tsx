'use client';
import {useState} from 'react';
import {Share2} from 'lucide-react';
import {content} from '@/lib/content';
import type {Lang} from '@/lib/i18n';
// Shares the current page (question page, card page, etc.) without any reading-result hash.
export default function PageShare({lang}:{lang:Lang}){
 const [status,setStatus]=useState('');const T=content(lang).ui.share;
 async function share(){
  const url=new URL(window.location.href);url.hash='';const href=url.toString();setStatus('');
  if(navigator.share){try{await navigator.share({title:document.title,url:href});return}catch(error){if(error instanceof Error&&error.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(href);setStatus(T.pageCopied)}catch{window.prompt(T.copyPrompt,href)}
 }
 return <span className="page-share"><button type="button" className="page-share-btn" onClick={share} aria-label={T.pageAria}><Share2 size={16} aria-hidden="true"/>{T.page}</button><span className="page-share-status" role="status">{status}</span></span>
}
