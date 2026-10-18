// Dumps every Korean reading the engine produces for a fixed set of spreads, so a refactor can prove the
// beta-approved Korean output did not change. Usage:
//   node scripts/snapshot-readings.cjs <compiled lib dir> write <file>   # record a baseline
//   node scripts/snapshot-readings.cjs <compiled lib dir> check <file>   # fail on any difference
const path=require('node:path');const fs=require('node:fs');
const [root,mode,file]=process.argv.slice(2);
if(!root||!['write','check'].includes(mode)||!file)throw Error('usage: <lib dir> write|check <file>');
const {koCards}=require(path.join(root,'tarot-ko.js'));
const S=require(path.join(root,'reading-scenarios.js'));
const T=require(path.join(root,'timing.js'));
let seed=97;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const spreads=[];for(let t=0;t<60;t++){const s=new Set();while(s.size<3)s.add(Math.floor(rnd()*78));spreads.push([...s].map(c=>[c,rnd()<.45]))}
const ids=S.scenarioList(true).map(q=>q.id).concat(['three-card','daily','yes-no']);
const out={};
for(const id of ids){const q=S.getScenario(id,true);
 for(const [n,sp] of spreads.entries()){
  const ds=sp.slice(0,q.count).map(([c,r])=>({card:koCards[c],reversed:r}));
  out[`${id}#${n}`]={label:S.readingLabel(ds,q,true),summary:S.readingSummary(ds,q,true),sections:ds.map((d,i)=>S.detailedReading(d,q,i,true,ds)),timing:T.isTiming(id)?T.timingReading(ds[0],id,true):null};
 }}
const json=JSON.stringify(out);
if(mode==='write'){fs.writeFileSync(file,json);console.log(`wrote ${Object.keys(out).length} readings to ${file}`);process.exit(0)}
const base=JSON.parse(fs.readFileSync(file,'utf8'));let diff=0;
for(const k of Object.keys(base))if(JSON.stringify(base[k])!==JSON.stringify(out[k])){if(diff<5)console.error('DIFF',k,'\n before',JSON.stringify(base[k]).slice(0,300),'\n after ',JSON.stringify(out[k]??null).slice(0,300));diff++}
if(Object.keys(out).length!==Object.keys(base).length)diff++;
if(diff)throw Error(`FAIL: ${diff} Korean readings differ from the baseline`);
console.log(`PASS: ${Object.keys(out).length} Korean readings identical to the baseline`);
