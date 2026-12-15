const fs=require('fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8'),src=html.split('\n<script>')[1].split('</script>')[0];
const grab=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const cards=src.split('\n').find(l=>l.startsWith('const C='));
const dom={},fake={now:()=>1000},document={createElement:()=>({querySelector:k=>dom[k],classList:{add(){}},remove(){delete dom['#clock21']}})};
dom['.mcol']={prepend:e=>dom['#clock21']=e};for(const id of ['b','span','button'])dom[id]={};
const {e,C,tools}=new Function('store','$','document','Date','setInterval','clearInterval',cards+'\nconst esc=s=>String(s),links13=()=>"",items13=()=>[];let DGSUB="bp";'+grab('const suite14=','function panel14(')+grab('const barrio17=','const places13=')+grab('const emergency21=','function page13(')+';return {e:emergency21,C,tools:suite14.tools}')({get:()=>null},sel=>dom[sel],document,fake,()=>1,()=>{});
const ids=e.groups.flatMap(g=>g[1]);assert.equal(new Set(ids).size,18);
const home=e.page('');assert.equal(e.page('invalid'),home);
for(const id of ids){
 assert(home.includes('#emergency/'+id),id);
 const page=e.page(id);
 for(const t of ['Act now','Reassess after','Before transfer','Full protocols','timer21','Resource check'])assert(page.includes(t),id+t);
 assert(!page.includes('undefined'));
 for(let [,path] of page.matchAll(/href="#([^"]+)"/g)){
 let [base,sub]=path.split('/');
 if(base==='calculators'&&sub)assert(tools.some(t=>t.id===sub)||['weightdose','pump'].includes(sub),path);
 else assert(['calculators','barrio','emergency'].includes(base)||C.some(c=>c.id===base),path)
 }
}
assert(e.page('bp').includes('#dripcalc/nicardipine'));
dom['#timer21']={elements:{minutes:{value:'2'}},reset(){}};e.wire();
dom['#timer21'].onsubmit({preventDefault(){}});assert.equal(dom.b.textContent,'2:00');
fake.now=()=>120999;e.tick();assert.equal(dom.b.textContent,'0:01');
fake.now=()=>121025;e.tick();assert.equal(dom.b.textContent,'Reassess now');dom.button.onclick();assert(!dom['#clock21']);
console.log('18 emergency pathways, topic links, calculators, countdown and stop passed');
