// Language-independent question table: which situation a question belongs to and how many tarot cards it draws.
// The words for each question live in the content packs (lib/content/<lang>.ts).
import type {SituationId} from './content/types';

export type QuestionMeta={id:string;situation:SituationId|'general';count:number};
const row=(situation:SituationId|'general',count:number,...ids:string[])=>ids.map(id=>({id,situation,count}));

// Questions offered in the situation picker, in display order.
export const PICKER:QuestionMeta[]=[
 ...row('breakup',3,'ex-misses-me','ex-contact','reach-out','repair','ex-silence','let-go','after-reunion','ex-return'),
 ...row('crush',3,'crush-feelings','thinking-of-me','confess','approach'),
 ...row('undefined',3,'hidden-feelings','mixed-signals','define-us','our-direction','contact-flow'),
 ...row('single',3,'new-love','love-pattern','new-connection','healthy-love'),
 ...row('breakup',1,'contact-timing','reunion-timing'),
 ...row('single',1,'new-love-timing'),
 ...row('undefined',1,'progress-timing'),
];
// Readings opened from the "something else" links rather than the picker.
export const EXTRA:QuestionMeta[]=row('general',3,'three-card').concat(row('general',1,'daily','yes-no'));
export const QUESTIONS:QuestionMeta[]=[...PICKER,...EXTRA];
const BY_ID=new Map(QUESTIONS.map(q=>[q.id,q]));

// Old question ids kept working: their pages exist and point their canonical at the current question.
export const ALIASES:Record<string,string>={'their-feelings':'crush-feelings','my-ex':'ex-misses-me','reconciliation':'repair','will-they-contact-me':'ex-contact','our-future':'our-direction'};
export const resolveQuestion=(id:string)=>BY_ID.get(ALIASES[id]??id)??null;
export const isReadingSlug=(id:string)=>BY_ID.has(id)||id in ALIASES;
