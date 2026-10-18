'use client';
import ShareResult from '@/components/share-result';
import {useState,useEffect} from 'react';
import {shuffled} from '@/lib/tarot';
import {Header,Footer} from '@/components/site-shell';
import {content} from '@/lib/content';
import {localizedPath,splitLocalePath,type Lang} from '@/lib/i18n';
const COUNT=30;
const today=()=>{const now=new Date();return `${now.getFullYear()}-${now.getMonth()+1}-${now.getDate()}`};
export default function Cookie({lang:initialLang}:{lang:Lang}){
 const [lang,setLang]=useState(initialLang);const C=content(lang);const K=C.ui.cookie;
 const [message,setMessage]=useState<number|null>(null);const [ready,setReady]=useState(false);const [cookies,setCookies]=useState<number[]>([]);
 useEffect(()=>{const shared=new URLSearchParams(window.location.hash.slice(1)).get('cookie');const sharedIndex=shared!==null&&/^\d+$/.test(shared)?Number(shared):-1;if(sharedIndex>=0&&sharedIndex<COUNT){setMessage(sharedIndex);setReady(true);return}try{const saved=JSON.parse(localStorage.getItem('untold-cookie')??'null');if(saved?.date===today()&&Number.isInteger(saved.index)&&saved.index>=0&&saved.index<COUNT)setMessage(saved.index)}catch{}setCookies(shuffled(Array.from({length:COUNT},(_,i)=>i)).slice(0,6));setReady(true)},[]);
 function open(index:number){setMessage(index);try{localStorage.setItem('untold-cookie',JSON.stringify({date:today(),index}))}catch{}}
 // Switching language keeps the opened cookie: same message number, new language, same page.
 function switchLanguage(next:Lang){setLang(next);const url=new URL(window.location.href);url.pathname=localizedPath(next,splitLocalePath(url.pathname).path);window.history.replaceState(window.history.state,'',url);document.title=content(next).meta.cookie.title}
 return <><Header lang={lang} onLanguage={switchLanguage}/><main className="room cookie-room"><div className="room-heading"><span className="eyebrow">{K.eyebrow}</span><h1>{K.title}</h1><p>{K.intro}</p></div><section className="reading-table cookie-panel">{message===null?<div className="cookie-choices">{cookies.map((index,i)=><button className="cookie-choice" key={i} disabled={!ready} onClick={()=>open(index)} aria-label={K.open(i+1)}><span aria-hidden="true">🥠</span><small>{K.cookie(i+1)}</small></button>)}</div>:<><h2 className="message-text" aria-live="polite">“{C.cookies[message]}”</h2><p>{K.today}</p><ShareResult lang={lang} title={K.shareTitle} getUrl={()=>`${window.location.origin}${localizedPath(lang,'/fortune-cookie')}#cookie=${message}`}/><a href={localizedPath(lang,'/')}>{K.back}</a></>}</section><p className="result-note">{K.note}</p></main><Footer lang={lang}/></>;
}
