const fs=require('fs'),assert=require('node:assert/strict')
const s=fs.readFileSync(process.argv[2]||'index.html','utf8')
const src=s.slice(s.indexOf('const ph22='),s.indexOf('function page13(k){'))
const lines=s.split('\n'),line=x=>lines.find(l=>l.startsWith('const '+x+'='))
const elements={phquery:{value:'',focus(){}},phgroup:{value:''},phclear:{},phresults:{}}
const {ph22:p,C}=new Function('document',[line('C'),line('GROUPS'),line('esc'),s.slice(s.indexOf('function links13('),s.indexOf('const smart18=')),src,'return {ph22,C}'].join('\n'))({getElementById:k=>elements[k]})
assert.equal(new Set(p.data.map(x=>x[0])).size,20)
for(const [id,year,group,title,who,body,ids] of p.data){
 const view=p.page(String(id))
 assert(view.includes(body)&&view.includes(who)&&view.includes('https://doh-gabay.telehealth.ph/view_guideline.php?id='+id+'"'))
 assert(p.results('',group).includes(title))
 for(const k of ids.split(' '))assert(view.includes('href="#'+k+'"')&&p.links(k).includes('#cpg/'+id+'"'),k)
}
p.wire()
elements.phquery.value='Uti'
elements.phquery.oninput()
assert(elements.phresults.innerHTML.includes('1 of 20')&&elements.phresults.innerHTML.includes('#cpg/106'))
elements.phgroup.value='Cancer'
elements.phgroup.onchange()
assert(elements.phresults.innerHTML.includes('0 of 20'))
elements.phclear.onclick()
assert(elements.phresults.innerHTML.includes('20 of 20'))
assert(p.results('NS1 dengue').includes('#cpg/121'))
assert(p.page('bad').includes('phquery'))
assert(C.find(r=>r.id==='checkup').ref2[0].rows[3][2].includes('Annual'))
assert(C.find(r=>r.id==='uti').first[1].includes('irritation'))
console.log('20 guideline summaries, topic links, source URLs and filter controls passed')
