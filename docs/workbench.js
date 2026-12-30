'use strict';
/* Interactive Atlas Workbench (#atlas) and Offline Forms Generator (#forms).
 * Uses only window.ATLAS data already compiled into docs/data.js (100% offline).
 */
const ATLAS_STAGES=[
 {id:0,name:'矿料与冶炼',en:'FEED & SMELTING',groups:['矿物与炉料','钢铁冶炼','精炼与制坯','有色提取与精炼']},
 {id:1,name:'熔化与铸造',en:'MELTING & CASTING',groups:['熔化与铸造']},
 {id:2,name:'轧锻与成形',en:'FORMING & CUTTING',groups:['轧制与锻造','挤压、拉拔与管材','下料与板料成形','特种成形与切割']},
 {id:3,name:'切削与精密',en:'MACHINING & FINISH',groups:['机械切削与精整','电、化学与精密加工']},
 {id:4,name:'连接与装配',en:'JOINING & ASSEMBLY',groups:['熔焊与压力焊','固相连接与钎焊','机械连接与装配','专用成形与装配']},
 {id:5,name:'热处理与表处',en:'HEAT & SURFACE',groups:['整体热处理','表层硬化','表面准备与转化','金属镀覆','涂装与沉积']},
 {id:6,name:'粉末与增材',en:'PM & ADDITIVE',groups:['粉末冶金','金属增材']},
 {id:7,name:'交付·修复与回收',en:'DELIVERY & CIRCULAR',groups:['修复与再制造','工程方法与交付','回收与资源效率']}
];
const pStage=new Map();
for(const s of ATLAS_STAGES)for(const g of s.groups)pStage.set(g,s.id);
const stageOfProcess=p=>pStage.get(p.group)??7;

const TRIAGE_CATS=[
 {id:'cracks',name:'裂纹与开裂',ids:'D05 D15 D18 D21 D31 D39 D40 D41 D57 D61 D63 D65 D72 D74 D79'},
 {id:'porosity',name:'气孔·疏松与泄漏',ids:'D01 D02 D03 D08 D09 D37 D45 D46 D77'},
 {id:'distortion',name:'变形与尺寸超差',ids:'D06 D11 D16 D19 D20 D25 D26 D27 D43 D54 D78 D81 D82'},
 {id:'surface',name:'镀涂层与表面异常',ids:'D12 D17 D23 D24 D28 D30 D42 D47 D48 D49 D50 D51 D52 D53 D55 D56 D58 D59 D60 D62'},
 {id:'property',name:'硬度·组织与性能漂移',ids:'D07 D22 D29 D32 D33 D34 D68 D69 D70 D75'},
 {id:'wear',name:'磨损·剥落与卡滞异响',ids:'D64 D66 D67 D73'},
 {id:'metallurgy',name:'冶金夹杂·偏析与混料',ids:'D04 D10 D13 D14 D35 D36 D38 D44 D76'},
 {id:'powder',name:'粉末冶金与增材异常',ids:'D71 D72 D73 D74 D75 D76 D77 D78 D79 D80 D81 D82'}
];
const triageSets=TRIAGE_CATS.map(c=>({...c,set:new Set(ids(c.ids))}));
function catsOfDefect(id){return triageSets.filter(c=>c.set.has(id)).map(c=>c.id)}
function stagesOfDefect(d){
 const st=new Set();
 for(const x of list(d.applies)){
  if(x.type==='p')st.add(stageOfProcess(x));
  else if(x.type==='r')for(const p of list(x.path))st.add(stageOfProcess(p));
 }
 return st;
}

function stageMetrics(){
 const procs=ATLAS_STAGES.map(()=>[]);
 for(const p of T.p)procs[stageOfProcess(p)].push(p);
 const routes=ATLAS_STAGES.map(()=>[]);
 const trans=new Map();
 for(const r of T.r){
  const seq=[...new Set(list(r.path).map(stageOfProcess))];
  for(const s of seq)routes[s].push(r);
  for(let i=0;i<seq.length-1;i++){
   const k=`${seq[i]}-${seq[i+1]}`;
   trans.set(k,(trans.get(k)||0)+1);
  }
 }
 const defs=ATLAS_STAGES.map(()=>[]);
 for(const d of T.d)for(const s of stagesOfDefect(d))defs[s].push(d);
 return {procs,routes,defs,trans};
}

function chainSVG(metrics,active){
 const maxR=Math.max(1,...metrics.routes.map(a=>a.length));
 const colW=112, gap=14, x0=18, base=126, maxH=86;
 const W=x0*2+ATLAS_STAGES.length*colW+(ATLAS_STAGES.length-1)*gap;
 const nodes=ATLAS_STAGES.map((s,i)=>{
  const rc=metrics.routes[i].length, pc=metrics.procs[i].length;
  const bh=Math.max(10,Math.round(rc/maxR*maxH));
  const x=x0+i*(colW+gap), y=base-bh, isAct=i===active;
  const link=`#atlas?tab=chain&stage=${i}`;
  return `<a href="${link}" class="svgStage ${isAct?'active':''}">
   <rect x="${x}" y="${y}" width="${colW}" height="${bh}" rx="2" fill="${isAct?'#ff7133':'#3b4247'}" stroke="${isAct?'#ffb18c':'#5b6469'}" stroke-width="1.2"/>
   <text x="${x+colW/2}" y="${y-7}" text-anchor="middle" fill="${isAct?'#ff935f':'#eff1f2'}" font-size="11" font-family="SFMono-Regular,Consolas,monospace">${rc} 路线</text>
   <text x="${x+colW/2}" y="${base+17}" text-anchor="middle" fill="${isAct?'#fff':'#d1d6d9'}" font-size="11" font-weight="600">${format(i+1)} ${esc(s.name)}</text>
   <text x="${x+colW/2}" y="${base+32}" text-anchor="middle" fill="#9aa4aa" font-size="10" font-family="SFMono-Regular,Consolas,monospace">${pc} 工艺 · ${metrics.defs[i].length} 缺陷</text>
  </a>`;
 }).join('');
 return `<div class="vizBox chainViz"><svg viewBox="0 0 ${W} 170" width="100%" role="img" aria-label="八阶段工艺路线覆盖密度图" xmlns="http://www.w3.org/2000/svg">
  <line x1="${x0}" y1="${base}" x2="${W-x0}" y2="${base}" stroke="#414648"/>
  ${nodes}
 </svg></div><div class="scrollHint mobileOnly">左右滑动查看全部 8 个阶段 →</div>`;
}

