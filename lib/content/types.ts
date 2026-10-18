import type {Lang} from '../i18n';

export type SuitName='Major Arcana'|'Wands'|'Cups'|'Swords'|'Pentacles';
export type SituationId='breakup'|'crush'|'undefined'|'single';
export type ScenarioText={title:string;positions:string[];focus:string;prompt:string;label?:string};
// One block of an article page: a heading or a paragraph. Links are written as [text](href) and rendered by the page.
export type Block={h2?:string;p?:string};
export type MetaText={title:string;description:string};

// One-card timing reading copy. The band logic (lib/timing.ts) is shared; these are its sentences.
// The time windows and the range sentence come from the engine pack (units, t.timing.range).
export type TimingText={
 speed:{fast:string;moderate:string;delayed:string;blocked:string;unresolved:string};
 noWindow:string;
 majorReasons:string[]; // 22
 suitReasons:[string,string,string,string]; // wands, cups, swords, pentacles
 early:string;middle:string;late:string;knight:string;court:string;
 eightOfWands:string;blocked:string;reversed:string;
 basis:string; // why one card gives only a centre window
 events:Record<'contact-timing'|'reunion-timing'|'new-love-timing'|'progress-timing',{event:string;variable:string;action:string}>;
 unresolvedAnswer(event:string,blocked:boolean):string;
};

export type Ui={
 nav:{home:string;cards:string;about:string;menu:string;brand:string};
 footer:{tagline:string;about:string;privacy:string};
 language:{label:string};
 share:{page:string;pageAria:string;pageCopied:string;copyPrompt:string;result:string;resultCopied:string;resultManual:string;resultLinkAria:string};
 room:{
  eyebrow:string;intro:string;situationAria:string;questionAria:string;quickYesNo:string;restart:string;
  deckIntro(count:number):string;threeCardIntro:string;
  steps:[string,string,string];progressAria:string;tableAria:string;
  decks:{classic:string;clarity:string;message:string;classicCount:string;clarityCount:string;messageCount:string};
  titles:{ready:string;readyOpen:string;shuffling:string;pick(count:number):string;reveal:string;clarifyReady:string;clarifyShuffling:string;clarifyPick:string;clarifyReveal:string;messageReady:string;messageShuffling:string;messagePick:string;messageReveal:string;result:string};
  hints:{ready:string;pick(chosen:number,count:number):string;reveal:string;clarify:string;message:string;result:string;other:string};
  shuffledAria:string;
  buttons:{shuffle:string;shuffleAgain:string;shuffling:string;revealMore(n:number):string;drawClarifier:string;shuffleClarity:string;finalMessage:string;shuffleMessage:string;readAll:string;newReading:string;startAgain:string};
  revealAria(i:number):string;upright:string;reversed:string;
  underTable:[string,string];
  result:{eyebrow:string;eyebrowDaily:string;sub:string;timingNote:string;answer:string;lean:string;leanYes:string;leanNo:string;leanUnclear:string;leanNote:string;explore:string;together:string;thread:string;clarifier:string;nextStep:string;messageEyebrow:string;timingMethod:string;timingMethodText:[string,string];note:string;exploreTiming:string};
  other:{dailyEyebrow:string;daily:string;cookieEyebrow:string;cookie:string;threeEyebrow:string;three:string};
 };
 deck:{fullDeck(total:number):string;select(i:number):string;left:string;right:string;dragHint:string;chooseHint(total:number):string};
 modal:{close:string;meaning:string;scene:string;upright:string;reversed:string;note:string};
 cookie:{eyebrow:string;title:string;intro:string;open(i:number):string;cookie(i:number):string;today:string;shareTitle:string;back:string;note:string};
 // credit contains one [link text] that points to the About page.
 library:{eyebrow:string;title:string;intro:string;all:string;uprightInLove:string;reversedInLove:string;askTitle:string;ask(keyword:string):string;contextTitle:string;context:string;reversedNote:string;tryReading:string;credit:string;artAlt(name:string):string};
 notFound:{title:string;text:string;back:string};
 sections:{answer:string;timing:string;why:string;variable:string;advice:string};
};

export type SiteContent={
 lang:Lang;
 cards:[string,string,string,string][];   // name, keyword, upright meaning, reversed meaning
 suits:Record<SuitName,string>;
 scenes:{majors:string[];ranks:string[]};  // card-modal "in relationships" scene: 22 majors, 14 ranks
 situations:Record<SituationId,string>;
 scenarios:Record<string,ScenarioText>;
 clarifiers:[string,string][];             // 12
 messages:string[];                        // 30, Message Deck
 cookies:string[];                         // 30, fortune cookie
 softMessages:{9:string;19:string};        // replace two breakup-specific messages for other situations
 timing:TimingText;
 ui:Ui;
 pages:{about:{eyebrow:string;title:string;blocks:Block[];cta:string};privacy:{eyebrow:string;title:string;blocks:Block[]}};
 meta:{home:MetaText;cards:MetaText;about:MetaText;privacy:MetaText;cookie:MetaText;card(name:string,keyword:string):MetaText;reading(title:string):string};
 // Japanese reads as one paragraph per sentence pair without spaces between sentences.
 sentenceGlue:string;
};
