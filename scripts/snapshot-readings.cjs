// Dumps every Korean reading the engine produces for a fixed set of spreads, so a refactor can prove the
// beta-approved Korean output did not change. Usage:
//   node scripts/snapshot-readings.cjs <compiled lib dir> write <file>   # record a baseline
//   node scripts/snapshot-readings.cjs <compiled lib dir> check <file>   # fail on any difference
const path=require('node:path');const fs=require('node:fs');
const [root,mode,file]=process.argv.slice(2);
if(!root||!['write','check'].includes(mode)||!file)throw Error('usage: <lib dir> write|check <file>');
const {cards}=require(path.join(root,'tarot.js'));
const {makeReader}=require(path.join(root,'reading.js'));
const R=makeReader(require(path.join(root,'content','ko.js')).ko,require(path.join(root,'engine','ko.js')).ko);
let seed=97;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const spreads=[];for(let t=0;t<60;t++){const s=new Set();while(s.size<3)s.add(Math.floor(rnd()*78));spreads.push([...s].map(c=>[c,rnd()<.45]))}
const ids=R.scenarioList().map(q=>q.id).concat(['three-card','daily','yes-no']);
const out={};
for(const id of ids){const q=R.getScenario(id);
 for(const [n,sp] of spreads.entries()){
  const ds=sp.slice(0,q.count).map(([c,r])=>({card:cards[c],reversed:r}));
  out[`${id}#${n}`]={label:R.readingLabel(ds,q),summary:R.readingSummary(ds,q),sections:ds.map((d,i)=>R.detailedReading(d,q,i,ds)),timing:R.timing(ds[0],id)};
 }}
const json=JSON.stringify(out);
if(mode==='write'){fs.writeFileSync(file,json);console.log(`wrote ${Object.keys(out).length} readings to ${file}`);process.exit(0)}
const base=JSON.parse(fs.readFileSync(file,'utf8'));let diff=0;
for(const k of Object.keys(base))if(JSON.stringify(base[k])!==JSON.stringify(out[k])){if(diff<5)console.error('DIFF',k,'\n before',JSON.stringify(base[k]).slice(0,300),'\n after ',JSON.stringify(out[k]??null).slice(0,300));diff++}
if(Object.keys(out).length!==Object.keys(base).length)diff++;
if(diff)throw Error(`FAIL: ${diff} Korean readings differ from the baseline`);
console.log(`PASS: ${Object.keys(out).length} Korean readings identical to the baseline`);