function renderChain(params){
 const metrics=stageMetrics();
 const rawS=parseInt(params.get('stage'),10);
 const active=Number.isInteger(rawS)&&rawS>=0&&rawS<ATLAS_STAGES.length?rawS:0;
 const st=ATLAS_STAGES[active];
 const stProcs=metrics.procs[active];
 const stRoutes=metrics.routes[active];
 const stDefs=metrics.defs[active];
 const qCount=new Map();
 for(const r of stRoutes)for(const q of ids(r.tests))qCount.set(q,(qCount.get(q)||0)+1);
 const topQ=[...qCount.entries()].sort((a,b)=>b[1]-a[1]).slice(0,14).map(([id,c])=>({r:by(id),c})).filter(x=>x.r);
 const subGroups=new Map();
 for(const p of stProcs){
  if(!subGroups.has(p.group))subGroups.set(p.group,[]);
  subGroups.get(p.group).push(p);
 }
 return `<section class="atlasSection">
  <p class="muted">全库 ${T.p.length} 项工艺按制造链路归入 8 个阶段，动态汇总 ${T.r.length} 条产品路线与 ${T.d.length} 条缺陷的关联覆盖。点击任意阶段查看该环节工艺、代表产品与常见缺陷。</p>
  <div class="stagePipeline" role="tablist" aria-label="选择制造阶段">
   ${ATLAS_STAGES.map((s,i)=>`<a class="stageBtn ${i===active?'active':''}" role="tab" aria-selected="${i===active}" href="#atlas?tab=chain&stage=${i}">
    <span class="stNum">${format(i+1)}</span><b>${esc(s.name)}</b><small>${metrics.procs[i].length} 工艺 · ${metrics.routes[i].length} 路线</small>
   </a>`).join('')}
  </div>
  ${chainSVG(metrics,active)}
  <div class="stageDetailHead">
   <div><div class="eyebrow"><i></i> STAGE ${format(active+1)} / ${st.en}</div><h2>${esc(st.name)}</h2></div>
   <div class="stageMeta">${stProcs.length} 项工艺　·　${stRoutes.length} 条覆盖路线　·　${stDefs.length} 条关联缺陷</div>
  </div>
  <div class="stageGrid">
   <div class="stageCol"><h3>工艺子组与条目 <small>${stProcs.length}</small></h3>
    ${[...subGroups].map(([g,items],gi)=>`<details ${gi===0?'open':''}><summary>${esc(g)} <span>${items.length}</span>${icon('down',14)}</summary>
     <div class="stageListCompact">${items.map(p=>`<a href="#${p.id}">${sym(p.id)}<span>${esc(p.name)}</span></a>`).join('')}</div></details>`).join('')}
   </div>
   <div class="stageCol"><h3>经过此阶段的产品路线 <small>${stRoutes.length}</small></h3>
    <p class="muted">展示前 ${Math.min(24,stRoutes.length)} 条（列表内可滚动）；点单条工艺可在产品库做组合交集筛选。</p>
    <div class="stageListCompact routeList">${stRoutes.slice(0,24).map(r=>`<a href="#${r.id}">${sym(r.id)}<span>${esc(r.name)}</span></a>`).join('')||'<p class="muted">当前阶段暂无直接路线。</p>'}</div>
    ${stRoutes.length>24?`<a class="stageMore" href="#r">查看全部 ${T.r.length} 条产品路线 ${icon('arrow',14)}</a>`:''}
   </div>
   <div class="stageCol"><h3>相关缺陷与高频检验 <small>${stDefs.length} / ${topQ.length}</small></h3>
    <div class="stageSubBlock"><h4>关联缺陷</h4>
     <div class="stageChips">${stDefs.map(d=>`<a class="chip" href="#${d.id}">${sym(d.id)} ${esc(d.name)}</a>`).join('')||'<p class="muted">暂无直接绑定缺陷，可在缺陷分诊台按现象查找。</p>'}</div>
    </div>
    <div class="stageSubBlock"><h4>关联路线高频检验线索</h4>
     <div class="stageChips">${topQ.map(({r,c})=>`<a class="chip" href="#${r.id}">${sym(r.id)} ${esc(r.name)} <b>${c}</b></a>`).join('')||'<p class="muted">暂无。</p>'}</div>
    </div>
   </div>
  </div>
 </section>`;
}

