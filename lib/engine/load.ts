// Loads one language's engine pack on demand, so a visitor downloads only the interpretation text they read.
import type {Lang} from '../i18n';
import type {EnginePack} from './types';
import {content} from '../content';
import {makeReader,type Reader} from '../reading';
const PACKS:Partial<Record<Lang,()=>Promise<EnginePack>>>={
 en:()=>import('./en').then(m=>m.en),
 ko:()=>import('./ko').then(m=>m.ko),
 ja:()=>import('./ja').then(m=>m.ja),
 es:()=>import('./es').then(m=>m.es),
 'pt-BR':()=>import('./pt').then(m=>m.pt),
 de:()=>import('./de').then(m=>m.de),
};
const cache=new Map<Lang,Promise<Reader>>();
export function loadReader(lang:Lang):Promise<Reader>{
 let p=cache.get(lang);
 if(!p){p=(PACKS[lang]??PACKS.en!)().then(pack=>makeReader(content(lang),pack));cache.set(lang,p)}
 return p;
}
