// Question-first reading engine, language-independent part.
// Chain: card semantic core → position role → question type → situation. The question may apply a card,
// never overwrite it: every card's own core appears in its evidence, obstacle and advice.
// Verdict, card evidence, synthesis and action come from the same analysis so they point the same way.
// The language pack (lib/engine/<lang>.ts) only turns these decisions into sentences.
import type {Draw} from '../tarot';
import {CORES} from '../card-cores';
import {SHAPES} from './shape';
import type {Cls,TypeKey,Level,EnginePack,CardText,Confidence} from './types';

const BASE:Record<Cls,number>={ACT:2,WARM:2,PAST:1,WAIT:0,FOG:-1,CONFLICT:-2,END:-2,BUILD:1,HEAL:1,BIND:-1,TURN:1,TRUTH:1,EXPECT:-1};
const POL:Record<TypeKey,Record<Cls,number>>={
 CONTACT:BASE,FEELINGS:BASE,PROGRESS:BASE,
 RECONCILE:{...BASE,PAST:2,END:-3},
 DECISION:{...BASE,TRUTH:2,WAIT:-1,CONFLICT:-1,PAST:0},
 // Wait-or-let-go: positive means letting go is the better choice. Memories (PAST) and expectations (EXPECT)
 // are holding the user rather than the partner, so they point toward letting go; remaining warmth points toward waiting.
 LETGO:{ACT:1,WARM:-2,PAST:1,WAIT:0,FOG:0,CONFLICT:1,END:2,BUILD:1,HEAL:1,BIND:1,TURN:1,TRUTH:1,EXPECT:1},
 SELF:{ACT:2,WARM:2,PAST:-1,WAIT:0,FOG:-1,CONFLICT:-1,END:1,BUILD:1,HEAL:1,BIND:-2,TURN:1,TRUTH:1,EXPECT:-1},
};
const SLOW:Cls[]=['WAIT','HEAL','BUILD','PAST','BIND'];
// Timing pace by class (UNTOLD editorial convention, see docs/TIMING_READING_RULES.md); suit and orientation adjust it.
const PACE:Record<Cls,number|null>={ACT:0,TRUTH:1,WARM:1,TURN:1,PAST:2,BUILD:2,HEAL:2,WAIT:3,BIND:3,CONFLICT:3,EXPECT:3,FOG:null,END:null};
const MOVING:Cls[]=['ACT','TRUTH','WARM','TURN'];
// Questions about the reader's own life (waiting/letting go, new love, daily) take the card's advice turned toward the reader.
const SELFWARD:TypeKey[]=['LETGO','SELF'];
// Upright waiting and memory cards count as supportive except Four of Cups (apathy), Five of Cups (loss) and Two of Swords (avoidance).
const UNWANTED=[39,40,51];

const clsOf=(d:Draw):Cls=>CORES[d.card.id][d.reversed?1:0][0];
export function supportive(d:Draw){const c=clsOf(d);if(['ACT','WARM','BUILD','HEAL','TRUTH','TURN'].includes(c))return true;if(d.reversed)return false;return (c==='WAIT'||c==='PAST')&&!UNWANTED.includes(d.card.id)}
export function engineSupports(id:string){return id in SHAPES}

function analyse(ds:Draw[],id:string){
 const m=SHAPES[id];const pol=POL[m.type];
 const items=ds.map((d,i)=>{const pos=m.pos[i]??{role:'s' as const};const cls=clsOf(d);return {d,i,cls,role:pos.role,voice:pos.voice??m.type,p:pol[cls]}});
 const primary=items.filter(x=>['s','now','next','past'].includes(x.role));
 const obstacle=items.find(x=>x.role==='o');const advice=items.find(x=>x.role==='a');
 const outcome=items.find(x=>x.role==='next');
 let level:Level;
 const delay=primary.some(x=>SLOW.includes(x.cls)||(x.d.reversed&&x.p>0));
 if(outcome){
  const now=items.find(x=>x.role==='now')??obstacle??primary[0];
  const past=items.find(x=>x.role==='past');
  const o=outcome.p,c=now?now.p:0;
  if(outcome.cls==='FOG'&&c<=0)level=4;
  else if(o>0&&c>0)level=delay&&o<2?1:0;
  else if(o>0)level=1;
  else if(c>0)level=2;
  else if(o<0)level=3;
  else level=(past&&past.p<0)?3:4;
 }else{
  const adv=advice&&(m.type==='DECISION'||m.type==='LETGO')?advice:null;
  const pScore=(primary.reduce((s,x)=>s+x.p,0)+(adv?adv.p*0.5:0))/Math.max(1,primary.length+(adv?0.5:0));
  const oPen=obstacle?(obstacle.p<=-2?-1:obstacle.p<0?-0.5:obstacle.p>=1?0.5:0):0;
  const total=pScore+oPen;
  const fog=primary.some(x=>x.cls==='FOG')&&total<=0.5;
  if(fog)level=4;
  else if(pScore>=1&&obstacle&&obstacle.p<=-2)level=2;
  else if(total>=1.75)level=delay?1:0;
  else if(total>=0.75)level=1;
  else if(total>-0.75)level=2;
  else level=3;
 }
 return {id,m,items,primary,obstacle,advice,outcome,level};
}
type Analysis=ReturnType<typeof analyse>;