function renderTriage(params){
 const cat=params.get('cat')||'';
 const stageParam=params.get('stage');
 const stIdx=stageParam!==null&&stageParam!==''&&Number.isInteger(Number(stageParam))?Number(stageParam):-1;
 const q=(params.get('q')||'').trim();
 const covered=new Set(triageSets.flatMap(c=>[...c.set]));
 const pool=q?find(q,T.d):T.d;
 const byStage=stIdx>=0&&stIdx<ATLAS_STAGES.length?pool.filter(d=>stagesOfDefect(d).has(stIdx)):pool;
 const catCounts=new Map(triageSets.map(c=>[c.id,byStage.filter(d=>c.set.has(d.id)).length]));
 const uncat=byStage.filter(d=>!covered.has(d.id));
 const filtered=cat==='other'?uncat:cat?byStage.filter(d=>triageSets.find(c=>c.id===cat)?.set.has(d.id)):byStage;
 const href=o=>link('atlas',{tab:'triage',cat:o.cat??cat,stage:o.stage!==undefined?(o.stage>=0?String(o.stage):''):(stIdx>=0?String(stIdx):''),q:o.q??q});
 return `<section class="atlasSection">
  <p class="muted">按现场看到的现象快速锁定候选缺陷。支持与制造阶段、关键词叠加筛选；点「加入对比」可在对比页并排辨析竞争假设，点「带入 NCR」直接生成不合格调查草案。</p>
  <div class="triageFilterBar">
   <div class="triageChips" role="group" aria-label="按现场现象分类">
    <a class="tChip ${!cat?'active':''}" href="${href({cat:''})}">全部现象 <b>${byStage.length}</b></a>
    ${triageSets.map(c=>`<a class="tChip ${cat===c.id?'active':''}" href="${href({cat:c.id})}">${esc(c.name)} <b>${catCounts.get(c.id)}</b></a>`).join('')}
    ${uncat.length?`<a class="tChip ${cat==='other'?'active':''}" href="${href({cat:'other'})}">其他 <b>${uncat.length}</b></a>`:''}
   </div>
   <div class="triageControls">
    <label>制造阶段 <select data-triage-stage aria-label="按制造阶段筛选缺陷">
     <option value="">全部阶段</option>
     ${ATLAS_STAGES.map((s,i)=>`<option value="${i}" ${stIdx===i?'selected':''}>${format(i+1)} ${esc(s.name)}</option>`).join('')}
    </select></label>
    <form class="triageSearch" data-triage-search role="search">${icon('search',17)}
     <input name="q" type="search" value="${esc(q)}" placeholder="搜索现象、部位或牌号…">
     <button type="submit">筛选</button>
    </form>
   </div>
  </div>
  <div class="reshead"><b>${filtered.length} 条候选缺陷</b>${cat||stIdx>=0||q?`<a href="#atlas?tab=triage">重置筛选 ×</a>`:''}<span class="spacer"></span><a href="#compare">查看对比 <span class="compCount"></span></a></div>
  ${filtered.length?`<div class="triageGrid">${filtered.map(d=>`<article class="triageCard" data-defect="${d.id}">
   <div class="tcTop"><a href="#${d.id}">${sym(d.id)} <span>${esc(d.group)}</span></a>
    <div class="tcActs"><button type="button" data-comp="${d.id}" title="加入对比" aria-label="对比 ${esc(d.name)}">${icon('compare',15)}</button>
    <a href="#forms?form=ncr&defect=${d.id}" title="带入 NCR 调查单">NCR ↗</a></div></div>
   <h3><a href="#${d.id}">${esc(d.name)}</a></h3>
   <p><b>现象</b> ${esc(d.symptom)}</p>
   <p class="tcSplit"><b>区分</b> ${esc(d.split)}</p>
   <div class="tcTests">${list(d.tests).map(t=>`<a href="#${t.id}">${sym(t.id)} ${esc(t.name)}</a>`).join('')}</div>
  </article>`).join('')}</div>`:empty('未找到匹配缺陷','可清除关键词或放宽阶段筛选。','atlas?tab=triage','重置缺陷筛选')}
 </section>`;
}

