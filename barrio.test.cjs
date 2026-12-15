const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const src=html.split('\n<script>')[1].split('</script>')[0];
new Function(src);
const data=src.split('\n').find(s=>s.startsWith('const C='));
const dom={},mem={},store={get:k=>mem[k],set:(k,v)=>mem[k]=v};
const app=new Function('store','$',data+'\nlet DGSUB="";const esc=s=>s;'+src.slice(src.indexOf('const barrio17='),src.indexOf('const places13='))+';return {...barrio17,C,view:id=>{DGSUB=id;return barrio17.page()}}')(store,k=>dom[k]);
const {guides,urgent,kit,view,advice,C}=app;
assert.equal(guides.length,20);assert.equal(urgent.length,18);assert.equal(Object.keys(kit).length,19);
const pages=['','resources','emergency','symptoms','disposition',...guides.map(g=>g[0]),...urgent.map(e=>'er-'+e[0])];
assert.equal(new Set(pages).size,pages.length);
for(const id of pages){
 const page=view(id);assert(!page.includes('undefined'));
 for(const [,href] of page.matchAll(/href="#([^"]+)"/g)){
 const [a,b='']=href.split('/');
 assert(a==='barrio'?pages.includes(b):['home','opd','calculators'].includes(a)||C.some(c=>c.id===href),href)
 }
}
for(const g of [...guides,...urgent]){
 const id=g.length===10?g[0]:'er-'+g[0],s=view(id);
 for(const k of g.at(-1).split(' '))assert(s.includes('href="#'+k+'"'),k);
 for(const k of g[g.length===10?5:3].split(' '))assert(kit[k],k);
 assert(s.includes('Unconfirmed'));assert(s.includes('Before transfer'));
}
for(let i=0;i<243;i++){
 const v=Array.from({length:5},(_,j)=>['','yes','no'][Math.floor(i/3**j)%3]);
 assert.equal(advice(v).startsWith('Emergency ·'),v[0]==='yes');
 assert.equal(advice(v).startsWith('Outpatient review'),v.join()==='no,no,no,no,yes');
}
for(const k of Object.keys(kit))dom['#br-'+k]={value:''};
dom['#bform']={};dom['#bsaved']={};dom['#bclear']={};app.wire();
dom['#br-ecg'].value='no';dom['#br-ride'].value='yes';dom['#bform'].onchange();
assert(view('chest').includes('Unavailable · ECG'));assert(view('resources').includes('value="no" selected'));assert(view('chest').includes('Available · Ambulance'));
dom['#bclear'].onclick();assert(!view('chest').includes('Unavailable ·'));
const old=JSON.stringify(mem);
dom['#bcheck']={};dom['#bresult']={};for(let i=0;i<5;i++)dom['#bc-'+i]={value:'yes'};
app.wire();dom['#bcheck'].onchange();assert(dom['#bresult'].textContent.startsWith('Emergency'));dom['#bcheck'].onreset();
assert.equal(dom['#bresult'].textContent,advice([]));assert.equal(JSON.stringify(mem),old);
console.log('Passed 43 views, 243 disposition combinations, clinical links, resource settings and reset');
