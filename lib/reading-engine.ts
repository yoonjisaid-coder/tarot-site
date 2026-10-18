// Korean entry points of the reading engine, kept for existing callers (timing, gates, card pages).
// The engine itself lives in lib/engine/: core.ts decides, a language pack (ko.ts, en.ts, …) writes the sentences.
import {makeEngine,engineSupports} from './engine/core';
import {ko,josa} from './engine/ko';
import type {Cls as EngineCls} from './engine/types';

export type Cls=EngineCls;
type Triple=[string,string,string];
export type Voice=Record<Cls,{w:string;s:Triple;o:Triple;a:Triple}>;
export {josa};

const E=makeEngine(ko);
export const koEngineSupports=engineSupports;
export const koCardSections=E.cardSections;
export const koAnswer=E.answer;
export const koSummary=E.summary;
export const koLabel=E.label;
export const koAnalysis=E.analysis;

// Korean timing band text, used by the one-card timing readings (lib/timing.ts).
export const UNITS=ko.units;
export type Confidence='높음'|'보통'|'낮음';
const CONF:Record<Confidence,0|1|2>={'높음':0,'보통':1,'낮음':2};
export function rangeText(unit:keyof typeof UNITS,center:number,confidence:Confidence,basis:string){
 return ko.t.timing.range(ko.event[unit],UNITS[unit][Math.max(0,Math.min(4,center))],CONF[confidence],basis);
}