function parseComp(val){
 const m={};
 for(const part of val.split('·')){
  const x=part.trim().match(/^([A-Za-z]+)\s+([\d.]+)/);
  if(x)m[x[1]]=Number(x[2]);
 }
 return m;
}
function renderProps(){
 const dens=T.n.filter(n=>n.unit==='g/cm³').map(n=>({...n,num:parseFloat(n.value)})).filter(n=>Number.isFinite(n.num)).sort((a,b)=>a.num-b.num);
 const maxD=Math.max(1,...dens.map(d=>d.num));

 const extRows=T.n.filter(n=>n.group==='挤压材强度');
 const extMap=new Map();
 for(const n of extRows){
  const m=n.name.match(/^(.+?)\s*·\s*(Rp0\.2|Rm)\s*/);
  if(!m)continue;
  const label=m[1].trim(), kind=m[2], key=`${label}||${n.condition}`;
  if(!extMap.has(key))extMap.set(key,{label,cond:n.condition,rp:null,rm:null,material:n.material});
  const entry=extMap.get(key);
  if(kind==='Rp0.2')entry.rp=n; else entry.rm=n;
 }
 const extPairs=[...extMap.values()];
 const maxExt=Math.max(1,...extPairs.flatMap(e=>[parseFloat(e.rp?.value||0),parseFloat(e.rm?.value||0)]));

 const cond=T.n.filter(n=>n.unit==='% IACS').map(n=>({...n,num:parseFloat(n.value)})).filter(n=>Number.isFinite(n.num)).sort((a,b)=>b.num-a.num);
 const maxC=Math.max(100,...cond.map(c=>c.num));

 const ssRows=T.n.filter(n=>n.group==='不锈钢典型成分').map(n=>{
  const c=parseComp(n.value), cr=c.Cr||0, mo=c.Mo||0, ni=c.Ni||0, niN=c.N||0;
  return {n,cr,mo,ni,nit:niN,pren:cr+3.3*mo+16*niN};
 });
 const maxP=Math.max(45,...ssRows.map(s=>s.pren));

 const steel=T.n.filter(n=>n.group==='钢板强度'||n.group==='冲击吸收能量');

 return `<section class="atlasSection">
  <p class="muted">严格按相同量纲与来源条件分组对比。公称值、典型值与标准下限不可混用，请点击编号核对完整适用条件与出处。</p>
  <div class="propPanels">
   <section class="propChart">
    <div class="pcHead"><h2>公称密度对照</h2><span>g/cm³ · ${dens.length} 项</span></div>
    <p class="muted">点「估重」可将对应密度一键带入理论重量计算器。</p>
    <div class="barList">${dens.map(d=>`<div class="propBar">
     <a class="pbLabel" href="#${d.id}">${sym(d.id)} <span>${esc(d.name)}</span></a>
     <div class="pbTrack"><i style="width:${(d.num/maxD*100).toFixed(1)}%"></i></div>
     <div class="pbVal"><b>${esc(d.value)}</b><a href="#tools?tool=mass&rho=${encodeURIComponent(d.value)}">估重</a></div>
    </div>`).join('')}</div>
   </section>

   <section class="propChart">
    <div class="pcHead"><h2>铜及铜合金电导率对照</h2><span>% IACS · 20 °C</span></div>
    <div class="barList">${cond.map(c=>`<div class="propBar">
     <a class="pbLabel" href="#${c.id}">${sym(c.id)} <span>${esc(c.name)}</span></a>
     <div class="pbTrack alt"><i style="width:${(c.num/maxC*100).toFixed(1)}%"></i></div>
     <div class="pbVal"><b>${esc(c.value)}</b><small>${esc(c.unit)}</small></div>
    </div>`).join('')}</div>
   </section>

   <section class="propChart wide">
    <div class="pcHead"><h2>挤压铝合金最低力学性能（Rp0.2 与 Rm）</h2><span>MPa · 按牌号状态与壁厚分档</span></div>
    <div class="pairList">${extPairs.map(e=>`<div class="pairRow">
     <div class="pairLabel"><b>${esc(e.label)}</b><small>${esc(e.cond)}</small></div>
     <div class="pairBars">
      ${e.rp?`<a href="#${e.rp.id}" class="pBar rp"><span style="width:${(parseFloat(e.rp.value)/maxExt*100).toFixed(1)}%"></span><em>Rp0.2 ${esc(e.rp.value)}</em></a>`:''}
      ${e.rm?`<a href="#${e.rm.id}" class="pBar rm"><span style="width:${(parseFloat(e.rm.value)/maxExt*100).toFixed(1)}%"></span><em>Rm ${esc(e.rm.value)}</em></a>`:''}
     </div>
    </div>`).join('')}</div>
   </section>

   <section class="propChart wide">
    <div class="pcHead"><h2>不锈钢典型成分与参考 PREN</h2><span>Outokumpu Forta 表 1 · 未列 N/W 按 0 演示</span></div>
    <div class="barList">${ssRows.map(s=>`<div class="propBar ssBar">
     <a class="pbLabel" href="#${s.n.id}">${sym(s.n.id)} <span>${esc(s.n.name)}<small>${esc(s.n.value)}</small></span></a>
     <div class="pbTrack"><i style="width:${(s.pren/maxP*100).toFixed(1)}%"></i></div>
     <div class="pbVal"><b>${s.pren.toFixed(1)}</b><a href="#tools?tool=pren&preset=${s.n.id}">PREN 演算</a></div>
    </div>`).join('')}</div>
   </section>

   <section class="propChart wide">
    <div class="pcHead"><h2>结构钢板屈服与冲击条件分档</h2><span>${steel.length} 项 · 厚度与方向敏感</span></div>
    <div class="scroll"><table class="steelTable"><thead><tr><th>编号</th><th>项目</th><th>数值</th><th>条件与出处</th></tr></thead>
     <tbody>${steel.map(s=>`<tr><td><a class="inline-ref" href="#${s.id}">${s.id}</a></td><td>${esc(s.name)}</td><td class="num">${esc(s.value)} ${esc(s.unit)}</td><td>${esc(s.condition)}</td></tr>`).join('')}</tbody>
    </table></div>
   </section>
  </div>
 </section>`;
}

window.atlasPage=params=>{
 const tab=['chain','triage','props'].includes(params.get('tab'))?params.get('tab'):'chain';
 const body=tab==='triage'?renderTriage(params):tab==='props'?renderProps():renderChain(params);
 return `<div class="wrap page">${pagehead('atlas','全链图谱与决策台','把 342 项工艺、218 条产品路线、82 条缺陷与 82 项带条件物性连成可筛选、可对照的决策视图。')}
  <nav class="atlasTabs" aria-label="切换图谱视图">
   <a href="#atlas?tab=chain" ${tab==='chain'?'aria-current="page"':''}>01 · 产业链全景</a>
   <a href="#atlas?tab=triage" ${tab==='triage'?'aria-current="page"':''}>02 · 缺陷分诊台</a>
   <a href="#atlas?tab=props" ${tab==='props'?'aria-current="page"':''}>03 · 材料数值对照</a>
  </nav>${body}</div>`;
};

