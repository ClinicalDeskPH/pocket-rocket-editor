const fs=require('fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'index.html','utf8')
const src=html.split('\n<script>')[1].split('</script>')[0]
const defs=src.split('\n').filter(s=>/^const (C|DG|DGG|BR|GROUPS|esc)=|^let VOC=|^function (flat|lev|suggest)\(/.test(s)).join('\n')
const cache=new Map(),dom={},events={}
const $=id=>dom[id]??={value:'',blur(){},addEventListener:(type,fn)=>events[id+type]=fn}
const app=new Function('store','$','document',defs+'\n'+src.slice(src.indexOf('const suite14='),src.indexOf('function renderHome('))+'\nlet DGSUB="",query="";const renderHome=()=>{},window={scrollTo(){}};return {s:smart18,set:q=>{query=q;smart18.search()},C,DG,ph22,barrio17,suite14}')({get:k=>cache.get(k),set:(k,v)=>cache.set(k,v)},$,{addEventListener:(k,f)=>events[k]=f})
const {s,C,DG,ph22,barrio17,suite14}=app
const ids=(q,f)=>s.find(q,f).map(x=>x.id)
for(const q of ['SOB','S.O.B.','DOB','shortness of breath','dyspnoea','difficulty of breathing','hirap huminga','ginahapo']){
 const a=ids(q)
 assert.deepEqual(a.slice(0,2),['emergency','barrio/breath'])
 for(const id of ['cap','copd','asthma','ahf','drugguide/salbutamol','calculators/pf','cpg/100'])assert(a.slice(0,24).includes(id),q+' '+id)
 assert.equal(a.length,new Set(a).size)
}
for(const [q,dest] of Object.entries({AGE:'age',UTI:'uti',ICH:'ich',ACS:'emergency/acs',CAP:'cap',GCS:'calculators/gcs','sakit ng tiyan':'barrio/belly','chest pain':'barrio/chest',lasix:'drugguide/furosemide','oral dose':'calculators/oral',nicardipine:'calculators/pump',NS1:'cpg/121'}))assert(ids(q).slice(0,10).includes(dest),q)
assert(!ids('AGE').includes('calculators/aog'))
assert(ids('nicardipine','Orders').includes('ich'))
for(const [q,category] of Object.entries({'SOB':'CPGs','DOB':'Drugs','ICH':'Emergency','AGE':'Symptoms','CAP':'Calculators'})){
 const hits=s.find(q,category)
 assert(hits.length&&hits.every(x=>x.cat===category))
}
s.bind()
for(const [q,term] of [['shortnes of breath','shortness of breath'],['amoxcillin','amoxicillin'],['pnuemonia','pneumonia']]){
 app.set(q);assert($('#sres').innerHTML.includes('data-id="'+term+'"'),q)
}
app.set('SOB');assert($('#sres').innerHTML.includes('href="#emergency"'))
events['#qkeydown']({key:'Enter',preventDefault(){},target:{},get ignored(){return 0}})
assert(s.history().includes('SOB'));assert.equal(cache.size,0)
const click=(a,id)=>events.click({target:{closest:()=>({dataset:{s17:a,id}})}})
click('scope','CPGs')
assert($('#sres').innerHTML.includes('href="#cpg/100"')&&!$('#sres').innerHTML.includes('href="#emergency"'))
click('forget');assert.equal(s.history(),'')
for(const k of ['calculators/pump','calculators/pump','calculators/private','home','calculators/pump'])s.visit23(k)
assert(s.frequent23().includes('IV infusion'))
assert.deepEqual(JSON.parse(cache.get('pr17_visits23')),['calculators/pump','calculators/pump'])
click('reset23');assert.equal(s.frequent23(),'')
for(const g of barrio17.guides)assert(ids(g[1],'Symptoms').includes('barrio/'+g[0]))
for(const g of barrio17.urgent)assert(ids(g[1],'Emergency').includes('emergency/'+g[0]))
for(const g of ph22.data)assert(ids(g[3],'CPGs').includes('cpg/'+g[0]))
for(const t of suite14.tools)assert(ids(t.name,'Calculators').includes('calculators/'+t.id),t.name)
console.log('Clinical search, aliases, spelling, history, privacy, filters and calculator shortcuts passed')
