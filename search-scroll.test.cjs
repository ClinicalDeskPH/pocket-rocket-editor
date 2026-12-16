const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(process.argv[2]||'index.html','utf8')
const start=src.indexOf('function scrollSearch291(){')
const fn=src.slice(start,src.indexOf('scrollSearch291();',start)+18)
for(const width of [390,1200]){
 let folded=false,height=0,frame
 const events={},on=(k,cb)=>events[k]=cb
 const spacer={style:{},setAttribute(){}}
 const search={contains:n=>n===search,addEventListener:on}
 const header={get offsetHeight(){return folded?53:width===390?117:65},querySelector:()=>search,after:s=>assert.equal(s,spacer),classList:{toggle:(c,v)=>folded=v}}
 const win={innerWidth:width,innerHeight:700,scrollY:0,addEventListener:on}
 const doc={querySelector:()=>header,createElement:()=>spacer,documentElement:{scrollHeight:2400}}
 new Function('document','window','requestAnimationFrame','setH',fn)(doc,win,f=>{frame=f;return 1},()=>height=header.offsetHeight)
 function scroll(v,expected){win.scrollY=v;events.scroll();frame();assert.equal(folded,expected)}
 scroll(55,false);scroll(120,true)
 assert.equal(height,53);assert.equal(height+parseInt(spacer.style.height),width===390?117:65)
 scroll(115,true);scroll(100,false);scroll(140,true)
 doc.activeElement=search;events.focusin();assert(!folded)
 scroll(580,false);doc.activeElement=null;events.focusout();scroll(610,true)
 scroll(1900,true);scroll(1700,true);scroll(1680,false);scroll(0,false)
 scroll(110,true);events.hashchange();assert(!folded);scroll(200,true)
 win.innerWidth+=50;events.resize();assert(!folded)
}
console.log('Search scroll, focus, bounce, route changes, resize and header spacing passed')