/* ---------- Online Engineering Forms Workbench (#forms) ---------- */
const FORM_DEFS=[
 {key:'itp',file:'ITP.tsv',kind:'tsv',name:'检验与试验计划',en:'ITP'},
 {key:'routing',file:'routing.tsv',kind:'tsv',name:'工艺路线卡',en:'Routing'},
 {key:'rfq',file:'RFQ.md',kind:'md',name:'询价技术条件',en:'RFQ'},
 {key:'handover',file:'handover.md',kind:'checklist',name:'交付核对单',en:'Handover'},
 {key:'ncr',file:'NCR.md',kind:'md',name:'不合格与失效调查',en:'NCR'},
 {key:'traceability',file:'traceability.tsv',kind:'tsv',name:'批次追溯表',en:'Traceability'},
 {key:'substitution',file:'substitution.tsv',kind:'tsv',name:'材料代用评审',en:'Substitution'},
 {key:'cost',file:'cost.tsv',kind:'tsv',name:'订单成本估算',en:'Cost'}
];
const formDrafts=new Map();

function getTemplate(file){
 return A.templates?.[file]||'';
}
function parseTSVHeader(file){
 const line=getTemplate(file).split(/\r?\n/)[0]||'';
 return line?line.split('\t'):[];
}
function buildInitialTSV(key,headers,route){
 const n=headers.length;
 const blank=()=>Array(n).fill('');
 if(!route)return [blank()];
 const mats=list(route.materials).map(m=>`${m.id} ${m.name}`).join(' / ');
 const stds=list(route.refs).filter(x=>x.type==='s').map(x=>x.code||x.id).join(' / ');
 if(key==='itp'){
  const qs=list(route.tests);
  return qs.length?qs.map((q,i)=>{
   const row=blank();
   row[0]='草稿-v1';row[1]=route.id;row[2]=route.name;row[3]=`${q.id} ${q.name}`;
   row[4]='按批准图样';row[5]=`${q.id} ${q.en||''}`.trim();row[6]=stds||'按订单采用标准';
   row[7]='见图样/规范';row[8]='按 Q 表核准';row[9]='按订单批';row[10]='待约定';
   row[11]=i===0?'来料/首件':'过程/出货';row[12]='待确认 H/W';row[13]='待指定';row[14]='待指定';
   row[15]=`REC-${route.id}-${format(i+1)}`;row[16]='隔离并转 NCR';
   return row;
  }):[blank()];
 }
 if(key==='routing'){
  const ps=list(route.path);
  return ps.length?ps.map((p,i)=>{
   const row=blank();
   row[0]=route.id;row[1]='待填图版';row[2]='草稿-v1';row[3]=String((i+1)*10);
   row[4]=i===0?mats:`工序 ${i*10} 产出`;row[5]=`${p.id} ${p.name}`;row[6]='待定设备/工装';
   row[7]='受控工艺卡/WI';row[8]=p.variables.slice(0,90);row[9]='待工艺评定';
   row[10]=p.check.slice(0,90);row[11]='异常停线隔离';row[12]='厂内/外协待填';
   row[13]=`${route.id}-OP${(i+1)*10}`;row[14]='待指定';row[15]='';
   return row;
  }):[blank()];
 }
 if(key==='traceability'){
  const row=blank();
  row[0]=`${route.id}-PARENT`;row[1]='母批/炉号';row[2]=`${route.id}-CHILD`;row[3]='成品批';
  row[5]=mats;row[8]=list(route.path).map(p=>p.id).join('→');row[12]=stds;
  return [row];
 }
 if(key==='substitution'){
  const ms=list(route.materials);
  const row=blank();
  row[0]=`${route.id} ${route.name}`;row[1]='材料/工艺变更';
  row[2]=ms[0]?`${ms[0].id} ${ms[0].name} (${ms[0].grades})`:'';
  row[3]=ms[1]?`${ms[1].id} ${ms[1].name} (${ms[1].grades})`:'拟代用方案';
  row[6]=route.choice.slice(0,90);row[7]=list(route.tests).map(q=>q.id).join(' ');
  return [row];
 }
 if(key==='cost'){
  const rowA=blank(),rowB=blank();
  rowA[0]=`${route.id} 基准方案 A`;rowA[1]='CNY / '+A.date;rowA[2]='1000';rowA[5]='96%';
  rowA[20]=`材料参考: ${mats}`;
  rowB[0]=`${route.id} 对比方案 B`;rowB[1]='CNY / '+A.date;rowB[2]='1000';rowB[5]='96%';
  return [rowA,rowB];
 }
 return [blank()];
}

