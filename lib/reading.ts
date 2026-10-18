// One reading API for every language: question texts from the content pack, interpretation from the engine pack.
// Draws carry the base card (lib/tarot.ts); the reader swaps in the language's card name and meanings.
import type {Draw} from './tarot';
import type {SiteContent} from './content/types';
import type {EnginePack} from './engine/types';
import {makeEngine} from './engine/core';
import {isTiming,timingReading} from './timing';
import {PICKER} from './questions';
import {localCard,scenarioFor,type Scenario} from './localize';
export type {Scenario};
export type Reader=ReturnType<typeof makeReader>;

export function makeReader(C:SiteContent,P:EnginePack){
 const E=makeEngine(P);
 const local=(d:Draw):Draw=>({...d,card:localCard(C,d.card)});
 const getScenario=(id:string)=>scenarioFor(C,id);
 const scenarioList=()=>PICKER.map(q=>getScenario(q.id)!);
 const timing=(d:Draw,id:string)=>isTiming(id)?timingReading(local(d),id,C.timing,P):null;
 function detailedReading(d:Draw,q:Scenario,i:number,all:Draw[]){
  const r=timing(d,q.id);const S=C.ui.sections;
  if(r)return [{title:S.answer,text:r.answer},{title:S.timing,text:`${r.speed} · ${r.window}`},{title:S.why,text:r.reason},{title:S.variable,text:r.variable},{title:S.advice,text:r.action}];
  return E.cardSections(all.map(local),q.id,i);
 }
 function readingConclusion(ds:Draw[],q:Scenario){
  if(ds.length===0)return '';
  const r=timing(ds[0],q.id);if(r)return r.answer;
  return E.answer(ds.map(local),q.id);
 }
 // What the result screen shows under "the cards together": lead paragraph, timing/condition body and the next step.
 function readingSummary(ds:Draw[],q:Scenario){
  const r=timing(ds[0],q.id);if(r)return {answer:r.answer,lead:r.variable,body:'',action:q.prompt};
  const s=E.summary(ds.map(local),q.id);return {answer:s.answer,lead:s.lead,body:s.body,action:s.action};
 }
 // Short verdict label for the answer heading; empty when the question has none.
 const readingLabel=(ds:Draw[],q:Scenario)=>isTiming(q.id)?'':E.label(ds.map(local),q.id);
 // Two Message Deck lines speak about an ex; other situations get a gentler version.
 const matchingMessage=(id:number,q:Scenario)=>q.situation==='breakup'?C.messages[id]:id===9?C.softMessages[9]:id===19?C.softMessages[19]:C.messages[id];
 return {lang:C.lang,content:C,local,getScenario,scenarioList,timing,detailedReading,readingConclusion,readingSummary,readingLabel,matchingMessage};
}
