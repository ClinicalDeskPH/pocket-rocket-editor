const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'index.html','utf8')
const code=html.split('\n<script>')[1].split('</script>')[0]
const line=k=>code.split('\n').find(l=>l.startsWith('const '+k+'='))
const grab=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))
const {C,DG,bodyMarkup,a}=new Function(['C','GROUPS'].map(line).join('\n')+'\n'+grab('const BR=','/* v3 calculator engine')+grab('const DL=','const places13=')+grab('function bodyMarkup','function renderCard')+code.split('\n').filter(l=>/^(function (pedSheet|tq|cqNorm)\(|const DGL=|const CQSYN=)/.test(l)).join('\n')+'\n'+grab('function sxBlock','function route(')+grab('const antibiotics25=','const pedia24=')+'\nlet DGSUB="";function addGuideEntries(){};return {C,DG,bodyMarkup,a:antibiotics25}')()
const pick=id=>C.find(x=>x.id===id)
const ids=new Set(),paths=new Set()
for(const c of C){
 const adult=a.inline27(c.id),child=a.inline27(c.id,true)
 if(!adult&&!child)continue
 ids.add(c.id)
 const body=bodyMarkup(c,a)
 assert(c.ord&&body.includes('class="ab25 inline27 noprint"'),c.id)
 if(adult)assert(body.indexOf(adult)>body.indexOf('id="s-orders"'))
 if(child)assert(c.ped&&body.indexOf(child)>body.indexOf('id="s-peds"'))
 for(const [i,m] of a.meta.entries()){
  if(!(adult+child).includes('href="#abx/'+m[0]+'"'))continue
  paths.add(m[0])
  const entry=pick('abx').ref2[i+5]
  assert((adult+child).includes(entry.h.replaceAll('&','&amp;')))
 }
 assert.equal(body.replace(adult,'').replace(child,''),bodyMarkup(c),c.id)
}
console.log('Integrated',paths.size,'pathways across',ids.size,'topics',Array.from(ids))
assert.equal(paths.size,37)
assert(!paths.has('rick'))
assert(a.inline27('cap',true).includes('#abx/pcap'))
assert(!a.inline27('cap').includes('#abx/pcap'))
assert(a.inline27('uti',true).includes('#abx/puti'))
assert(!a.inline27('uti',true).includes('preguti'))
assert(!a.inline27('anc').includes('postpartum'))
assert(a.inline27('cs').includes('postpartum'))
assert(html.includes('.copying .inline27{display:none!important}'))
const example=pick('abx').ref2[5].rows[2]
example[1]='Check <updated> treatment'
assert(a.inline27('cap').includes('Check &lt;updated&gt; treatment'))
const guide=pick('abx');guide.ref2=guide.ref2.slice(0,5)
assert.match(a.inline27('cap'),/unavailable/)
assert(!a.inline27('ich'))
const home=grab('function home27()', 'function page13(')
const draw=new Function('getRecent','homeModeHtml','smart18','links13','VER',grab('const places13=', 'function items13(')+home+'return home27()')
const page=draw(()=>['cap'],()=>'<strong>OPD</strong>',{history:()=>'history',frequent23:()=>'frequent'},()=>'<em>cap</em>','v2.8')
for(const k of ['emergency','calculators','drugguide','abx','opd','ward','pediatrics','obgyn','barrio','documents','cpg','calculators/pediatric','safety','moonlighting','favorites','recent','library'])assert(page.includes('href="#'+k+'"'),k)
assert.equal((page.match(/<details/g)||[]).length,3)
assert.equal((page.split('<details')[0].match(/href=/g)||[]).length,6)
console.log('Home sections and order isolation passed')

const primary=page.split('<details')[0]
assert.deepEqual([...primary.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]),['opd','emergency','calculators','drugguide','library','favorites'])
assert(primary.includes('<strong>OPD</strong>')&&primary.includes('<strong>ER</strong>'))
console.log('OPD and ER are the first two direct shortcuts')

assert(page.includes('More resources')&&page.includes('Display settings'))
assert(page.indexOf('#abx')>page.indexOf('More resources'))
assert(page.includes('Recently viewed')&&page.includes('My shortcuts'))
assert(draw(()=>[],()=>'',{history:()=>'',frequent23:()=>''},()=>'', 'v2.8').includes('Topics you open'))
console.log('Dashboard links, settings and empty history passed')

const area=new Function('items13','links13',grab('function cases281(', 'function page13(')+';return cases281')(
 er=>er==='emergency'?['arrest','dripcalc','sepsis','vent','ivf']:['abx','pedscalc','uti','drugguide','cap','renal'],
 ids=>ids.map(id=>'<a href="#'+id+'">'+id+'</a>').join(''))
for(const er of [false,true]){
 const [before,after]=area(er).split('<details class="resources281">')
 assert(before.includes(er?'#arrest':'#uti')&&before.includes(er?'#sepsis':'#cap'))
 for(const k of ['abx','cpg','barrio/'+(er?'emergency':'symptoms'),'calculators',er?'dripcalc':'pedscalc']){
  assert(!before.includes('#'+k))
  assert.equal(after.split('href="#'+k+'"').length,2)
 }
}
assert(!grab('function page13(k){','function isHub13(').includes("if(k==='opd'||k==='library')"))
assert(code.includes("if(k==='opd')return h+cases281(false)"))
const erPage=grab('function page(id){',' const [key,title,first,kit,ids]=e')
assert(erPage.indexOf('id="paths21"')>=0&&erPage.indexOf('id="paths21"')<erPage.indexOf('cases281(true)'))
console.log('Case order and collapsed reference links passed')