function buildInitialMD(key,route,defect){
 const base=getTemplate(FORM_DEFS.find(f=>f.key===key).file);
 if(key==='rfq'&&route){
  const mats=list(route.materials).map(m=>`${m.id} ${m.name}（${m.grades}）`).join('；');
  const pathStr=list(route.path).map((p,i)=>`${format(i+1)}. ${p.id} ${p.name}`).join(' → ');
  const stds=list(route.refs).filter(x=>x.type==='s').map(x=>`${x.code}（${x.name}）`).join('；');
  const qs=list(route.tests).map(q=>`${q.id} ${q.name}`).join('、');
  return `${base}\n\n---\n\n## 已带入参考路线：${route.id} · ${route.name}\n\n- **候选材料**：${mats}\n- **典型工序**：${pathStr}\n- **路线取舍提示**：${route.choice}\n- **关键控制点**：${route.control}\n- **主要风险边界**：${route.risk}\n- **推荐检验线索**：${qs}\n- **交付证据参考**：${route.deliver}\n- **相关标准入口**：${stds||'按合同与适用规范核对'}\n\n> 提示：以上内容来自图谱示例，仅作技术澄清草案。所有公差、版次、抽样与商务条款须按正式图样与合同核定。\n`;
 }
 if(key==='ncr'&&defect){
  const qs=list(defect.tests).map(q=>`${q.id} ${q.name}`).join('、');
  const apps=list(defect.applies).map(x=>`${x.id} ${x.name}`).join('、');
  const refStr=list(defect.refs).map(x=>`${x.id} ${x.code||x.name}`).join('；');
  return `${base}\n\n---\n\n## 已带入缺陷排查线索：${defect.id} · ${defect.name}\n\n- **现场特征**：${defect.symptom}\n- **候选原因（待证据确认）**：${defect.causes}\n- **鉴别与证伪要点**：${defect.split}\n- **建议检验方法**：${qs}\n- **处置与复验思路**：${defect.action}\n- **关联材料 / 工序 / 路线**：${apps}\n- **参考来源**：${refStr}\n\n> 提示：切勿凭单一关联定责；请先保全现场样品、批次记录与断裂原貌，由责任工程师确认调查结论。\n`;
 }
 return base;
}

function buildInitialChecklist(route){
 const lines=getTemplate('handover.md').split(/\r?\n/);
 const items=lines.filter(l=>l.trim().startsWith('- [ ]')).map(l=>({text:l.trim().slice(6),done:false,tag:'通用'}));
 if(route){
  items.push({text:`[${route.id} 交付证据] ${route.deliver}`,done:false,tag:route.id});
  for(const q of list(route.tests).slice(0,8))items.push({text:`[检验核查] ${q.id} ${q.name}（${q.record}）`,done:false,tag:q.id});
 }
 return items;
}

function draftKey(form,routeId,defectId){return `${form}|${routeId||''}|${defectId||''}`}
function ensureDraft(formDef,route,defect){
 const k=draftKey(formDef.key,route?.id,defect?.id);
 if(formDrafts.has(k))return formDrafts.get(k);
 let state;
 if(formDef.kind==='tsv'){
  const headers=parseTSVHeader(formDef.file);
  state={kind:'tsv',headers,rows:buildInitialTSV(formDef.key,headers,route),bom:true};
 }else if(formDef.kind==='checklist'){
  state={kind:'checklist',items:buildInitialChecklist(route)};
 }else{
  state={kind:'md',text:buildInitialMD(formDef.key,route,defect),preview:false};
 }
 formDrafts.set(k,state);
 return state;
}

function routeOptions(selectedId){
 const groups=new Map();
 for(const r of T.r){
  if(!groups.has(r.group))groups.set(r.group,[]);
  groups.get(r.group).push(r);
 }
 return `<option value="">空白模板（不预填）</option>`+[...groups].map(([g,items])=>
  `<optgroup label="${esc(g)}">${items.map(r=>`<option value="${r.id}" ${r.id===selectedId?'selected':''}>${r.id} · ${esc(r.name)}</option>`).join('')}</optgroup>`).join('');
}
function defectOptions(selectedId){
 const groups=new Map();
 for(const d of T.d){
  if(!groups.has(d.group))groups.set(d.group,[]);
  groups.get(d.group).push(d);
 }
 return `<option value="">空白模板（不预填）</option>`+[...groups].map(([g,items])=>
  `<optgroup label="${esc(g)}">${items.map(d=>`<option value="${d.id}" ${d.id===selectedId?'selected':''}>${d.id} · ${esc(d.name)}</option>`).join('')}</optgroup>`).join('');
}

function serializeTSV(state){
 const clean=v=>String(v??'').replace(/[\t\r\n]+/g,' ');
 return [state.headers.map(clean).join('\t'),...state.rows.map(r=>r.map(clean).join('\t'))].join('\n')+'\n';
}
function serializeChecklist(state,route){
 const head=`# 金属制品交付核对${route?' · '+route.id+' '+route.name:''}\n\n导出时间 ${new Date().toISOString().slice(0,10)}\n\n`;
 return head+state.items.map(x=>`- [${x.done?'x':' '}] ${x.text}`).join('\n')+'\n';
}
function downloadFile(name,text,mime,bom=false){
 const blob=new Blob([(bom?'\uFEFF':'')+text],{type:mime+';charset=utf-8'});
 const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),1500);
 say(`已生成下载文件：${name}`);
}
function copyText(text,label){
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>say(label+'已复制')).catch(()=>say('复制失败，请使用下载按钮'));
 else say('当前环境不支持剪贴板，请使用下载按钮');
}
function previewMarkdown(md){
 return md.split(/\n\s*\n/).map(part=>{
  const a=part.trim().split('\n'),x=a[0];
  if(!x)return '';
  if(x.startsWith('# '))return '<h2>'+esc(x.slice(2))+'</h2>';
  if(x.startsWith('## '))return '<h3>'+esc(x.slice(3))+'</h3>';
  if(x.startsWith('---'))return '<hr>';
  if(x.startsWith('> '))return '<blockquote>'+esc(a.map(l=>l.replace(/^>\s?/,'')).join(' '))+'</blockquote>';
  if(x.startsWith('- '))return '<ul>'+a.map(l=>'<li>'+esc(l.replace(/^-\s+/,'')).replace(/^\[ \]\s/,'☐ ').replace(/^\[x\]\s/i,'☑ ')+'</li>').join('')+'</ul>';
  if(x.startsWith('|')){
   const row=(v,tag)=>'<tr>'+v.replace(/^\||\|$/g,'').split('|').map(t=>'<'+tag+'>'+esc(t.trim())+'</'+tag+'>').join('')+'</tr>';
   return '<div class="scroll"><table><thead>'+row(x,'th')+'</thead><tbody>'+a.slice(2).map(v=>row(v,'td')).join('')+'</tbody></table></div>';
  }
  return '<p>'+esc(part).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')+'</p>';
 }).join('');
}

