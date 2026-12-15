const fs=require('node:fs'),assert=require('node:assert/strict');
const file=process.argv[2]||'index.html',html=fs.readFileSync(file,'utf8');
const src=html.split('\n<script>')[1].split('</script>')[0];new Function(src);
const parts=src.split('\n').filter(s=>/^const (C|DG|DGG|BR|GROUPS|esc)=|^let VOC=|^function (flat|lev|suggest)\(/.test(s)).join('\n');
const {C,DG,smart,view}=new Function(parts+'\n'+src.slice(src.indexOf('const suite14='),src.indexOf('function renderHome('))+'\nlet DGSUB="",query="";const store={get:()=>null},getPins=()=>[];return {C,DG,smart:smart18,view:q=>{query=q;return smart18.results()}}')();
const {find,dose,duplicates,review}=smart;
assert.equal(C.length,240);assert.equal(DG.length,373);
for(const c of C){assert(review(c).includes('pending'));assert(c.ref?.length);assert(c.t&&c.id)}
assert.equal(new Set(C.map(c=>c.id)).size,C.length);
for(const [q,id] of [['MI','stemi'],['heart attack','nsteacs'],['lagnat','barrio/fever'],['Biogesic','drugguide/paracetamol'],['ventolin','drugguide/salbutamol'],['anion gap','calculators/gap'],['ACS','stemi'],['pneumonia','cap'],['cva','stroke']]){
 const list=find(q);console.log(q,list.slice(0,3).map(h=>h.id));assert(list.slice(0,6).some(x=>x.id===id),id)
}
assert.match(view('pnuemonia'),/Possible spelling.*pneumonia/);
assert(find('nicardipine','Orders').some(h=>h.id==='ich'));
assert(find('paracetamol','Pediatric').length);
assert(!view('<script>').includes('<script>'));
assert.match(dose(['20','4','30','19','100','mg']),/Single dose.*Daily total/);
assert.match(dose(['20','4','0','20','80','mg']),/Within/);
assert.match(dose(['20','1.3','0','20','80','mg']),/Check/);
assert.match(duplicates('Calpol\nBiogesic'),/duplicate/);
assert.match(duplicates('Ventolin\nAlbuterol'),/duplicate/);
assert(smart.safety().includes('240 topics'));assert(smart.favorites().includes('New folder'));
console.log('Undated citation titles',C.filter(c=>!smart.years(c).length).length);
assert.match(dose(['0.1','3','0','0.1','0.3','mg']),/0.3 mg.*Within/);
assert.match(dose(['0.1','3','0.000001','0.1','0.3','mg']),/exceeds/);
assert.match(dose(['0.1','3','0.0000001','0.1','0.3','mg']),/Check/);
for(const d of DG){assert(d.id&&d.nm);assert(d.u.every(([id])=>C.some(c=>c.id===id)),d.id)}
