const assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const code=html.split('\n<script>')[1].split('</script>')[0];new Function(code);
const engine=code.slice(code.indexOf('const smart20='),code.indexOf('window.addEventListener(\'pagehide\'',code.indexOf('const smart20=')));
const {compute,links,form,titles}=new Function('esc',engine.replace('return {compute,links,decorate','return {form,compute,links,decorate')+';return smart20')(s=>s);
for(const k in titles)assert(form(k).includes('smartForm'));
let p={direction:'Dose to pump',source:'Total in bag',amount:'10',volume:'100','amount unit':'mg','dose unit':'mg/h',input:'5'};
const run=x=>compute('pump',{...p,...x});
assert.match(run({}),/^50 mL\/h/);
assert.match(run({direction:'Pump to dose',input:'150'}),/^15 mg\/h/);
assert.match(run({source:'Ampoules',amount:'5',count:'2','ampoule mL':'5'}),/^50 mL/);
assert.match(run({amount:'4',volume:'250',weight:'60',input:'0.1','dose unit':'mcg/kg/min'}),/^22.5 mL/);
for(const bad of [{amount:'0'},{volume:''},{'dose unit':'units/h'},{input:'-5'},{'dose unit':'mg/kg/h'},{source:'Ampoules',count:'5','ampoule mL':'30'}])assert.throws(()=>run(bad));
for(let u of ['mg/h','mg/min','mcg/min','mcg/h','mg/kg/h','mcg/kg/min','mcg/kg/h','mg/kg/min','units/h','units/min','units/kg/h','units/kg/min']){
 let data={'dose unit':u,'amount unit':u.split('/')[0],weight:'40',amount:'100',volume:'100',input:'0.1'};
 let pump=parseFloat(run(data));assert.equal(parseFloat(run({...data,direction:'Pump to dose',input:String(pump)})),.1)
}
let o={weight:'20',dose:'30',maximum:'300','daily maximum':'600',doses:'2',days:'5',strength:'250','label mL':'5',basis:'mg/kg/day',form:'Liquid',medicine:'Test'};
const rx=x=>compute('oral',{...o,...x});
assert.match(rx({}),/6 mL .*Total 60 mL/);
assert.match(rx({form:'Whole tablets',strength:'150'}),/Total 20 tablet/);
for(let bad of [{form:'Whole tablets'},{dose:'31'},{maximum:'290'},{'daily maximum':'500'},{doses:'7'},{days:'1.2'},{strength:'0'},{basis:'mg/kg/dose'}])assert.throws(()=>rx(bad));
assert.match(compute('magnesium',{unit:'mg/dL',value:'2.4305'}),/^1 mmol\/L.*2 mEq/);
assert.match(compute('weightdose',{unit:'mg',weight:'5',dose:'2',maximum:'10'}),/^10 mg/);
const cards=JSON.parse(html.split('const C=')[1].split(';\n')[0]);
let ids=new Set(),count={};
for(let c of cards)for(let section of [c.ord,...(c.br||[]),c.ped,...(c.ped?.tabs||[]).map(t=>t.o)]){
 for(let key of ['M','I'])for(const text of [].concat(section?.[key]||[])){
 for(let [path] of links(text,section===c.ped||c.g===11)){
 ids.add(c.id);count[path]=(count[path]||0)+1;
 assert(cards.some(x=>x.id===path.split('/')[0])||Object.hasOwn(titles,path.split('/')[1])||html.includes("'"+path.split('/')[1]+"'")||html.includes('"'+path.split('/')[1]+'"'),path)
 }}}
assert(ids.has('htnemerg')&&ids.has('dka')&&ids.has('cap'));assert(links('Nicardipine 5 mg/h',false).some(a=>a[0]==='calculators/pump'));
assert(!links('No IV treatment',true).length);
console.log('Order link coverage',ids.size,count);
assert.match(rx({weight:'',basis:'mg/dose',dose:'250'}),/5 mL .*Total 50 mL/);
assert.match(compute('volume',{dose:'500',unit:'mcg','label unit':'mg',strength:'1','label mL':'4'}),/^2 mL/);
assert.throws(()=>compute('volume',{dose:'500',unit:'units','label unit':'mg',strength:'1','label mL':'4'}));
assert(links('Nicardipine IV 5 mg/h',false).some(x=>x[0]==='dripcalc/nicardipine'));
assert(!links('Topical cream 50 mg',false).length);
assert(!links('Oral 20 mg PRN',false).length);
assert(html.includes('.copying .quick20'));
assert(!/localStorage|sessionStorage|indexedDB|fetch\(/.test(engine))