window.formsPage=params=>{
 const fKey=FORM_DEFS.some(f=>f.key===params.get('form'))?params.get('form'):'itp';
 const fd=FORM_DEFS.find(f=>f.key===fKey);
 const routeId=by(params.get('route'))?.type==='r'?params.get('route'):'';
 const defectId=by(params.get('defect'))?.type==='d'?params.get('defect'):'';
 const route=routeId?by(routeId):null;
 const defect=defectId?by(defectId):null;
 const state=ensureDraft(fd,route,defect);
 const contextSel=fd.key==='ncr'
  ?`<label>带入缺陷线索<select data-form-defect aria-label="选择缺陷预填表单">${defectOptions(defectId)}</select></label>`
  :`<label>带入产品路线<select data-form-route aria-label="选择产品路线预填表单">${routeOptions(routeId)}</select></label>`;
 let editor='';
 if(state.kind==='tsv'){
  editor=`<div class="formToolbar">
   <button type="button" class="bright" data-form-act="add-row">${icon('plus',15)} 新增一行</button>
   <label class="bomOpt"><input type="checkbox" data-form-bom ${state.bom?'checked':''}> 导出含 UTF-8 BOM（便于 Excel 打开中文）</label>
   <span class="spacer"></span>
   <button type="button" data-form-act="copy">${icon('copy',15)} 复制 TSV</button>
   <button type="button" data-form-act="download">${icon('file',15)} 下载 .tsv</button>
   <button type="button" data-form-act="reset">恢复预填</button>
   <button type="button" data-do="print">${icon('print',15)} 打印</button>
  </div>
  <div class="scrollHint">表格共 ${state.headers.length} 列，支持左右滑动编辑全部列 →</div>
  <div class="scroll formTableWrap"><table class="formTable"><thead><tr><th>#</th>${state.headers.map(h=>`<th>${esc(h)}</th>`).join('')}<th>操作</th></tr></thead>
   <tbody>${state.rows.map((r,ri)=>`<tr><td class="rowNo">${ri+1}</td>${r.map((val,ci)=>`<td><input data-cell="${ri},${ci}" value="${esc(val)}" aria-label="${esc(state.headers[ci])} 第 ${ri+1} 行"></td>`).join('')}<td><button type="button" class="delRow" data-del-row="${ri}" aria-label="删除第 ${ri+1} 行">×</button></td></tr>`).join('')}</tbody>
  </table></div>`;
 }else if(state.kind==='checklist'){
  const done=state.items.filter(x=>x.done).length;
  editor=`<div class="formToolbar">
   <span class="checkProgress">已完成 <b>${done}</b> / ${state.items.length}</span>
   <span class="spacer"></span>
   <button type="button" data-form-act="check-all">全部勾选</button>
   <button type="button" data-form-act="uncheck-all">全部清除</button>
   <button type="button" data-form-act="copy">${icon('copy',15)} 复制 Markdown</button>
   <button type="button" data-form-act="download">${icon('file',15)} 下载 .md</button>
   <button type="button" data-form-act="reset">恢复预填</button>
   <button type="button" data-do="print">${icon('print',15)} 打印</button>
  </div>
  <div class="checklist">${state.items.map((x,i)=>`<label class="checkItem ${x.done?'done':''}">
   <input type="checkbox" data-chk="${i}" ${x.done?'checked':''}>
   <span>${esc(x.text)}</span><small>${esc(x.tag)}</small></label>`).join('')}
  </div>`;
 }else{
  editor=`<div class="formToolbar">
   <button type="button" class="bright" data-form-act="toggle-preview">${state.preview?'返回编辑':'预览排版'}</button>
   <span class="spacer"></span>
   <button type="button" data-form-act="copy">${icon('copy',15)} 复制 Markdown</button>
   <button type="button" data-form-act="download">${icon('file',15)} 下载 .md</button>
   <button type="button" data-form-act="reset">恢复预填</button>
   <button type="button" data-do="print">${icon('print',15)} 打印</button>
  </div>
  ${state.preview?`<div class="prose formPreview">${previewMarkdown(state.text)}</div>`
   :`<textarea class="formMD" data-form-md aria-label="${esc(fd.name)}编辑器" spellcheck="false">${esc(state.text)}</textarea>`}`;
 }
 return `<div class="wrap page">${pagehead('forms','在线工程表单','基于仓库 templates/ 的 8 套标准空表，可一键带入任意产品路线或缺陷线索。所有编辑与导出仅在本机浏览器完成，绝不上传。')}
  <div class="formsPrivacy">${icon('target',17)}<span>隐私提示：请勿在公开仓库提交客户图纸、价格、签名或真实检验记录；本页面导出的文件仅存本地。</span></div>
  <div class="formsLayout">
   <nav class="toolTabs" aria-label="选择表单类型">${FORM_DEFS.map(f=>`<a href="${link('forms',{form:f.key,route:f.key==='ncr'?'':routeId,defect:f.key==='ncr'?defectId:''})}" ${f.key===fKey?'aria-current="page"':''}>${esc(f.name)}<small>${esc(f.file)}</small></a>`).join('')}</nav>
   <section class="formEditor" data-form="${fKey}" data-route="${routeId}" data-defect="${defectId}">
    <div class="formHead"><div><h2>${esc(fd.name)} <span class="code">${esc(fd.file)}</span></h2>
     ${route?`<p class="muted">当前参考路线：<a class="inline-ref" href="#${route.id}">${route.id} · ${esc(route.name)}</a></p>`:''}
     ${defect?`<p class="muted">当前参考缺陷：<a class="inline-ref" href="#${defect.id}">${defect.id} · ${esc(defect.name)}</a></p>`:''}</div>
     ${contextSel}
    </div>
    ${editor}
   </section>
  </div></div>`;
};

