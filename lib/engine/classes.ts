// Reading class of every card, upright and reversed (ids as in lib/tarot.ts). Language-independent:
// the engine uses it for verdict polarity, pace and card roles. Derived from lib/card-cores.ts.
import type {Cls} from './types';
export const CLASSES:[Cls,Cls][]=[
 ['ACT','FOG'],['ACT','FOG'],['WAIT','FOG'],['WARM','BIND'],['BUILD','CONFLICT'],['BUILD','CONFLICT'],
 ['WARM','CONFLICT'],['ACT','FOG'],['HEAL','WAIT'],['WAIT','WAIT'],['TURN','WAIT'],['TRUTH','CONFLICT'],
 ['WAIT','BIND'],['END','BIND'],['HEAL','CONFLICT'],['BIND','TURN'],['CONFLICT','FOG'],['HEAL','WAIT'],
 ['FOG','TRUTH'],['WARM','WAIT'],['PAST','WAIT'],['BUILD','WAIT'],['ACT','WAIT'],['WAIT','FOG'],
 ['ACT','WAIT'],['BUILD','WAIT'],['CONFLICT','CONFLICT'],['ACT','WAIT'],['CONFLICT','WAIT'],['ACT','WAIT'],
 ['WAIT','CONFLICT'],['BIND','END'],['ACT','FOG'],['ACT','FOG'],['WARM','CONFLICT'],['ACT','CONFLICT'],
 ['WARM','WAIT'],['WARM','CONFLICT'],['WARM','FOG'],['WAIT','TURN'],['PAST','HEAL'],['PAST','BIND'],
 ['EXPECT','TRUTH'],['END','BIND'],['WARM','EXPECT'],['BUILD','CONFLICT'],['WARM','EXPECT'],['WARM','EXPECT'],
 ['WARM','BIND'],['BUILD','WAIT'],['TRUTH','FOG'],['WAIT','TURN'],['CONFLICT','HEAL'],['WAIT','TURN'],
 ['CONFLICT','TURN'],['TURN','BIND'],['FOG','TRUTH'],['BIND','HEAL'],['FOG','HEAL'],['END','HEAL'],
 ['WAIT','FOG'],['ACT','CONFLICT'],['TRUTH','CONFLICT'],['TRUTH','CONFLICT'],['BUILD','WAIT'],['WAIT','FOG'],
 ['BUILD','CONFLICT'],['BIND','TURN'],['CONFLICT','HEAL'],['WARM','CONFLICT'],['WAIT','EXPECT'],['BUILD','WAIT'],
 ['BUILD','WAIT'],['BUILD','CONFLICT'],['BUILD','WAIT'],['BUILD','WAIT'],['WARM','BIND'],['BUILD','BIND'],
];
