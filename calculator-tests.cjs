// Run with node calculator-tests.cjs [path-to-HTML]. Synthetic test inputs only.
const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync(process.argv[2]||__dirname+'/index.html','utf8');
const slice=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
for(const [,body] of s.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(body);
const engine=slice('const NEO_DAYS','if(typeof module');
const state={};function $(k){return state[k]??={value:'',hidden:true,dataset:{},classList:{add(){}},textContent:'',innerHTML:''}}
const api=new Function('$','window',engine+'\n'+s.split('\n').find(l=>l.startsWith('const esc='))+'\n'+slice('function setStat(','\n')+'\n'+slice('function runCalc()','function initWard()')+
 '\nlet wEst=false;function calcList(a){return CALC.filter(r=>rowVisible(r,a))}return {CALC,DRIPS,ageDays,estWeight,rowVisible,calcRow,rxPlan,rxText,runCalc,runDrip,runWard,dripRate,maintFluid,dailyFluid,gir,schwartz,bsa,feedPlan,estimated(){wEst=true}}')($,{});
const {CALC,DRIPS,ageDays,rowVisible,calcRow,rxPlan,rxText,runCalc,runDrip,runWard,dripRate,maintFluid,dailyFluid}=api;
const rows=CALC.filter(r=>r.n),check=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' != '+b);
assert.equal(rows.length,102);assert.equal(rows.filter(r=>r.rx).length,33);
let count=0,copies=0;
for(const r of rows){
 let seen=0;
 for(const age of [0,7,27,28,30,90,91,182,183,364,365,729,730,1096,2191,2192,4382,5000])if(rowVisible(r,age))for(let i=5;i<=1500;i+=5){
  const w=i/10,o=calcRow(r,w,age);if(!o.elig)continue;count++;seen++;
  assert(Number.isFinite(o.lo)&&o.lo>0&&o.hi>=o.lo&&Number.isFinite(o.hi),r.n);
  if(r.max!=null)assert(o.hi<=r.max);if(r.min!=null)assert(o.lo>=r.min);
  if(r.ml){check(o.mlLo/r.ml,o.lo);check(o.mlHi/r.ml,o.hi)}
  const plan=rxPlan(r,o);if(!plan?.v)continue;copies++;
  assert(plan.dose>=o.lo-1e-8&&plan.dose<=o.hi+1e-8,r.n);
  if(o.doses)assert(plan.dose*o.doses<=o.dayMax+1e-8,r.n);
  check(plan.v*r.ml**-1,plan.dose);
  assert(plan.v<5?Number.isInteger(plan.v*10):Number.isInteger(plan.v*2))
 }
 assert(seen>0,r.n)
}
function test(name,w,age=4000){const r=rows.find(x=>x.n.startsWith(name)),o=calcRow(r,w,age);return [o.lo,rxText(r,o,w),rxPlan(r,o)]}
for(const [drug,kg] of [['Paracetamol — syrup 250',70],['Ibuprofen',50]]){const [,copy,p]=test(drug,kg);assert.equal(copy,null);assert.match(p.why,/exceeds/)}
assert.equal(test('Azithromycin',21)[1],null);assert.equal(test('Azithromycin',32)[2].v,8);
assert.equal(test('Azithromycin',32,null)[1],null);assert.equal(test('Azithromycin',32,182)[1],null);
assert.equal(test('Atropine',4,50)[0],.1);assert.equal(test('Atropine',30)[0],.5);
for(const [w,h,d] of [[10,40,1000],[15,50,1250],[20,60,1500],[25,65,1600],[32,72,1740],[70,100,2500]]){check(maintFluid(w),h);check(dailyFluid(w),d)}
for(const [v,u] of [['','m'],[-1,'y'],[19,'y'],[.5,'d'],[0,'y']])assert.equal(ageDays(v,u),null);
function set(k,v){$('#'+k).value=String(v)}
set('wt',20);set('ageU','y');
for(const age of [1,2,5,6,9,10,12]){
 set('age',age);runCalc();assert($('#wstat').innerHTML.includes(age+' year'));assert(!/NaN|undefined/.test($('#ctb').innerHTML));assert($('#mf').innerHTML.includes('1,500'))
}
set('ageU','d');set('age',27);runCalc();assert(!$('#ctb').innerHTML.includes('Ibuprofen'));assert(!$('#mf').innerHTML.includes('4–2–1'));
set('age',28);runCalc();assert($('#ctb').innerHTML.includes('Ibuprofen'));
set('age','');runCalc();assert.equal($('#ctb').innerHTML,'');
set('age',800);api.estimated();runCalc();assert(!$('#ctb').innerHTML.includes('data-rx='));
const conc=[16,16,800,1000,200,.1,1,100,.2,1.8,5,40,4,1,4,1,.8,12,.1];
assert.equal(DRIPS.length,conc.length);
for(const [i,d] of DRIPS.entries())for(const w of [1,3.5,10,32,50,70,72.5,100,250]){
 const p=dripRate(d,w);for(const [j,k] of [[3,'lo'],[4,'hi']])check(p[k]*conc[i]/(d[5].includes('/kg')?w:1)/(d[5].endsWith('/min')?60:1),d[j])
}
set('dwt',70);runDrip();assert(!/NaN|undefined/.test($('#dtb').innerHTML));
for(const [k,v] of Object.entries({wt:20,ht:110,cr:.5,cru:'mg',dex:10,rate:60,kk:100,den:.67,n:8}))set('w_'+k,v)
runWard();assert.match($('#o_gfr').innerHTML,/90.86/);assert.match($('#o_mf').innerHTML,/0.78/);assert.match($('#o_gir').innerHTML,/5 mg/);
set('w_cru','um');set('w_cr',44.2);set('w_n',1.5);runWard();assert.match($('#o_gfr').innerHTML,/90.86/);assert.match($('#o_feed').innerHTML,/whole number/);
console.log({rows:rows.length,count,copies,drips:DRIPS.length,passed:true})