function activeFormCtx(){
 const host=$('.formEditor');if(!host)return null;
 const fd=FORM_DEFS.find(f=>f.key===host.dataset.form);if(!fd)return null;
 const route=host.dataset.route?by(host.dataset.route):null;
 const defect=host.dataset.defect?by(host.dataset.defect):null;
 const state=ensureDraft(fd,route,defect);
 return {host,fd,route,defect,state,key:draftKey(fd.key,route?.id,defect?.id)};
}

document.addEventListener('change',e=>{
 if(e.target.matches('[data-triage-stage]')){
  const [,p]=loc();
  if(e.target.value)p.set('stage',e.target.value);else p.delete('stage');
  go(link('atlas',{...Object.fromEntries(p),tab:'triage'}));
  return;
 }
 if(e.target.matches('[data-form-route]')){
  const [,p]=loc();
  if(e.target.value)p.set('route',e.target.value);else p.delete('route');
  p.delete('defect');
  go(link('forms',Object.fromEntries(p)));
  return;
 }
 if(e.target.matches('[data-form-defect]')){
  const [,p]=loc();
  if(e.target.value)p.set('defect',e.target.value);else p.delete('defect');
  p.delete('route');
  go(link('forms',Object.fromEntries(p)));
  return;
 }
 if(e.target.matches('[data-form-bom]')){
  const ctx=activeFormCtx();if(ctx)ctx.state.bom=e.target.checked;
  return;
 }
 if(e.target.matches('[data-chk]')){
  const ctx=activeFormCtx();if(!ctx)return;
  const idx=Number(e.target.dataset.chk);
  ctx.state.items[idx].done=e.target.checked;
  e.target.closest('.checkItem')?.classList.toggle('done',e.target.checked);
  const prog=$('.checkProgress b');if(prog)prog.textContent=String(ctx.state.items.filter(x=>x.done).length);
 }
});
document.addEventListener('input',e=>{
 if(e.target.matches('[data-cell]')){
  const ctx=activeFormCtx();if(!ctx)return;
  const [ri,ci]=e.target.dataset.cell.split(',').map(Number);
  ctx.state.rows[ri][ci]=e.target.value;
 }
 if(e.target.matches('[data-form-md]')){
  const ctx=activeFormCtx();if(!ctx)return;
  ctx.state.text=e.target.value;
 }
});
document.addEventListener('submit',e=>{
 if(!e.target.matches('[data-triage-search]'))return;
 e.preventDefault();
 const [,p]=loc(),val=e.target.elements.q.value.trim();
 if(val)p.set('q',val);else p.delete('q');
 go(link('atlas',{...Object.fromEntries(p),tab:'triage'}));
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.delRow!==undefined){
  const ctx=activeFormCtx();if(!ctx)return;
  const ri=Number(btn.dataset.delRow);
  ctx.state.rows.splice(ri,1);
  if(!ctx.state.rows.length)ctx.state.rows.push(Array(ctx.state.headers.length).fill(''));
  render();return;
 }
 const act=btn.dataset.formAct;if(!act)return;
 const ctx=activeFormCtx();if(!ctx)return;
 const {fd,route,defect,state,key}=ctx;
 const suffix=route?'_'+route.id:defect?'_'+defect.id:'';
 if(act==='add-row'){state.rows.push(Array(state.headers.length).fill(''));render()}
 else if(act==='check-all'){state.items.forEach(x=>x.done=true);render()}
 else if(act==='uncheck-all'){state.items.forEach(x=>x.done=false);render()}
 else if(act==='toggle-preview'){state.preview=!state.preview;render()}
 else if(act==='reset'){formDrafts.delete(key);render();say('已恢复模板预填')}
 else if(act==='copy'){
  if(state.kind==='tsv')copyText(serializeTSV(state),'TSV 内容');
  else if(state.kind==='checklist')copyText(serializeChecklist(state,route),'核对清单');
  else copyText(state.text,'Markdown 内容');
 }else if(act==='download'){
  if(state.kind==='tsv')downloadFile(`${fd.key}${suffix}.tsv`,serializeTSV(state),'text/tab-separated-values',state.bom);
  else if(state.kind==='checklist')downloadFile(`${fd.key}${suffix}.md`,serializeChecklist(state,route),'text/markdown',false);
  else downloadFile(`${fd.key}${suffix}.md`,state.text,'text/markdown',false);
 }
});
