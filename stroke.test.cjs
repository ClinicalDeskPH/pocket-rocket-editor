const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'index.html','utf8')
const code=html.split('\n<script>')[1].split('</script>')[0]
const line=k=>code.split('\n').find(l=>l.startsWith('const '+k+'='))
const grab=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))
const {C,DG,bodyMarkup}=new Function(['C','GROUPS'].map(line).join('\n')+'\n'+grab('const BR=','/* v3 calculator engine')+grab('const DL=','const places13=')+grab('function bodyMarkup','function renderCard')+code.split('\n').filter(l=>/^(function (pedSheet|tq|cqNorm)\(|const DGL=|const CQSYN=)/.test(l)).join('\n')+'\n'+grab('function sxBlock','function route(')+'\nlet DGSUB="";function addGuideEntries(){};return {C,DG,bodyMarkup}')()
const pick=id=>C.find(x=>x.id===id)
for(const id of ['stroke','ich']){
 const c=pick(id),view=bodyMarkup(c)
 assert.equal((view.match(/role="tabpanel"/g)||[]).length,3)
 assert.equal((view.match(/role="tab"/g)||[]).length,3)
 for(const o of [c.ord,...c.br])for(const k of 'DILMBO')assert(o[k]?.length)
 assert(view.includes('PH Q')&&view.includes('nicardipine'.replace(/^n/,'N')))
 assert(c.ref[0][1].includes('CPG2024.pdf'))
 for(const d of DG)for(const [key,...refs] of d.u)if(key===id)for(const ref of refs){
  const msg=ref.split('/').reduce((o,k)=>o[k],c)
  const term=({phytonadione:'vitamin K',pnss:'isotonic crystalloid'})[d.id]||d.id
  assert.equal(typeof msg,'string')
  assert(msg.toLowerCase().includes(term.toLowerCase()),d.id+' '+ref)
 }
}
const a=pick('stroke'),h=pick('ich')
assert(a.br[0].M.some(x=>x.includes('0.9 mg/kg')&&x.includes('90 mg')))
assert(a.br[0].M.some(x=>x.includes('0.25 mg/kg')&&x.includes('25 mg')))
assert(a.br[0].M.some(x=>x.includes('24 h')&&x.includes('CT/MRI')))
assert(a.br[1].M.some(x=>x.includes('NIHSS ≤3')&&x.includes('24 h')&&x.includes('day 21')))
assert(h.ord.M.some(x=>x.includes('130–150')&&x.includes('Mild to moderate')))
assert(h.ord.O.some(x=>x.includes('≥15 mL')))
assert(!JSON.stringify(h).includes('may repeat q4'))
console.log('Both stroke cards, six order tabs, drug references and safety wording passed')
