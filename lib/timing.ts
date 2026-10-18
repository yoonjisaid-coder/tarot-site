import type {Draw} from './tarot';
import type {EnginePack,Confidence,Unit} from './engine/types';
import type {TimingText} from './content/types';
// Untold editorial correspondence v1. Symbolic bands, never calibrated probabilities.
// The band logic is shared by every language; the sentences come from the content pack (TimingText) and the
// time windows from the engine pack (units, t.timing.range).
export const TIMING_IDS=['contact-timing','reunion-timing','new-love-timing','progress-timing'] as const;
export type TimingId=typeof TIMING_IDS[number];
export function isTiming(id:string):id is TimingId{return (TIMING_IDS as readonly string[]).includes(id)}
const UNIT:Record<TimingId,Unit>={'contact-timing':'CONTACT','reunion-timing':'RECONCILE','progress-timing':'PROGRESS','new-love-timing':'NEWLOVE'};
// Major cards use explicit thematic pace; null means conditions matter more than a date.
const majorBand:(number|null)[]=[1,1,null,3,3,3,2,1,2,null,null,3,null,null,3,null,null,3,null,1,2,null];
export function timingReading(d:Draw,id:TimingId,T:TimingText,P:EnginePack){
 const ev=T.events[id];
 const n=d.card.id;const rank=n<22?0:(n-22)%14+1;const suit=n<22?-1:Math.floor((n-22)/14);
 let band:number|null=n<22?majorBand[n]:([1,2,1,3][suit]);
 const reason:string[]=[n<22?T.majorReasons[n]:T.suitReasons[suit]];
 if(n>=22){
  if(rank<=3)reason.push(T.early);
  else if(rank<=7){if(band!==null)band=Math.min(4,band+1);reason.push(T.middle);}
  else if(rank<=10){if(band!==null)band=Math.min(4,band+1);reason.push(T.late);}
  else {band=rank===12?(suit===3?3:1):null;reason.push(rank===12?T.knight:T.court);}
 }
 // Eight of Wands: special fast-motion symbol, not eight calendar days.
 if(n===29&&!d.reversed){band=0;reason.splice(0,reason.length,T.eightOfWands);}
 const blocked=n>=22&&d.card.tone<0 || [13,15,16].includes(n);
 if(blocked){band=null;reason.push(T.blocked);}
 if(d.reversed){if(band!==null)band=Math.min(4,band+1);reason.push(T.reversed);}
 // Reunion/new love/progress take longer than an initial message; never promise a relationship in days.
 if(band!==null&&id!=='contact-timing')band=Math.max(2,band);
 const speed=band===null?(blocked?T.speed.blocked:T.speed.unresolved):band<2?T.speed.fast:band===2?T.speed.moderate:T.speed.delayed;
 const unit=UNIT[id];
 // Non-contact events start at band 2, so they shift down one step on their own, slower unit scale.
 const idx=band===null?null:id==='contact-timing'?band:band-1;
 // One card can only give a moderate signal; reversals and court cards lower it, the Eight of Wands' explicit speed raises it.
 const confidence:Confidence=n===29&&!d.reversed?0:d.reversed||(n>=22&&rank>10)?2:1;
 const window=idx===null?T.noWindow:P.units[unit][Math.max(0,Math.min(4,idx))];
 const answer=idx===null?T.unresolvedAnswer(ev.event,blocked):P.t.timing.range(P.event[unit],window,confidence,T.basis);
 return {band,window,speed,answer,reason:reason.join(P.glue),variable:ev.variable,action:ev.action};
}
