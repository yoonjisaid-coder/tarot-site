'use client';
import {useEffect,useId} from 'react';
import {Sparkles,House,Languages} from 'lucide-react';
import PageShare from './page-share';
import {LANGS,LANG_NAME,localizedPath,splitLocalePath,type Lang} from '@/lib/i18n';
import {content} from '@/lib/content';

// Native select: keyboard and screen-reader friendly, and it fits a narrow phone header.
// Without onLanguage it opens the same page in the chosen language (keeping a #result= share hash);
// pages that hold in-progress state (the reading room) pass onLanguage and switch in place.
export function LanguageSelect({lang,onLanguage}:{lang:Lang;onLanguage?:(lang:Lang)=>void}){
 const id=useId();const label=content(lang).ui.language.label;
 function change(next:Lang){
  if(next===lang)return;
  if(onLanguage){onLanguage(next);return}
  const {path}=splitLocalePath(window.location.pathname);
  window.location.assign(localizedPath(next,path)+window.location.hash);
 }
 return <div className="language-switch"><Languages size={16} aria-hidden="true"/><label className="sr-only" htmlFor={id}>{label}</label><select id={id} className="language-select" value={lang} onChange={e=>change(e.target.value as Lang)}>{LANGS.map(l=><option key={l} value={l} lang={l}>{LANG_NAME[l]}</option>)}</select></div>;
}

export function Header({lang,onLanguage}:{lang:Lang;onLanguage?:(lang:Lang)=>void}){
 const U=content(lang).ui;const link=(p:string)=>localizedPath(lang,p);
 useEffect(()=>{document.documentElement.lang=lang},[lang]);
 return <header><a className="brand" href={link('/')} aria-label={U.nav.brand}><Sparkles size={25}/>untold<span className="brand-period">.</span></a><nav aria-label={U.nav.menu}><a className="home-nav-link" href={link('/')}><House size={16} aria-hidden="true"/>{U.nav.home}</a><a href={link('/card-meanings')}>{U.nav.cards}</a><a href={link('/about')}>{U.nav.about}</a></nav><PageShare lang={lang}/><LanguageSelect lang={lang} onLanguage={onLanguage}/></header>;
}
export function Footer({lang}:{lang:Lang}){
 const U=content(lang).ui;
 return <footer><span>untold. &nbsp; {U.footer.tagline}</span><div><a href={localizedPath(lang,'/about')}>{U.footer.about}</a><a href={localizedPath(lang,'/privacy')}>{U.footer.privacy}</a><span>© {new Date().getFullYear()} Untold</span></div></footer>;
}
