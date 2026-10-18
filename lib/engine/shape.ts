// Question shapes: question type, the role of each card position and the timing unit. Language-independent;
// each language pack supplies the verdict sentences and labels for these ids.
import type {TypeKey,Unit} from './types';
export type Role='s'|'o'|'a'|'past'|'now'|'next';
export type Pos={role:Role;voice?:TypeKey};
// labels: 'type' uses the question type's labels, 'own' uses the pack's per-question labels, 'none' shows no label.
export type Shape={type:TypeKey;pos:Pos[];unit?:Unit;labels:'type'|'own'|'none'};
export const SHAPES:Record<string,Shape>={
 'ex-contact':{type:'CONTACT',pos:[{role:'s'},{role:'o'},{role:'a'}],unit:'CONTACT',labels:'type'},
 'contact-flow':{type:'CONTACT',pos:[{role:'s'},{role:'o'},{role:'a'}],unit:'CONTACT',labels:'type'},
 'ex-silence':{type:'LETGO',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'own'},
 'reach-out':{type:'DECISION',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'type'},
 'confess':{type:'DECISION',pos:[{role:'s'},{role:'s',voice:'FEELINGS'},{role:'a'}],labels:'type'},
 'approach':{type:'DECISION',pos:[{role:'s',voice:'PROGRESS'},{role:'o'},{role:'a'}],labels:'type'},
 'let-go':{type:'LETGO',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'type'},
 'ex-misses-me':{type:'FEELINGS',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'type'},
 'crush-feelings':{type:'FEELINGS',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'type'},
 'thinking-of-me':{type:'FEELINGS',pos:[{role:'s'},{role:'s'},{role:'a'}],labels:'type'},
 'hidden-feelings':{type:'FEELINGS',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'type'},
 'mixed-signals':{type:'FEELINGS',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'type'},
 'ex-return':{type:'RECONCILE',pos:[{role:'s'},{role:'o'},{role:'a'}],unit:'RECONCILE',labels:'type'},
 'repair':{type:'RECONCILE',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'none'},
 'after-reunion':{type:'RECONCILE',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'type'},
 'define-us':{type:'PROGRESS',pos:[{role:'s'},{role:'o'},{role:'a'}],unit:'PROGRESS',labels:'type'},
 'our-direction':{type:'PROGRESS',pos:[{role:'s'},{role:'now'},{role:'next'}],unit:'PROGRESS',labels:'type'},
 'three-card':{type:'PROGRESS',pos:[{role:'past'},{role:'now'},{role:'next'}],labels:'type'},
 'new-love':{type:'SELF',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'own'},
 'love-pattern':{type:'SELF',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'none'},
 'new-connection':{type:'SELF',pos:[{role:'s'},{role:'o'},{role:'a'}],labels:'none'},
 'healthy-love':{type:'SELF',pos:[{role:'s'},{role:'s'},{role:'a'}],labels:'none'},
 'daily':{type:'SELF',pos:[{role:'s'}],labels:'own'},
 'yes-no':{type:'DECISION',pos:[{role:'s'}],labels:'own'},
};
