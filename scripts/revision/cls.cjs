const { chromium, devices } = require('playwright');
const url = process.argv[2] || 'http://localhost:8765/';
(async () => {
  const b = await chromium.launch();
  for (const [name, opts] of [['desktop',{viewport:{width:1350,height:940}}],['movil',devices['Pixel 7']],['laptop',{viewport:{width:1280,height:720}}]]) {
    const ctx = await b.newContext(opts); const p = await ctx.newPage();
    await p.addInitScript(() => { window.__s=[]; new PerformanceObserver(l=>{for(const e of l.getEntries()){ window.__s.push({v:e.value,t:Math.round(e.startTime),inp:e.hadRecentInput,y:scrollY,src:e.sources.map(s=>{const n=s.node;let d=n?(n.nodeName+(n.id?'#'+n.id:'')+(n.className&&typeof n.className=='string'?'.'+n.className.split(' ').slice(0,2).join('.'):'')):'?';return d+` ${s.previousRect.y|0}->${s.currentRect.y|0} h${s.previousRect.height|0}->${s.currentRect.height|0}`})})}}).observe({type:'layout-shift',buffered:true}); });
    await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(2500);
    const H = await p.evaluate(()=>document.body.scrollHeight);
    for (let y=0;y<H;y+=300){ await p.mouse.wheel(0,300); await p.waitForTimeout(250);} await p.waitForTimeout(1500);
    const s = await p.evaluate(()=>window.__s);
    // session windows
    let max=0,cur=0,last=-1e9,first=0; for(const e of s.filter(e=>!e.inp)){ if(e.t-last>1000||e.t-first>5000){cur=0;first=e.t} cur+=e.v; last=e.t; max=Math.max(max,cur);} 
    console.log('=== '+name+' CLS≈'+max.toFixed(3)+' entries '+s.length);
    for (const e of s) if(e.v>0.001) console.log(e.v.toFixed(4), 't'+e.t, 'y'+e.y, e.inp?'INPUT':'', e.src.join(' | '));
    await ctx.close();
  }
  await b.close();
})();
