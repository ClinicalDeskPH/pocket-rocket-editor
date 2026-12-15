const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const js=html.split('\n<script>')[1].split('</script>')[0];new Function(js);
const src=js.slice(js.indexOf('const suite14='),js.indexOf('const places13='));
const {tools,run,view,wire14}=new Function(src+'\nlet DGSUB="";const esc=s=>s;return {...suite14,view:k=>{DGSUB=k;return panel14()},wire14}')();
assert.equal(tools.length,51);assert.equal(new Set(tools.map(t=>t.group)).size,10);
const list=view('');
const cases={
 kdef:[[2.3,3.5,0],'444.44'],koral:[[0,30,20,15],'40 mEq'],ktab:[[0,2],'16 mEq'],ktotal:[[40,9,30,1000,8,3],'450 mEq'],
 tbw:[[60,.6],'36 L'],adrogue:[[120,36,154,20],'1.46'],navol:[[120,36,154,20,127],'4.796'],ivrate:[[4800,24],'200 mL/h'],
 loss:[[70,10],'700 mL/day'],balance:[[1000,700,300,800,24],'1200 mL net · 50'],effective:[[140,90],'285 mOsm'],
 natrend:[[120,126,12,8],'0.5 mmol/L/h'],fluids:[[1,1000],'0.45%'],ksafety:[[30,1000,125,0],'30 mEq/L · 3.75 mEq/h'],agcorr:[[140,104,24,2],'17 mmol/L'],

crcl:[[68,0,72,1],'72 mL'],egfr:[[60,0,.9],'97.8'],fena:[[140,70,1,100],'0.5 %'],feurea:[[20,400,1,100],'20 %'],sodium:[[135,300],'139.8'],calcium:[[8,2],'9.6'],gap:[[140,104,24],'12 '],water:[[70,154,.5],'3.5 L'],curb:[[65,1,7.1,30,89,60],'5 /'],pf:[[90,30],'300 '],aa:[[80,21,40,760,.8],'19.73'],heart:[[2,2,65,2,2],'10 /'],timi:[[65,1,1,1,1,1,1],'7 /'],chads:[[75,1,1,1,1,1,1],'9 /'],bled:[[66,1,1,1,1,1,1,1,1],'9 /'],map:[[120,60],'80 mm'],gcs:[[3,4,5],'E4 V5 M6 · 15'],news:[[0,16,97,0,115,80,0,37],'Scale 1 · 0 /'],qsofa:[[22,100,1],'3 /'],shock:[[120,100],'1.2 ratio'],dehydration:[[20,19],'5 %'],maintenance:[[29,25],'1600 mL/day'],growth:[[0,61,15.2641,100],'15.26 kg/m² · 0 SD'],gir:[[10,10,30],'5 mg'],aog:[['2024-02-28','2024-03-06'],'1 wk + 0 d'],edc:[['2024-01-01'],'7 October 2024'],bishop:[[3,3,3,2,2],'13 /'],child:[[3.1,2.7,2.4,2,2],'Class C · 15'],meld:[[1,1,1,125,0],'MELD-Na 6 '],gbs:[[26,0,9,89,100,1,1,1,1],'23 /'],osm:[[140,90,14],'290 mOsm'],insulin:[[2,.5],'4 mL/h'],bmi:[[72,180],'22.22'],ibw:[[0,177.8],'73 kg'],bsa:[[80,180],'2 m²'],drip:[[1000,480,15],'125 mL/h · 31.25']}
const calc=(id,...v)=>run(tools.find(t=>t.id===id),v)
for(const t of tools){
 const [values,expected]=cases[t.id];assert(list.includes('#calculators/'+t.id));const form=view(t.id);assert(form.includes('id="calc14"'));assert.equal((form.match(/<label>/g)||[]).length,values.length);
 assert(t.refs.every(x=>new URL(x).protocol==='https:'));
 const actual=calc(t.id,...values);assert(actual.startsWith(expected),[t.id,actual,expected].join(' '));
 for(let i=0;i<values.length;i++){for(const bad of ['','-1','NaN','Infinity','1e99']){let v=values.slice();v[i]=bad;assert.throws(()=>calc(t.id,...v))}}
 const out={scrollIntoView(){}},f={querySelectorAll:()=>values.map(value=>({value}))};global.$=s=>s==='#calc14'?f:s==='#answer14'?out:null;wire14();f.onsubmit({preventDefault(){}});assert.equal(out.textContent,actual);f.oninput();assert.equal(out.textContent,'');f.onreset();delete global.$
}
assert.throws(()=>calc('map',90,110));assert.throws(()=>calc('aog','2025-02-29','2025-03-12'));assert.throws(()=>calc('insulin',1,0));assert.throws(()=>calc('maintenance',28,3));
assert(calc('growth',1,228,21.4269,100).endsWith('0 SD'));assert.throws(()=>calc('growth',1,60,12,100));
assert(calc('gcs',4,5,6).includes('unavailable'));
assert(calc('news',1,8,97,1,90,40,1,35).includes('20 / 20'));
assert(calc('news',1,12,95,0,111,51,0,36.1).includes('0 / 20'));
assert(calc('curb',64,0,7,29,90,61).startsWith('0 /'));
assert(calc('meld',1,1,1,125,1).startsWith('MELD-Na 28 '));
assert(calc('gbs',25,1,12,110,99,0,0,0,0).startsWith('4 /'));
assert.equal(tools.filter(t=>t.cards).length,20);
for(const t of tools.filter(t=>t.cards)){
 const values=cases[t.id][0].slice(),out={},form={querySelectorAll:()=>values.map(value=>({value:String(value)}))};
 view(t.id);global.$=s=>s==='#calc14'?form:s==='#answer14'?out:null;wire14();form.oninput({});
 assert.equal(out.textContent,run(t,values));values[0]='';form.oninput({});assert.equal(out.textContent,'');delete global.$;
}
for(const t of tools.filter(t=>t.cards))assert(view('electrolytes').includes('#calculators/'+t.id));
assert.throws(()=>calc('kdef',2.3,3.5,1));
assert.throws(()=>calc('navol',168,35,154,20,162));
assert.throws(()=>calc('navol',154,35,154,0,148));
assert(calc('adrogue',168,35,77,0).startsWith('-2.53'));
assert(calc('koral',1,40,20,15).startsWith('30 mL'));
assert(calc('ktotal',0,0,30,1000,8,3).includes('90 mEq'));
assert(calc('ksafety',50,500,250,0).includes('Cardiac monitoring'));
assert(calc('natrend',120,128,24,8).includes('threshold reached'));
assert(calc('fluids',3,500).includes('65 mmol'));
console.log('Passed 51 forms, example outputs, invalid values, score boundaries and reset checks')
