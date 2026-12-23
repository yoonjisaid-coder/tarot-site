// Internal links for card-meaning pages: neighbours in deck order, nearby cards of the same suit and a few readings.
import type {Card} from './tarot';
const koSuits:Record<string,string>={'Major Arcana':'메이저 아르카나',Wands:'완드',Cups:'컵',Swords:'소드',Pentacles:'펜타클'};
export const suitLabel=(suit:string,ko:boolean)=>ko?(koSuits[suit]??suit):suit;
// Readings linked from every card page: one general spread, one quick answer and one feelings question.
export const cardPageReadings=['three-card','yes-no','crush-feelings'] as const;
export function relatedCards(list:readonly Card[],id:number){
  const n=list.length,prev=list[(id-1+n)%n],next=list[(id+1)%n];
  const sameSuit=list.filter(c=>c.suit===list[id].suit&&c.id!==id&&c.id!==prev.id&&c.id!==next.id)
    .sort((a,b)=>Math.abs(a.id-id)-Math.abs(b.id-id)||a.id-b.id).slice(0,4).sort((a,b)=>a.id-b.id);
  return {prev,next,sameSuit};
}
