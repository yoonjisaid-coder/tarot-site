// Language-specific views of the shared card and question data, without loading an engine pack.
import type {Card} from './tarot';
import type {SiteContent} from './content/types';
import {resolveQuestion} from './questions';

export type Scenario={id:string;situation:string;label:string;title:string;positions:string[];focus:string;prompt:string;count:number};

// A base card (id, image, tone…) with this language's name and meanings.
export function localCard(C:SiteContent,card:Card):Card{const [name,keyword,upright,reversed]=C.cards[card.id];return {...card,name,keyword,upright,reversed}}
// The "in a relationship" scene shown in the card modal: one per major, one per minor rank.
export const cardScene=(C:SiteContent,id:number)=>id<22?C.scenes.majors[id]:C.scenes.ranks[(id-22)%14];
// A question in this language; old ids resolve to the current question. Null for unknown ids.
export function scenarioFor(C:SiteContent,id:string):Scenario|null{
 const meta=resolveQuestion(id);if(!meta)return null;
 const t=C.scenarios[meta.id];
 return {id:meta.id,situation:meta.situation,count:meta.count,label:t.label??t.title,title:t.title,positions:[...t.positions],focus:t.focus,prompt:t.prompt};
}
