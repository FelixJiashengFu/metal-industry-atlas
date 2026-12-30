/* Optional UI smoke suite. Uses an existing Playwright runtime. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const target=process.argv[2]||path.resolve(__dirname,'../docs/index.html');
const url=target.startsWith('https://')?target:pathToFileURL(path.resolve(target)).href;
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.MA_CHROME||undefined});
 try{
  const errors=[],p=await browser.newPage({viewport:{width:1440,height:940}});
  p.on('pageerror',err=>errors.push(err.message));
  p.on('requestfailed',r=>errors.push(r.url().slice(0,130)));
  p.on('response',r=>{if(r.status()>=400)errors.push([r.url().slice(0,120),r.status()])});
  p.setDefaultTimeout(7000);
  const go=async hash=>{await p.goto(url+'#'+hash);await p.waitForFunction(()=>document.querySelector('h1'))};
  await go('home');
  assert(await p.locator('h1').innerText()==='金属工业图谱');
  assert(await p.evaluate(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0)));
  await p.locator('.lg').click();
  await p.waitForSelector('.flow');
  assert.equal(await p.locator('.flow details').count(),8);
  await p.locator('[data-do=steps]').click();
  assert.equal(await p.locator('.flow details[open]').count(),8);
  await p.locator('.stepInfo a').first().click();await p.waitForSelector('.eyebrow:text("P077")');
  await p.locator('[data-do="up"]').click();await p.waitForSelector('.flow');
  await p.locator('.brand').first().click();await p.waitForSelector('.hero');
  await p.locator('.hero input').fill('316L');await p.locator('.hero input').press('Enter');
  await p.waitForSelector('.line');
  assert.equal(await p.locator('.mainline').first().getAttribute('href'),'#M30');
  await p.locator('.mainline').first().click();await p.waitForSelector('.detailhead');
  await p.locator('button[data-comp=M30]').click();await p.locator('button[data-save=M30]').click();
  await p.reload();await p.waitForSelector('.detailhead');
  assert.equal(await p.locator('button[data-save=M30]').getAttribute('aria-pressed'),'true');
  await go('M29');await p.waitForSelector('[data-comp=M29]');await p.locator('button[data-comp=M29]').click();
  await p.locator('a[href="#compare"]').first().click();await p.waitForSelector('.cmp');
  assert.equal(await p.locator('.cmp thead th').count(),3);
  await p.locator('[data-remove=M30]').click();await p.locator('[data-do=clear]').click();
  await p.waitForSelector('.empty');
  await p.keyboard.press('Control+k');await p.locator('#searchBox input').fill('GB/T 6414-2017');
  await p.waitForSelector('#quick a[href="#G42124X3"]');await p.keyboard.press('Escape');
  await go('all?q=notinthisguide123456789'); await p.waitForSelector('.empty');
  await go('tools?tool=mass');await p.waitForSelector('#calc');
  assert.match(await p.locator('.answer').innerText(),/141\.3/);
  await p.selectOption('[name=shape]','pipe');await p.fill('[name=t]','40');
  assert.match(await p.locator('.answer').innerText(),/两倍壁厚/);
  await p.fill('[name=t]','');assert.match(await p.locator('.answer').innerText(),/检查/);
  await p.fill('[name=t]','-1');assert.match(await p.locator('.answer').innerText(),/检查/);
  await go('r');await p.waitForSelector('[data-facet=inm]');
  await p.selectOption('[data-facet=inm]','M08');
  await p.waitForFunction(()=>location.hash.includes('inm=M08')&&document.querySelector('.reshead').textContent.includes('重置'));
  await p.selectOption('[data-facet=inp]','P218');
  await p.waitForFunction(()=>document.querySelector('[data-facet=inp]').value==='P218'&&location.hash.includes('inp=P218'));
  await p.selectOption('[data-facet=inq]','Q23');
  await p.waitForFunction(()=>location.hash.includes('inq=Q23')&&document.querySelectorAll('a.mainline').length===3);
  assert.deepEqual(await p.locator('.mainline').evaluateAll(list=>list.map(a=>a.hash)),['#R001','#R008','#R187']);
  await go('d?inp=P236');await p.waitForSelector('.mainline[href="#D48"]');
  assert((await p.locator('.mainline').count())<10);
  await go('s?inregion='+encodeURIComponent('加拿大'));await p.waitForSelector('.mainline[href="#CSAG164"]');
  await go('H01');await p.waitForSelector('.toc');
  await p.locator('.toc button').nth(1).click();
  assert.match(await p.evaluate(()=>document.activeElement.textContent),/完整年度/);
  await p.locator('.shares a').click();await p.waitForSelector('.detailhead h1:text("World Steel")');
  await go('H13');await p.waitForSelector('.prose');
  await p.locator('.prose a[href="#HPDC"]').first().click();await p.waitForSelector('.detailhead h1:text("Detection of Porosity")');
  await go('R001');await p.waitForSelector('.flow');
  assert((await p.locator('.relist a[href="#D29"]').count())===1);
  await go('n?inm=M53');await p.waitForSelector('.mainline');
  assert((await p.locator('.mainline').count())>=8);
  await go('b');await p.waitForSelector('.pagination');
  await p.locator('.pagination [aria-label="下一页"]').click();
  await p.waitForSelector('.pagination a[aria-current="page"]:text-is("2")');
  await go('tools?tool=mass');await p.waitForSelector('#calc');
  const calc=await p.evaluate(()=>{
    const outputs={};
    for(const [k,t] of Object.entries(mathTools)){
       const config=t.form('plate');
       const input=Object.fromEntries(config.map(f=>[f.name,f.values?(k==='mass'?'plate':Object.keys(f.values)[0]):f.value]));
       const [name,val,unit,text]=t.run(input);
       outputs[k]=[val,text];
    }
    return outputs
  });
  assert(Math.abs(calc.mass[0]-141.3)<1e-9);
  assert.equal(calc.cost[0],6000);assert.match(calc.cost[1],/800/);
  assert(Math.abs(calc.yield[0]-2500.8)<1e-9);
  assert(Math.abs(calc.bend[0]-(130+1.9*Math.PI))<1e-8);
  assert.equal(calc.fit[0],'7 至 41');
  assert(Math.abs(calc.zinc[0]-275/14.266)<1e-8);
  assert(Math.abs(calc.paint[0]-120*80/650/.75)<1e-9);
  assert(Math.abs(calc.capability[0]-4/3)<1e-9);
  assert(Math.abs(calc.turning[0]-2000/Math.PI)<1e-9);
  assert(Math.abs(calc.ce[0]-(0.18+1.35/6+0.08/5+0.10/15))<1e-9);
  assert(Math.abs(calc.pren[0]-24.77)<1e-9);
  assert(Math.abs(calc.heatinput[0]-0.9152)<1e-9);
  assert(Math.abs(calc.milling[0]-96/Math.PI)<1e-9);
  assert(Math.abs(calc.thermal[0]-120)<1e-9);
  for(const tk of ['mass','cost','bend','fit','capability','ce','pren','heatinput','milling','thermal']){
   await go('tools?tool='+tk);await p.waitForSelector('.vizBox svg');
  }
  await go('atlas');await p.waitForSelector('.stagePipeline .stageBtn');
  assert.equal(await p.locator('.stagePipeline .stageBtn').count(),8);
  const totalStageProcs=await p.evaluate(()=>T.p.reduce((acc,x)=>acc+(typeof stageOfProcess(x)==='number'?1:0),0));
  assert.equal(totalStageProcs,342);
  await p.locator('.stagePipeline .stageBtn').nth(2).click();
  await p.waitForFunction(()=>location.hash.includes('stage=2'));
  await go('atlas?tab=triage');await p.waitForSelector('.triageGrid .triageCard');
  assert.equal(await p.locator('.triageGrid .triageCard').count(),82);
  await p.locator('.triageChips a').nth(1).click();
  await p.waitForFunction(()=>location.hash.includes('cat=cracks')&&document.querySelectorAll('.triageCard').length>5&&document.querySelectorAll('.triageCard').length<82);
  await go('atlas?tab=props');await p.waitForSelector('.propPanels .propChart');
  assert(await p.locator('.pbVal a[href^="#tools?tool=mass&rho="]').count()>=15);
  assert(await p.locator('.pbVal a[href^="#tools?tool=pren&preset="]').count()===6);
  await go('forms?form=itp&route=R001');await p.waitForSelector('.formTable tbody tr');
  assert.equal(await p.locator('.formTable tbody tr').count(),7);
  await p.locator('[data-form-act=add-row]').click();
  assert.equal(await p.locator('.formTable tbody tr').count(),8);
  await go('forms?form=routing&route=R001');await p.waitForSelector('.formTable tbody tr');
  assert.equal(await p.locator('.formTable tbody tr').count(),8);
  await go('forms?form=ncr&defect=D40');await p.waitForSelector('.formMD');
  assert.match(await p.locator('.formMD').inputValue(),/D40/);
  await go('R001');await p.waitForSelector('.flowGraph .flowNode');
  assert.equal(await p.locator('.flowGraph .flowNode').count(),8);
  await p.locator('.flowGraph .flowNode').nth(2).click();
  await p.waitForFunction(()=>document.querySelector('.flow details[data-step-idx="2"]').open===true);
  assert((await p.locator('.flow details[data-step-idx="6"] .stepDefects a[href="#D29"]').count())===1);
  assert((await p.locator('.relist a[href="#D29"]').count())===1);
  await go('compare?ids=M29,M30,M35');await p.waitForSelector('[data-do=diffonly]');
  await p.locator('[data-do=diffonly]').click();
  await p.waitForSelector('.cmp.diffOnly');
  await p.keyboard.press('Control+k');await p.locator('#searchBox input').fill('316L');
  await p.waitForSelector('#quick a');
  await p.keyboard.press('ArrowDown');
  await p.waitForSelector('#quick a.active');
  await p.keyboard.press('Enter');
  await p.waitForSelector('.detailhead');
  await p.waitForFunction(()=>location.hash==='#M30');
  const report=await p.evaluate(()=>{
   const bad=[],count={};
   for(const r of all){
     const html=detail(r).replace(/data:image\/webp;base64,[^"]+/g,'model');
     if(r.type==='g'&&/\[\[\w+\]\]/.test(html))bad.push(r.id+' guide markup');
     if(html.includes('undefined')||html.includes('NaN')||!html.includes(r.id))bad.push(r.id);
     count[r.type]=(count[r.type]||0)+1;
   }
   return {count,bad};
  });
  assert.deepEqual(report.bad,[]);
  for(const width of [320,390,768,921,1024,1440]){
   await p.setViewportSize({width,height:900});
   const extra=await p.evaluate(()=>{
    const issues=[];
    const keys=['home','atlas','atlas?tab=triage','atlas?tab=props','forms','forms?form=itp&route=R001','R001','R030','M53','m','p','r','s','q','b','n','all?q=6063-T6','tools?tool=cost','tools?tool=mass','tools?tool=ce','tools?tool=pren','tools?tool=heatinput','tools?tool=milling','tools?tool=thermal','compare?ids=M29,M30,M35','about'];
    if(T.d.length)keys.push('d',T.d[0].id);
    if(T.g.length)keys.push('g',...T.g.map(x=>x.id));
    for(const key of keys){
      history.replaceState(null,'','#'+key);render();
      if(document.body.scrollWidth>innerWidth+1)issues.push([key,innerWidth,document.body.scrollWidth]);
      const h=document.querySelector('h1');if(!h||!h.textContent)issues.push([key,'missing h1']);
      if(key==='home'){
        for(const n of [...document.querySelectorAll('.model .leader span')]){
          const box=n.getBoundingClientRect(),search=document.querySelector('.intro .search').getBoundingClientRect();
          if(box.left<0||box.right>innerWidth||box.left<search.right&&box.top<search.bottom&&box.bottom>search.top)issues.push([innerWidth,n.textContent,'collision']);
        }
      }
    }
    return issues
   });
   assert.deepEqual(extra,[]);
  }
  await p.setViewportSize({width:390,height:852});await go('home');await p.waitForSelector('.hero');
  await p.locator('[data-do=menu]').click();await p.locator('#nav a[href="#p"]').click();await p.waitForSelector('.groupLinks');
  await p.locator('.groupLinks a').nth(2).click();await p.waitForSelector('.groupLinks a.here:not([href="#p"])');
  await p.locator('#main .search input').fill('不可能的工艺示例');
  await p.locator('#main .search button').click();await p.waitForSelector('.empty');
  assert.deepEqual(errors,[]);
  console.log('PASS',target,JSON.stringify(report.count),'6 viewports, navigation, filtering, atlas, triage, props, forms, comparison, bookmarks, 14 calculators+SVG, invalid inputs, all detail renderers');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
