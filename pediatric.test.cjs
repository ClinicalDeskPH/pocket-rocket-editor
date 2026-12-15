const fs=require('fs'),assert=require('node:assert/strict')
const s=fs.readFileSync(process.argv[2]||'index.html','utf8')
const {calc,page,output}=new Function(s.slice(s.indexOf('const pedia24='),s.indexOf('function page13('))+';return pedia24')()
const base={prior:'none',weight:32,age:9,form:'liquid',drug:'azi',strength:'200/5',step:'0.1',confirm:true}
const dose=o=>calc({...base,...o})
assert.equal(dose({}).quantity,8)
assert.equal(dose({strength:'100/5'}).quantity,16)
assert.equal(dose({weight:55}).mg,500)
assert(dose({form:'tablet',tablet:250,suitable:true,split:true}).blocked)
assert.equal(dose({form:'tablet',tablet:250,suitable:true,weight:25}).quantity,1)
assert(dose({form:'tablet',tablet:250,suitable:true,weight:12.5}).blocked)
assert.equal(dose({form:'tablet',tablet:250,suitable:true,weight:12.5,split:true}).quantity,0.5)
assert(dose({weight:21}).blocked)
assert.equal(dose({weight:21,step:'0.25'}).quantity,5.25)
assert.equal(dose({drug:'para',strength:'120/5'}).quantity,20)
assert.equal(dose({drug:'para',weight:74,strength:'250/5'}).total,4000)
assert.equal(dose({drug:'ibu',weight:50,strength:'100/5'}).total,1200)
const custom={drug:'custom',basis:'day',rate:30,times:3,cap:320,daily:960,strength:'manual',mg:200,ml:5}
assert.equal(dose(custom).quantity,8)
for(const x of [{daily:959},{cap:319},{times:0},{times:1.5},{basis:'dose'},{mg:0},{ml:''},{daily:'-1'},{rate:'1e3'}])assert.throws(()=>dose({...custom,...x}))
for(const x of [{weight:0},{weight:'-2'},{weight:'NaN'},{weight:81},{age:12},{age:1},{age:2.5},{confirm:false},{drug:'unknown'},{strength:'125/5'},{step:'0'},{form:'tablet',tablet:250}])assert.throws(()=>dose(x))
let checks=0
for(const drug of ['para','ibu','azi'])for(let i=50;i<=800;i++)for(const step of ['1','0.5','0.25','0.1','0.01']){
 const r=dose({weight:i/10,drug,step,strength:drug==='para'?'250/5':'100/5'})
 assert(r.mg<=r.cap&&r.total<=r.dailyLimit+1e-8)
 if(!r.blocked)assert(Math.abs(r.mg-r.quantity*r.strength/r.amount)<1e-8)
 else assert(!r.quantity)
 checks++
}
assert(page().includes('form24'));assert(output(dose({})).includes('320 mg'))
console.log(checks,'dose and device checks, tablet, limit, age and validation tests passed')
assert.throws(()=>dose({prior:''}))
assert.throws(()=>dose({prior:'yes',previous:320,count:1}))
assert.throws(()=>dose({drug:'ibu',prior:'yes',previous:665,count:2}))
assert.equal(dose({drug:'ibu',prior:'yes',previous:640,count:2}).after,960)
const controls={},nodes={}
const form={elements:{namedItem:k=>controls[k]??={value:'',checked:false,focus(){}}}}
const doc={getElementById:k=>k==='form24'?form:nodes[k]??={scrollIntoView(){},innerHTML:'',textContent:''}}
const Form=class{*[Symbol.iterator](){for(const [key,field] of Object.entries(controls))yield [key,field.checked||field.value]}}
new Function('document','FormData',s.slice(s.indexOf('const pedia24='),s.indexOf('function page13('))+';pedia24.wire()')(doc,Form)
const edit=(name,value)=>{const target=form.elements.namedItem(name);Object.assign(target,{name,value});form.oninput({target});form.onchange({target})}
const submit=()=>{controls.confirm.checked=true;form.onsubmit({preventDefault(){}});return nodes.answer24.innerHTML}
edit('age','9');edit('weight','32');edit('drug','azi');edit('form','liquid');edit('strength','200/5');edit('step','0.1');edit('prior','none')
assert.match(submit(),/8 mL per dose/)
edit('form','tablet');assert.equal(nodes.answer24.innerHTML,'');assert.equal(controls.confirm.checked,false)
edit('tablet','250');controls.suitable.checked=true
assert.match(submit(),/No exact tablet/)
edit('weight','25');assert.equal(controls.suitable.checked,false);controls.suitable.checked=true
assert.match(submit(),/1 tablet/)
form.onreset();assert.equal(nodes.answer24.innerHTML,'');assert(nodes.prep24.hidden)
console.log('Prior dose guard, form events, reset and stale result clearing passed')
