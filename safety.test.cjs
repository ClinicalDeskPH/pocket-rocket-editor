const fs=require('fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8').split('\n<script>')[1].split('</script>')[0];
const lines=src.split('\n').filter(x=>/^const (C|DRIPS|esc)=|^function (fmtP|validWeight|dripRate)\(/.test(x)).join('\n');
const dom={};for(const id of ['bagDrug','bag19','bagUnit','bagAmt','bagVol','bagResult','dtb','dstat','dwt','dnew'])dom['#'+id]={value:'',addEventListener(){}};
const app=new Function('$',lines+'\n'+src.slice(src.indexOf('const smart18='),src.indexOf('function page13('))+src.slice(src.indexOf('function dripBlock('),src.indexOf('/* ---------- Pediatric ward calculator UI'))+';return {C,DRIPS,runDrip,...smart18}')(x=>dom[x]);
const {C,DRIPS,bag19,years}=app;
assert.deepEqual(C.filter(c=>!years(c).length).map(c=>c.id).sort(),['about','testers']);
for(const c of C)for(const r of c.ref)if(Array.isArray(r))assert.equal(new URL(r[1]).protocol,'https:');
assert.equal(DRIPS.length,19);
for(const d of DRIPS){
 const m=d[1].replaceAll(',','').match(/^(\d+) (mg|mcg|g|U).*?([0-9]+) mL/);assert(m,d[1]);
 assert.match(bag19(d,m[1],m[3],m[2]),/^Concentration matches/,d[0]);
 assert.match(bag19(d,m[1],String(m[3]*2),m[2]),/^Mismatch/);
 assert.match(bag19(d,m[1],m[3],m[2]==='U'?'mg':'U'),/Incompatible/);
}
app.bagWire19();const run=()=>{dom['#bag19'].oninput();return dom['#dtb'].innerHTML};
dom['#bagDrug'].value='5';assert.match(run(),/withheld/);
dom['#bagUnit'].value='mg';dom['#bagAmt'].value='10';dom['#bagVol'].value='100';assert.match(run(),/50–150 mL\/h/);
dom['#bagVol'].value='50';assert.match(run(),/withheld/);assert(!run().includes('50–150'));
dom['#bagVol'].value='';assert.match(run(),/withheld/);
assert(C.find(c=>c.id==='polycythemia').ord.M[0].includes('34 weeks'));
console.log('Passed reference metadata, all preset concentrations, mismatches, incompatible units and live rate clearing');
