const assert=require('node:assert/strict'),fs=require('fs');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const cards=JSON.parse(html.split('const C=')[1].split(';\n')[0]);
const c=Object.fromEntries(cards.map(x=>[x.id,x]));
for(const id of ['refeeding','crbsi','hearing','headneck','aps']){
 const entry=c[id];
 for(const k of ['first','danger','dispo','ref','home'])assert(entry[k].length,id+k);
 assert(entry.ord.L.length&&entry.ord.M.length&&entry.soap.p.length);
 assert(entry.ref.every(r=>Array.isArray(r)&&r[1].startsWith('https://')));
}
assert(!/94–98%|93–95%|4–10 puffs/.test(JSON.stringify(c.asthma)));
assert.match(c.asthma.first[1],/92–95%/);
assert.match(c.asthma.ped.M.join(' '),/Age ≤5, primary care/);
assert.match(c.pleural.first[2],/≤7.20/);
assert(!c.anemia.ord.L.includes('<100 if inflammation'));
assert.match(c.t2dm.ord.M[2],/independent of HbA1c/);
const lines=html.split('\n').filter(x=>/^(const DRIPS=|function dripRate\()/.test(x));
const {DRIPS,dripRate}=new Function(lines.join('\n')+'\nreturn {DRIPS,dripRate}')();
const ni=DRIPS.find(x=>x[0]==='Nicardipine');
assert.deepEqual(ni.slice(2,7),[10/100,5,15,'mg/h',false]);
for(const w of [undefined,50,100])assert.deepEqual(dripRate(ni,w),{lo:50,hi:150});
console.log('Passed 1.9 topic, age band, threshold and fixed-dose arithmetic checks');
