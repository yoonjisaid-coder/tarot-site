// Korean reading API for the quality gates, built on the language-generic reader (lib/reading.ts).
// Keeps the call shapes the gates were written against: S.getScenario(id), S.detailedReading(d,q,i,_,all), …
const path=require('node:path');
module.exports=function koReader(root){
 const {cards}=require(path.join(root,'tarot.js'));
 const {makeReader}=require(path.join(root,'reading.js'));
 const {localCard}=require(path.join(root,'localize.js'));
 const {TIMING_IDS}=require(path.join(root,'timing.js'));
 const {ko:C}=require(path.join(root,'content','ko.js'));
 const R=makeReader(C,require(path.join(root,'engine','ko.js')).ko);
 const koCards=cards.map(c=>localCard(C,c));
 const S={
  scenarioList:()=>R.scenarioList(),
  getScenario:id=>R.getScenario(id),
  detailedReading:(d,q,i,_ko,all)=>R.detailedReading(d,q,i,all??[d]),
  readingSummary:(ds,q)=>R.readingSummary(ds,q),
  readingConclusion:(ds,q)=>R.readingConclusion(ds,q),
  readingLabel:(ds,q)=>R.readingLabel(ds,q),
  spreadConnection:(ds,q)=>R.readingSummary(ds,q).body,
 };
 const T={timingQuestions:TIMING_IDS.map(id=>({id})),timingReading:(d,id)=>R.timing(d,id),isTiming:id=>TIMING_IDS.includes(id)};
 return {cards,koCards,S,T,R};
};
