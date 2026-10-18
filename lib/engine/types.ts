import type {Lang} from '../i18n';

// Language-independent reading model. Classes, polarity, levels, timing pace and card roles are decided once;
// a language pack only turns those decisions into sentences.
export type Cls='ACT'|'WARM'|'PAST'|'WAIT'|'FOG'|'CONFLICT'|'END'|'BUILD'|'HEAL'|'BIND'|'TURN'|'TRUTH'|'EXPECT';
export type TypeKey='CONTACT'|'RECONCILE'|'FEELINGS'|'PROGRESS'|'DECISION'|'LETGO'|'SELF';
export type Unit='CONTACT'|'RECONCILE'|'PROGRESS'|'NEWLOVE';
export type Level=0|1|2|3|4; // HIGH, DELAY, MIXED, LOW, FOG
export type Five=[string,string,string,string,string];
export type PerType=Record<TypeKey,string>;

// Everything a reading says about one card in one orientation.
export type CardText={
 core:string;  // semantic core, keywords joined by the pack's separator
 obs:string;   // the card as an obstacle (noun phrase)
 act:string;   // the card's advice toward the other person, as a phrase usable mid-sentence
 actImp:string;// the same advice as a polite imperative (no final punctuation)
 scene:string; // how the core looks in practice, one full sentence
 self:string;  // the advice turned toward the reader's own life, as a phrase
 selfImp:string;
 step:string;  // one concrete step for the reader, full sentence
 rstep:string; // one concrete step toward the other person, full sentence
 trait:string; // how the card describes a person or situation in a main position (follows the subject)
};
// Only these voice lines are still read by the engine: the judgment bridge and the two closing-advice lines.
export type VoiceLine={w:string;s2:string;a2:string};

export type Arc={up:string;recover:string;fall:string;down:string;open:string};
export type Confidence=0|1|2; // high, medium, low

// Sentence builders. Each language writes these in its own grammar instead of filling a shared template.
export type Templates={
 judge(w:string):string;
 meaning(label:string,core:string):string;
 fill(template:string,slots:Record<string,string>):string;
 obsClaim(frame:string,obs:string):string;
 obsOveractive(at:string,obs:string):string;
 sceneAt(at:string,scene:string,despite:boolean):string;
 leadImp(lead:string,imp:string):string;
 advClaim(kind:'plain'|'gentle'|'later'|'first',at:string,imp:string):string;
 hlStandard(act:string):string;
 advEvidence(meaning:string,me:string,scene:string):string;
 stepText(lead:string,step:string):string;
 rstepText(lead:string,later:boolean,rstep:string):string;
 hl0(sup:boolean,f:string,obs:string):string;
 hl1(sup:boolean,f:string,obs:string):string;
 hlApply(sup:boolean,f:string,obs:string):string;
 lpClaim(f:string):string;
 lpApply(sup:boolean,f:string,obs:string):string;
 pastClaim(f:string):string;
 nextClaim(f:string):string;
 mainClaim(subj:string,trait:string):string;
 evidenceSame(meaning:string,third:boolean):string;
 evidenceJudged(meaning:string,judged:string):string;
 applyAt(prefix:string,scene:string):string;
 pastAt:string;nextAt:string;
 dailyEvidence(plainMeaning:string,self:string):string;
 dailyApply(step:string):string;
 dailyAnswer(scene:string,tone:string):string;
 ynClaim(self:string):string;
 ynEvidence(plainMeaning:string,scene:string):string;
 ynApply(lead:string,step:string):string;
 plainMeaning(label:string,core:string):string;
 titles:{claim:string;evidence:string;apply:string;applyToday:string;applySituation:string;advice:string};
 // Synthesis line about the advice card.
 adv:{small(n:string,act:string,small:string):string;slow(n:string,act:string):string;says(n:string,act:string):string;deadline(n:string,act:string):string;first(n:string,act:string):string;recommends(n:string,act:string):string;meanwhile(act:string):string};
 // Synthesis lead.
 lead:{
  single(n:string,plain0:string):string;
  outcome(pastRole:boolean,n0:string,f0:string,n1:string,f1:string,n2:string,f2:string,arc:string):string;
  pos(n0:string,f0:string,pos:string,n1:string,o:string,light:boolean,drag:string):string;
  mixedStrong(n0:string,mixpos:string,n1:string,o:string):string;
  mixedLight(n0:string,f0:string,n1:string,o:string):string;
  mixed(n0:string,f0:string,n1:string,o:string,midtail:string):string;
  low(n0:string,f0:string,n1:string,o:string,low:string):string;
  fog(n0:string,n1:string,fogt:string):string;
  pair(p0:boolean,p1:boolean,n0:string,f0:string,n1:string,f1:string):string;
 };
 timing:{
  range(event:string,window:string,confidence:Confidence,basis:string):string;
  answer(verdict:string,window:string,confidence:Confidence):string;
  low(event:string,hasObstacle:boolean):string;
  fog(event:string):string;
  none(event:string):string;
  basisAll(names:string[],speed:0|1|2):string;
  basisSplit(fast:string[],slow:string[]):string;
  basisDiffer(names:string[]):string;
  heavy(label:string):string;
 };
 healthyAnswer(c0:{sup:boolean;f:string;obs:string},c1:{sup:boolean;f:string;obs:string}):string;
 join(names:string[]):string;
};

export type EnginePack={
 lang:Lang;
 glue:string;                     // between two sentences: ' ' (Japanese: '')
 sep:string;                      // separator between core keywords
 cards:[CardText,CardText][];     // 78 × [upright, reversed]
 loveOnly:RegExp;                 // core keywords dropped in daily / yes-no readings
 label(name:string,reversed:boolean):string;
 meta:Record<string,{verdicts:Five;labels?:Five|null}>;
 labels:Record<TypeKey,Five>;
 voice:Record<TypeKey,Record<Cls,VoiceLine>>;
 want:Record<Cls,string>;
 wantFallback:string;
 metaSlots(obs:string,want:string,want2:string):Record<string,string>;
 obsFrame:PerType;advAt:PerType;pos:PerType;drag:PerType;mixpos:PerType;midtail:PerType;low:PerType;fogt:PerType;
 applyAt:PerType;subj:PerType;subjById:Record<string,string>;obsHard:PerType;obsSoft:PerType;obsFix:PerType;obsEase:PerType;
 advScope:PerType;advMe:PerType;rstepAt:PerType;stepAt:PerType;
 arc:Arc;units:Record<Unit,Five>;event:Record<Unit,string>;
 yesnoAct:Five;dailyTone:Five;small:Record<'ACT'|'TRUTH'|'WARM'|'TURN',string>;extra:[string,string];
 hlStepLead:string;
 t:Templates;
};