export type Engine=ReturnType<typeof makeEngine>;
export function makeEngine(P:EnginePack){
 const T=P.t;
 const text=(d:Draw):CardText=>P.cards[d.card.id][d.reversed?1:0];
 const first=(d:Draw)=>text(d).core.split(P.sep)[0];
 const label=(d:Draw)=>P.label(d.card.name,d.reversed);
 const plainCore=(d:Draw)=>{const all=text(d).core.split(P.sep);const kept=all.filter(k=>!P.loveOnly.test(k));return kept.length?kept:all};
 const actFor=(d:Draw,type:TypeKey)=>SELFWARD.includes(type)?text(d).self:text(d).act;
 const impFor=(d:Draw,type:TypeKey)=>SELFWARD.includes(type)?text(d).selfImp:text(d).actImp;
 const cat=(...parts:string[])=>parts.filter(Boolean).join(P.glue);

 function timingFor(a:Analysis){
  const unit=a.m.unit;if(!unit)return null;
  const event=P.event[unit];
  if(a.level===3)return {unit,text:T.timing.low(event,!!a.obstacle),center:null,confidence:null};
  if(a.level===4||a.primary.some(x=>x.cls==='END'))return {unit,text:T.timing.fog(event),center:null,confidence:null};
  const paced=a.items.filter(x=>x.role!=='o'&&x.role!=='past').map(x=>{const base=PACE[x.cls];if(base===null)return null;const id=x.d.card.id;const suit=id>=22&&id<36?-1:id>=64?1:0;return {x,v:Math.max(0,Math.min(4,base+suit+(x.d.reversed?1:0)))}}).filter((v):v is {x:typeof a.items[number];v:number}=>v!==null);
  if(!paced.length)return {unit,text:T.timing.none(event),center:null,confidence:null};
  const heavy=!!a.obstacle&&a.obstacle.p<=-2;
  const center=Math.max(0,Math.min(4,Math.round(paced.reduce((s,p)=>s+p.v,0)/paced.length)+(heavy?1:0)));
  const vs=paced.map(p=>p.v);const spread=Math.max(...vs)-Math.min(...vs);
  const confidence:Confidence=paced.length>=2&&spread<=1?0:paced.length>=2&&spread<=2?1:2;
  const speed=(v:number):0|1|2=>v<=1?0:v===2?1:2;
  const names=(ps:typeof paced)=>ps.map(p=>label(p.x.d));
  const words=[...new Set(paced.map(p=>speed(p.v)))];
  let basis=words.length===1?T.timing.basisAll(names(paced),words[0]):T.timing.basisSplit(names(paced.filter(p=>p.v<=1)),names(paced.filter(p=>p.v>=2)));
  if(words.length>1&&!paced.some(p=>p.v<=1))basis=T.timing.basisDiffer(names(paced));
  if(heavy)basis=cat(basis,T.timing.heavy(label(a.obstacle!.d)));
  return {unit,text:T.timing.range(event,P.units[unit][center],confidence,basis),center,confidence};
 }

 function label_(ds:Draw[],id:string){const a=analyse(ds,id);const mode=a.m.labels;const l=mode==='type'?P.labels[a.m.type]:mode==='own'?P.meta[id].labels:null;return l?l[a.level]:''}

 function answer(ds:Draw[],id:string){
  const a=analyse(ds,id);
  if(id==='daily')return T.dailyAnswer(text(a.items[0].d).scene,P.dailyTone[a.level]);
  if(id==='healthy-love'){const c=(d:Draw)=>({sup:supportive(d),f:first(d),obs:text(d).obs});return T.healthyAnswer(c(a.items[0].d),c(a.items[1].d))}
  const ob=a.obstacle?text(a.obstacle.d).obs:text(a.items[0].d).obs;
  const w1=P.want[a.items[0].cls];const w2raw=a.items[1]?P.want[a.items[1].cls]:w1;const w2=w2raw===w1?P.wantFallback:w2raw;
  const verdict=T.fill(P.meta[id].verdicts[a.level],P.metaSlots(ob,w1,w2));
  const t=timingFor(a);
  return t&&t.center!==null&&t.confidence!==null?T.timing.answer(verdict,P.units[t.unit][t.center],t.confidence):verdict;
 }

 function cardSections(ds:Draw[],id:string,index:number){
  const a=analyse(ds,id);const used=new Set<string>();const type=a.m.type;const S=T.titles;
  let out:{title:string;text:string}[]=[];
  for(const x of a.items){
   const v=P.voice[x.voice][x.cls];
   const c=text(x.d);const {core,obs,scene,step,rstep,trait}=c;
   const act=actFor(x.d,type),imp=impFor(x.d,type),f=first(x.d),sup=supportive(x.d);
   const meaning=T.meaning(label(x.d),core);
   const plainMeaning=T.plainMeaning(label(x.d),plainCore(x.d).join(P.sep));
   const pick=(slot:number,...cs:string[])=>{const s=cs.find(t=>!used.has(t))??P.extra[slot];used.add(s);return s};
   let sections:[string,string][];
   if(id==='daily'){
    // The answer above already names the card's picture of the day; the card section shows why and one step.
    sections=[[S.evidence,T.dailyEvidence(plainMeaning,c.self)],[S.applyToday,T.dailyApply(step)]];
   }else if(id==='yes-no'){
    sections=[[S.claim,T.ynClaim(c.self)],[S.evidence,cat(plainMeaning,scene)],[S.applySituation,T.ynApply(P.stepAt.DECISION,step)],[S.advice,P.yesnoAct[a.level]]];
   }else if(x.role==='o'){
    // Under a positive verdict the obstacle only slows things down; otherwise it is what the answer turns on.
    const soft=a.level<=1,scope=P.advScope[x.voice];
    sections=[
     [S.claim,T.obsClaim(P.obsFrame[x.voice],obs)],
     [S.evidence,cat(meaning,T.fill(soft?P.obsSoft[x.voice]:P.obsHard[x.voice],{obs}))],
     [S.apply,!soft&&sup?T.obsOveractive(scope,obs):T.sceneAt(scope,scene,soft&&sup)],
     [S.advice,T.leadImp(soft?P.obsEase[x.voice]:P.obsFix[x.voice],imp)],
    ];
   }else if(x.role==='a'){
    const p=x.p,moving=MOVING.includes(x.cls)&&p>0;
    // "What love suits me" asks for a standard to keep, not a fresh start.
    const hl=id==='healthy-love';
    const claim=hl?T.hlStandard(act)
     :T.advClaim(a.level===2&&moving?'gentle':a.level===3&&moving?'later':a.level<=1&&p<0?'first':'plain',P.advAt[x.voice],imp);
    const stepText=SELFWARD.includes(type)?T.stepText(hl?P.hlStepLead:P.stepAt[x.voice],step):T.rstepText(P.rstepAt[x.voice],a.level===3&&moving,rstep);
    sections=[[S.claim,claim],[S.evidence,T.advEvidence(meaning,P.advMe[x.voice],scene)],[S.apply,stepText]];
   }else if(id==='healthy-love'||(id==='love-pattern'&&x.i===0)){
    // These positions ask what kind of love fits or what keeps attracting the reader, not whether they are ready.
    const claim=id==='love-pattern'?T.lpClaim(f):x.i===0?T.hl0(sup,f,obs):T.hl1(sup,f,obs);
    const apply=id==='love-pattern'?T.lpApply(sup,f,obs):T.hlApply(sup,f,obs);
    sections=[[S.claim,claim],[S.evidence,cat(meaning,scene)],[S.apply,apply],[S.advice,T.leadImp('',imp)]];
   }else{
    const claim=x.role==='past'?T.pastClaim(f):x.role==='next'?T.nextClaim(f):T.mainClaim(P.subjById[id]??P.subj[x.voice],trait);
    const judged=T.judge(v.w);const repeat=used.has(judged);used.add(judged);
    const evidence=repeat?(used.has('#same')?T.evidenceSame(meaning,true):(used.add('#same'),T.evidenceSame(meaning,false))):T.evidenceJudged(meaning,judged);
    const apply=T.applyAt(x.role==='past'?T.pastAt:x.role==='next'?T.nextAt:P.applyAt[x.voice],scene);
    sections=[[S.claim,claim],[S.evidence,evidence],[S.apply,apply],[S.advice,x.role==='next'?pick(1,v.a2,v.s2):pick(1,v.s2,v.a2)]];
   }
   if(x.i===index)out=sections.map(([title,text])=>({title,text}));
  }
  return out;
 }

 function adviceLine(a:Analysis){
  const ad=a.items[2];if(!ad||ad.role!=='a')return '';
  const n=label(ad.d),act=actFor(ad.d,a.m.type);
  const moving=MOVING.includes(ad.cls);
  // An action-leaning advice card under a cautious verdict: keep it, but scale it down in the card's own register.
  if(a.level>=2&&a.level<=3&&ad.p>0&&moving)return T.adv.small(n,act,P.small[ad.cls as keyof EnginePack['small']]);
  if(a.level<=1&&ad.p<0)return T.adv.slow(n,act);
  if(a.level<=1)return T.adv.says(n,act);
  // Wait-or-let-go "set a deadline" verdict: the advice card says how to spend that window, not what comes first instead of it.
  if(a.level===2&&a.id==='let-go')return T.adv.deadline(n,act);
  if(a.level===2)return T.adv.first(n,act);
  if(a.level===3)return T.adv.recommends(n,act);
  return T.adv.meanwhile(act);
 }

 function summary(ds:Draw[],id:string){
  const a=analyse(ds,id);const t=a.m.type;const it=a.items;const n=(k:number)=>label(it[k].d);const L=T.lead;
  let lead:string;
  if(it.length===1){lead=id==='daily'?'':L.single(n(0),plainCore(it[0].d)[0])}
  else if(a.outcome){
   const c=it[1],o=it[2];const arc=o.p>0&&c.p>0?P.arc.up:o.p>0?P.arc.recover:c.p>0&&o.p<0?P.arc.fall:o.p<0?P.arc.down:P.arc.open;
   lead=L.outcome(it[0].role==='past',n(0),first(it[0].d),n(1),first(c.d),n(2),first(o.d),arc);
  }else if(a.obstacle){
   const s0=it[0],ob=a.obstacle;const o=text(ob.d).obs;const f0=first(s0.d);
   lead=a.level<=1?L.pos(n(0),f0,P.pos[t],n(1),o,ob.p>0,P.drag[t])
    :a.level===2?(s0.p>0?L.mixedStrong(n(0),P.mixpos[t],n(1),o):ob.p>0?L.mixedLight(n(0),f0,n(1),o):L.mixed(n(0),f0,n(1),o,P.midtail[t]))
    :a.level===3?L.low(n(0),f0,n(1),o,P.low[t])
    :L.fog(n(0),n(1),P.fogt[t]);
   lead=cat(lead,adviceLine(a));
  }else{
   lead=L.pair(it[0].p>0,it[1].p>0,n(0),first(it[0].d),n(1),first(it[1].d));
   lead=cat(lead,adviceLine(a));
  }
  const tm=timingFor(a);
  const action=it.length===1||a.advice?'':text(it[it.length-1].d).rstep;
  return {answer:answer(ds,id),lead,body:tm?.text??'',action,level:a.level};
 }

 // Exposed for the consistency gate (scripts/check-reading-consistency.cjs).
 function analysis(ds:Draw[],id:string){const a=analyse(ds,id);return {level:a.level,type:a.m.type,items:a.items.map(x=>({role:x.role,cls:x.cls,p:x.p,core:text(x.d).core,obs:text(x.d).obs,act:actFor(x.d,a.m.type),label:label(x.d),name:x.d.card.name,reversed:x.d.reversed,supportive:supportive(x.d)}))}}

 return {cardSections,answer,summary,label:label_,analysis,units:P.units};
}
