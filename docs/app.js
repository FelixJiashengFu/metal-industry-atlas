'use strict';
const A=window.ATLAS, T=A.tables, labels=A.labels, fields=A.fields;
const all=Object.values(T).flat(), db=new Map(all.map(r=>[r.id,r]));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ids=s=>s?s.split(' '):[], by=id=>db.get(id);
const list=s=>ids(s).map(by).filter(Boolean);
const pic=k=>window.MODELS?.[k]||'assets/'+k+'.webp';
const loc=()=>{const [key,q='']=location.hash.slice(1).split('?');return [key||'home',new URLSearchParams(q)]};
const link=(k,p={})=>{let q=new URLSearchParams(Object.entries(p).filter(([k,v])=>v)).toString();return '#'+k+(q?'?'+q:'')};
const types=['r','m','p','q','d','n','s','g','b'];
const tabs=[['home','首页'],['atlas','图谱'],['r','产品路线'],['m','材料'],['p','工艺'],['q','检验'],['d','缺陷'],['s','标准'],['g','手册']];
const groupNames={...labels,home:'首页',atlas:'全链图谱',forms:'工程表单',all:'全库检索',saved:'我的收藏',compare:'并排对比',tools:'工程计算',about:'关于图谱'};
const typeEnglish={r:'Product routes',p:'Processes',m:'Materials',q:'Inspection',d:'Failure analysis',s:'Standards',b:'References',g:'Engineering handbook',n:'Properties',atlas:'Atlas workbench',forms:'Engineering forms',all:'Search',saved:'Bookmarks',compare:'Comparison',about:'Reference notes',tools:'Calculators'};
const showFields={
 r:['choice','materials','path','control','risk','tests','deliver'],m:['grades','stock','mechanism','use','risk','check'],
 p:['principle','fit','variables','risk','check'],q:['principle','setup','blind','record'],
 d:['symptom','causes','split','action','tests','applies'],n:['material','condition','note'],s:['region','since','use','caution'],b:['org','kind','note'],g:['intro']
};
const paths={
 search:'<circle cx="10" cy="10" r="7.2"/><path d="m15.5 15.5 5.5 5.5"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
 ext:'<path d="M5 19 19 5M5 5h14v14"/>',down:'<path d="m6 9 6 6 6-6"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
 compare:'<rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/>',
 save:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
 print:'<path d="M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6ZM17 11h1"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.5m3.5 0h.5m3.5 0h.5M8 15h.5m3.5 0h.5m3.5 0h.5M8 19h.5m3.5 0h.5m3.5 0h.5"/>',
 check:'<path d="m3 12 6 6L21 5"/>',plus:'<path d="M12 5v14M5 12h14"/>',
 file:'<path d="M5 3h9l5 5v13H5Zm9 0v6h5M8 13h8M8 17h5"/>',
 target:'<circle cx="12" cy="12" r="7.6"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/>',
 github:'<path d="M9 21v-3c-3 .9-4.3-1.2-5-2.5m11 5.5v-3.7c0-.8-.3-1.5-.8-2 3-.35 6.1-1.4 6.1-6.3 0-1.45-.5-2.5-1.4-3.5.3-.95.3-2-.2-3.2-1.4 0-2.7.7-4 1.5a14 14 0 0 0-5.4 0c-1.2-.8-2.7-1.5-4-1.5-.5 1.2-.5 2.3-.2 3.2C4.2 6.5 3.7 7.55 3.7 9c0 4.9 3.1 5.95 6.1 6.3-.5.5-.8 1.2-.8 2"/>',
};
const icon=(k,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]}</svg>`;
const logo=`<a class="brand" href="#home" aria-label="Metal Atlas 首页"><svg width="38" height="38" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path d="M1 10 19.5 1 39 10.3l-7.1 3.6L19.5 8 8 13.7Zm0 4 7.1 3.5v13.8L1 27.7Zm11.2 5.5 7.2 3.6v15.4l-7.2-3.6Zm10.5 3.4L39 14.7v7.4l-9 4.5V35l-7.3 3.6ZM12.2 15l7.3-3.5 7.4 3.6-7.4 3.7Z"/></svg><span>METAL <b>ATLAS</b></span></a>`;
const external=(url,label,cls='')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label} ${icon('ext',14)}</a>`;
const assetIds={R001:'gear',R002:'train',R003:'bearing',R004:'bolt',R013:'coil',R015:'coil',R016:'coil',R018:'beam',R027:'tube',M08:'gear',M11:'bearing',M63:'tube',M53:'sink',P071:'beam',P086:'bolt',P152:'gear',P093:'tube'};
const sym=id=>`<span class="code">${id}</span>`;
const short=r=>r.code||r.name;
const summary=r=>({r:r.choice,m:r.grades,p:r.fit,q:r.principle,d:r.symptom,n:r.condition,b:r.note,s:r.use,g:r.intro})[r.type];
const title=r=>r.code?esc(r.code)+' · '+esc(r.name):esc(r.name);
const compact=(r,label,cl='rel')=>`<a class="${cl}" href="#${r.id}">${sym(r.id)} ${esc(label||short(r))}${icon('ext',13)}</a>`;
const refGroup=s=>list(s).map(r=>compact(r)).join('');
const navLink=(k,label)=>`<a href="#${k}">${label||groupNames[k]}${icon('arrow',17)}</a>`;
const format=n=>String(n).padStart(2,'0');
const index=new Map(), props=new Map(), reverse=new Map();
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s·/\\,.\-–—()_、：:]/g,'');
for(const r of all){
  if(r.material)props.set(r.material,[...(props.get(r.material)||[]),r]);
  for(const f of ['materials','path','tests','refs','material','applies']){
    for(const id of new Set(ids(r[f])))reverse.set(id,[...(reverse.get(id)||[]),r])
  }
}
const alias={M01:'A36 Q235 Q235B',M02:'Q355 Q355B S355',M06:'45钢 1045',M07:'40Cr 42CrMo 4140',M08:'20CrMnTi 18CrNiMo7-6',M11:'GCr15 100Cr6 52100',M18:'H13 4Cr5MoSiV1',M29:'SUS304 304L 06Cr19Ni10',M30:'SUS316L 022Cr17Ni12Mo2',M35:'双相钢',M51:'5083 5182',M52:'6061 铝合金 铝型材',M53:'铝合金 铝型材 6063-T5 6063-T6 6063-T66',M55:'7075 7050',M62:'紫铜 红铜 无氧铜 T2',M63:'紫铜 铜管',M78:'钛材',M79:'Ti64 TC4 Grade5',M84:'Inconel 625 C276',M85:'Inconel 718 GH4169',P057:'压铸 高压压铸 HPDC',P097:'高频焊管 直缝焊管',P114:'钣金 折弯机',P118:'深冲',P132:'激光下料',P138:'CNC 数控机加工',P140:'CNC 数控机加工',P141:'五轴 CNC 数控',P169:'气保焊 二保焊 MIG MAG GMAW',P170:'氩弧焊 钨极氩弧焊 TIG GTAW',P172:'埋弧焊 SAW',P174:'激光焊',P184:'摩擦搅拌焊',P218:'渗碳淬火',P230:'不锈钢酸洗钝化',P232:'发黑 氧化发黑',P233:'阳极氧化 氧化膜',P236:'热镀锌 热浸锌 后镀锌 冷热镀锌',P239:'冷镀锌 电镀锌',P248:'喷粉 喷塑 粉末涂装',P279:'金属3D打印 SLM 激光选区熔化',P280:'EBM 金属3D打印',P282:'电弧增材 WAAM',Q07:'光谱仪 材质鉴别',Q21:'洛氏硬度 HRC HRB',Q22:'维氏硬度 HV',Q32:'渗透 PT NDT',Q33:'磁粉 MT NDT',Q34:'探伤 超声波 UT NDT',Q36:'拍片 射线 RT DR NDT',Q37:'探伤 CT',Q45:'NSS SST 盐雾',D40:'氢脆 延迟裂纹 冷裂纹',R021:'方矩管 方钢管 矩形管 HSS',R030:'护栏 栏杆 扶手 热镀锌',R032:'钢格板 格栅板 踏步板',R044:'钣金外壳 电控箱',G42124X3:'GB/T 6414-2017 铸件公差'};
for(const r of all){
  const rel=['materials','path','tests','refs','material','applies'].flatMap(f=>list(r[f]));
  const heading=norm([r.name,r.en||'',r.code||'',r.id,r.grades||'',alias[r.id]||''].join(' '));
  const body=norm(Object.values(r).join(' '));
  const extra=norm(rel.map(t=>[t.name,t.code||'',t.grades||'',alias[t.id]||''].join(' ')).join(' ')+' '+(props.get(r.id)||[]).map(t=>t.name).join(' '));
  index.set(r.id,{heading,body,extra})
}
function find(q,pool=all){
  const words=q.trim().split(/\s+/).map(norm).filter(Boolean);
  if(!words.length)return pool;
  const exact=norm(q);
  const out=[];
  for(const r of pool){
    const {heading,body,extra}=index.get(r.id);
    let rank=0;
    for(const w of words){
      let x=heading.includes(w)?13:body.includes(w)?5:extra.includes(w)?1:0;
      if(!x){rank=-1;break}
      rank+=x;
    }
    if(rank>=0){
      if(norm(r.id)===exact)rank+=300;
      if(norm(r.code||'')===exact||norm(r.name)===exact)rank+=100;
      if(norm(r.name).includes(exact))rank+=30;
      if(r.type==="g"&&r.name.includes(q.trim()))rank+=9;
      if(r.grades&&norm(r.grades).includes(exact))rank+=45;
      if(heading.includes(exact))rank+=9;
      out.push([rank,r]);
    }
  }
  return out.sort((a,b)=>b[0]-a[0]).map(z=>z[1]);
}
function readStore(key){try{return JSON.parse(localStorage.getItem('ma-'+key)||'[]').filter(k=>db.has(k))}catch{return []}}
let saved=readStore('saved'), compare=readStore('compare'), recent=readStore('recent'), diffOnly=false, timer;
function pushRecent(id){
 if(!db.has(id))return;
 recent=[id,...recent.filter(x=>x!==id)].slice(0,8);
 try{localStorage.setItem('ma-recent',JSON.stringify(recent))}catch{}
}
function persist(){
  try{localStorage.setItem('ma-saved',JSON.stringify(saved));localStorage.setItem('ma-compare',JSON.stringify(compare));localStorage.setItem('ma-recent',JSON.stringify(recent))}catch{}
  for(const b of $$('[data-save],[data-comp]')){
    const yes=b.dataset.save?saved.includes(b.dataset.save):compare.includes(b.dataset.comp);
    b.setAttribute('aria-pressed',String(yes));
    if(b.querySelector('.state'))b.querySelector('.state').textContent=b.dataset.save?(yes?'已收藏':'收藏'):(yes?'已对比':'加入对比');
  }
  for(const n of $$('.compCount'))n.textContent=compare.length||'';
}
function say(s){const el=$('#live');el.textContent=s;el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),2600)}
function actions(r,full=false){
   return `<div class="actions">${['r','p','m','n','q','d','s'].includes(r.type)?`<button data-comp="${r.id}" title="对比同类条目" aria-label="对比 ${esc(r.name)}">${icon('compare',17)}${full?'<span class="state">加入对比</span>':''}</button>`:''}
     <button data-save="${r.id}" title="收藏或取消" aria-label="收藏 ${esc(r.name)}">${icon('save',17)}${full?'<span class="state">收藏</span>':''}</button>
     ${full?`<button data-do="share" title="复制本条链接" aria-label="复制本条链接">${icon('copy',17)}</button><button data-do="print" title="打印本条" aria-label="打印本条">${icon('print',17)}</button>`:''}</div>`
}
function mast(active){
   $('#mast').innerHTML=`<div class="wrap mast">${logo}<nav id="nav" aria-label="主要栏目">${tabs.filter(([k])=>!T[k]||T[k].length).map(([k,l])=>`<a class="${active===k?'active':''}" ${active===k?'aria-current="page"':''} href="#${k}">${l}</a>`).join('')}
     <a class="mobile" href="#forms">工程表单</a><a class="mobile" href="#tools">工程计算</a><a class="mobile" href="#saved">收藏</a><a class="mobile" href="#n">材料数值</a><a class="mobile" href="#b">参考来源</a><a class="mobile" href="#about">使用说明</a>${window.MODELS?'':'<a class="mobile" href="Metal-Atlas-offline.zip" download>下载离线版</a>'}</nav>
     <div class="utilities">${active==='home'?'':`<button data-do="search" title="全库检索（Ctrl K）" aria-label="检索">${icon('search')}</button>`}
     <a href="#forms" class="formicon" aria-label="工程表单" title="工程表单">${icon('file')}<span>表单</span></a><a href="#tools" class="toolicon" aria-label="工程计算" title="工程计算">${icon('calc')}<span>计算</span></a><a href="#saved" class="favicon" aria-label="收藏" title="我的收藏">${icon('save')}</a>
     <a href="#compare" aria-label="查看对比" title="查看对比">${icon('compare')}<span>对比</span><strong class="compCount"></strong></a>
     <button class="mobile" data-do="menu" aria-controls="nav" aria-expanded="false" aria-label="导航菜单">${icon('menu',23)}</button></div></div>`;
   $('#foot').innerHTML=`<div class="wrap footer"><div>${logo}<p>公开资料与工程分析 · 核对基准 ${A.date}</p></div><div><a href="#atlas">全链图谱</a><a href="#forms">工程表单</a><a href="#about">使用说明</a>${window.MODELS?external(A.site,'在线更新'):'<a class="offline" href="Metal-Atlas-offline.zip" download>下载离线版 ↓</a>'}<a href="#b">参考来源</a><a href="#saved">收藏</a>${external(A.repo,'GitHub')}${external(A.repo+'/tree/main/templates','空白模板')}</div></div>`;
}


function searchBar(q='',local=false){
  return `<form class="search ${local?'local':''}" data-filter="${local?'true':'false'}" role="search">${icon('search',22)}
    <input name="q" type="search" aria-label="${local?'筛选本页条目':'全库检索'}" value="${esc(q)}" autocomplete="off" placeholder="${local?'输入关键词，空格组合筛选':'搜索产品、牌号、工艺或标准'}">
    <button type="submit">${local?'筛选':'检索'}${icon('arrow',20)}</button></form>`
}
function suggest(){
   return `<div class="suggest"><span>常用检索</span>${['316L','热浸镀锌','6063-T6','齿轮'].map(k=>`<a href="${link('all',{q:k})}">${k}</a>`).join('')}</div>`
}
const jump=(p,t)=>`<a href="#${t}">${p}${icon('arrow',16)}</a>`;
const section=(id,name,lbl,k,txt)=>`<div class="sheading"><h2><em></em>${name}<small>${lbl}</small></h2>${k?jump(txt||'查看全部',k):''}</div>`;
const shelf=[['R018','热轧型钢','beam','LONG PRODUCTS'],['R004','高强度螺栓','bolt','FASTENERS'],['R027','换热铜管','tube','COPPER TUBES'],['R003','滚动轴承','bearing','BEARINGS'],['R013','热轧钢卷','coil','FLAT PRODUCTS']];
const stages=[['炉料与冶炼','P011','P016','P030','P035'],['熔化与铸造','P049','P053','P056','P057'],['轧制与成形','P067','P089','P114','P118'],['切割与机加','P132','P138','P140','P150'],['焊接与装配','P169','P170','P184','P190'],['热处理与防护','P218','P233','P236','P248'],['粉末与增材','P270','P275','P279','P282'],['检验与回收','Q17','Q34','Q43','P297']];
function home(){
  return `<section class="hero"><div class="wrap heroInner">
    <div class="intro"><div class="atlas-heading"><div class="eyebrow"><i></i> METAL INDUSTRY ATLAS</div>
    ${external(A.repo,'<span aria-hidden="true">★</span> GitHub Star','atlas-star')}</div>
    <h1>金属工业图谱</h1><p>从材料到成品，查制造工艺、选材依据与检验方法。</p>
    ${searchBar()}${suggest()}</div>
    <div class="model"><div class="cad"></div><div class="cross ptl">+</div><div class="cross ptr">+</div><div class="cross pbl">+</div><div class="cross pbr">+</div>
    <img src="${pic('train')}" alt="斜齿轮、滚动轴承与阶梯轴组成的传动组件示意" width="1680" height="1151" fetchpriority="high">
    <a class="leader lg" href="#R001"><span>斜齿轮</span></a><a class="leader lb" href="#R003"><span>滚动轴承</span></a><a class="leader ls" href="#R002"><span>阶梯轴</span></a>
    <div class="fig"><i></i> FIG. 01　/　传动组件</div></div>
  </div></section>
  <div class="statbar"><div class="wrap stats">${[['r','产品路线'],['m','材料条目'],['p','工艺方法'],['q','检验方法'],['d','缺陷排查'],['s','标准与认证']].map(([k,n])=>`<a href="#${k}"><b>${T[k].length}</b><span>${n}</span></a>`).join('')}</div></div>
  <div class="wrap homebody">
   ${section('01','产品路线','PRODUCT ROUTES','r','全部路线')}
   <div class="shelf">${shelf.map(([id,name,img,en])=>`<a href="#${id}" class="sCard"><div class="sCardTop">${sym(id)}${icon('ext',17)}</div><img src="${pic(img)}" width="280" height="204" alt=""><div><h3>${name}</h3><small>${en}</small></div></a>`).join('')}</div>
   <div class="twocol">
    <div>${section('02','按工序查找','PROCESS INDEX','p','工艺库')}
      <div class="stageList">${stages.map(([name,...links],i)=>`<div><b>${format(i+1)}</b><strong>${name}</strong><span>${links.map(id=>`<a href="#${id}">${esc(by(id).name.split(/[与、，及]/)[0])}</a>`).join('')}</span></div>`).join('')}</div>
    </div>
    <div>${section('03','工程工具','TOOLS','tools','全部工具')}
      <div class="asideList">${[['atlas','全链工艺图谱与缺陷分诊台','8 阶段工艺密度与 82 项症状排查'],['forms','采购与质量表单生成器','ITP / 工艺卡 / RFQ / NCR 一键预填'],['tools?tool=mass','14 项工程计算与图解','含 CE/Pcm、PREN、热输入与铣削 MRR'],['atlas?tab=props','材料数值可视化对照','密度、电导率、铝强与 PREN 同量纲比较'],['compare?ids=M29,M30,M35','对比 304、316L 与 2205','差异高亮、复制 Markdown 或下载 TSV'],['b','资料与标准出处',T.b.length+' 份资料，按来源类型查找']].map(([id,t,d])=>`<a href="#${id}"><div>${t}<small>${d}</small></div>${icon('ext',17)}</a>`).join('')}</div>
    </div>
   </div>
   ${T.g.length?section('04','工程手册','HANDBOOK','g','全部专题')+`<div class="chapterGrid">${["H01","H08","H13","H16","H21","H30"].map(by).filter(Boolean).map(g=>`<a href="#${g.id}">${sym(g.id)}<h3>${esc(g.name)}</h3><p>${esc(g.intro)}</p>${icon('arrow',18)}</a>`).join('')}</div>`:''}
  </div>`;
}
function pagehead(type,titleText,note=''){
   return `<div class="titlearea"><div class="eyebrow"><i></i>${typeEnglish[type]?.toUpperCase()||'METAL ATLAS'}</div><h1>${titleText}</h1>${note?`<p>${note}</p>`:''}</div>`
}
const hints={
 r:'按代表产品查看选材、工序、风险和交付证据。所列工序是示例主线，候选材料可能对应其他支路。',
 m:'对照代表牌号、供料状态和组织机理。同组牌号仅供检索，不表示可以互换。',
 p:'从原料制备、冶炼和制造到成品装配、修复与回收。选择条目查看控制变量和下游产品。',
 q:'选择检测目标，先核适用材料、盲区与取样方式，再按产品文件判定。',
 d:'从现象出发区分候选原因。先保全样品与批次，再决定复验与处置。',
 n:'数据包含具体条件与来源。公称值、典型值和产品下限分别使用，不能直接作设计许用值。',
 s:'按范围与用途定位文件。所列国际及海外版本是检索入口，签约前核对采用版本、修订件与项目要求。',
 b:'公开机构、学会、协会、厂商与手册目录。部分原文需授权或机构访问。标准目录单独列出。',
 g:'按实际决策组织的技术专题。点正文中的编号，查看相应数据、工艺和原始资料。',
 saved:'收藏保存在本机当前浏览器中。可从任意条目的书签按钮添加或移除。'
};
function line(r,context=false){
  return `<div class="line"><a class="mainline" href="#${r.id}"><div class="metas">${sym(r.id)}<small>${context?labels[r.type]+' / ':''}${esc(r.type==='b'?r.org:r.group)}</small></div>
    <h3>${title(r)}${r.value?'　<span class="num">'+esc(r.value)+' '+esc(r.unit)+'</span>':''}</h3>
    <p>${esc(summary(r))}</p>
    ${r.type==='r'?`<small>${ids(r.path).length} 道示例工序　·　${ids(r.tests).length} 组检验线索</small>`:''}</a>
    ${actions(r)}</div>`;
}
const empty=(a,b,k='home',s='回到首页')=>`<div class="empty">${icon('target',38)}<h2>${a}</h2><p>${b}</p>${jump(s,k)}</div>`;

const facetSpecs={
 r:[['materials','m','候选材料'],['path','p','代表工序'],['tests','q','检验方法']],
 d:[['applies','p','相关工序'],['applies','r','对应产品'],['tests','q','区分方法']],
 s:[['region','','标准体系']],
 n:[['material','m','关联材料']]
};
function getFacets(k,p){
 const facets={},specs=facetSpecs[k]||[];
 for(const [field,t] of specs){
  const key='in'+(t||field),v=p.get(key);
  if(v&&(t?by(v)?.type===t:T.s.some(x=>x.region===v)))facets[key]=v;
 }
 return facets
}
function filterFacets(k,values,pool,omit){
 return (facetSpecs[k]||[]).reduce((arr,[f,t])=>{
   const key='in'+(t||f),v=values[key];
   return key===omit||!v?arr:arr.filter(r=>t?ids(r[f]).includes(v):r[f]===v)
 },pool)
}
function facetControl(k,values,pool){
 const specs=facetSpecs[k]||[];
 if(!specs.length)return '';
 return `<div class="facets">${specs.map(([f,t,what])=>{
   const key='in'+(t||f), chosen=values[key];
   const viable=filterFacets(k,values,pool,key);
   const counts=new Map();
   for(const x of viable)for(const id of new Set(t?ids(x[f]):[x[f]]))counts.set(id,(counts.get(id)||0)+1);
   if(chosen&&!counts.has(chosen))counts.set(chosen,0);
   const groups=new Map();
   const idsHere=[...counts.keys()].filter(id=>!t||by(id)?.type===t).sort((a,b)=>a.localeCompare(b,'zh-CN',{numeric:true}));
   for(const id of idsHere){
      const g=t?by(id).group:'文件体系';
      if(!groups.has(g))groups.set(g,[]);
      groups.get(g).push(id)
   }
   return `<label>${what}<select data-facet="${key}" aria-label="按${what}筛选"><option value="">全部${what}</option>${[...groups].map(([g,items])=>`<optgroup label="${esc(g)}">${items.map(id=>`<option value="${esc(id)}" ${chosen===id?'selected':''}>${t?esc(id+' '+by(id).name):esc(id)} · ${counts.get(id)}</option>`).join('')}</optgroup>`).join('')}</select></label>`
 }).join('')}</div>`;
}
function guideMenu(r){
  const items=r.body.split(/\n\s*\n/).filter(p=>p.startsWith('## ')).map(p=>p.slice(3));
  return `<div class="toc"><div class="eyebrow"><i></i> 本篇目录</div>${items.map((s,i)=>`<button data-jump="${i}"><span>${format(i+1)}</span>${esc(s)}</button>`).join('')}<button data-jump="refs"><span>↗</span>资料与标准</button></div>`;
}
function steelView(){
 const numbers=[['全球',69.4,30.3,.3],['中国 *',89.4,10.6,0],['加拿大',55.1,44.9,0]];
 return `<figure class="shares"><figcaption><b>2025 年粗钢生产方式</b><span>占本地粗钢产量的比例</span></figcaption>
 <div class="legend"><span>氧气转炉</span><span>电炉</span><span>其他</span></div>
 ${numbers.map(([a,b,c,d])=>`<div class="shareRow"><b>${a}</b><div role="img" aria-label="${a} 转炉 ${b}%，电炉 ${c}%，其他 ${d}%"><span style="width:${b}%">${b}%</span><span style="width:${c}%">${c}%</span><span style="width:${d}%"></span></div></div>`).join('')}
 <p>* 中国工艺比例是估算。全球另有 0.3% 其他工艺。<a href="#WS26">核对原表 ↗</a></p></figure>`
}
function mapLinks(r){
 if(!'mpq'.includes(r.type))return '';
 const links=[['r','按此项筛产品'],['d','查相关缺陷']].filter(([k])=>(reverse.get(r.id)||[]).some(x=>x.type===k)&&facetSpecs[k].some(s=>s[1]===r.type));
 return links.map(([k,label])=>navLink(link(k,{['in'+r.type]:r.id}).slice(1),label)).join('')
}
document.addEventListener('change',e=>{
 const control=e.target.closest('[data-facet]');
 if(!control)return;
 const [k,p]=loc(), field=control.dataset.facet;
 if(control.value)p.set(field,control.value);else p.delete(field);
 p.delete('page');go(link(k,Object.fromEntries(p)));

});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-jump]');
 if(!b)return;
 const a=b.dataset.jump==='refs'?$('.reading .refs h2'):$$('.prose h2')[Number(b.dataset.jump)];
 if(a){a.tabIndex=-1;a.focus({preventScroll:true});a.scrollIntoView({block:'start'})}
});

function catalog(k,params){
  let q=params.get('q')||'', group=params.get('group')||'', type=params.get('type')||'';
  const mix=['all','saved'].includes(k);
  const before=find(q,k==='all'?all:k==='saved'?saved.map(by).filter(Boolean):T[k]);
  const facets=getFacets(k,params),pool=filterFacets(k,facets,before);
  let filt=mix?type:group, key=mix?'type':'group';
  const counts=new Map();
  if(mix)for(const t of types)if(T[t].length)counts.set(t,0);

  for(const x of pool)counts.set(x[key],(counts.get(x[key])||0)+1);
  if(!mix&&q)for(const x of T[k])if(!counts.has(x.group))counts.set(x.group,0);
  const filtered=pool.filter(r=>!filt||r[key]===filt);
  const per=24, max=Math.max(1,Math.ceil(filtered.length/per)), page=Math.min(max,Math.max(1,parseInt(params.get('page'))||1));
  const side=[['',pool.length],...[...counts].filter(([x,n])=>n||x===filt)];
  const options=side.map(([v,n])=>`<a class="${v===filt?'here':''}" href="${link(k,{q,[key]:v,...facets})}"><span>${!v?'全部':esc(mix?labels[v]:v)}</span><b>${n}</b></a>`).join('');
  const results=filtered.slice((page-1)*per,page*per).map(r=>line(r,mix)).join('');
  const alt={q:'d',d:'q',s:'b',b:'s',m:'n',n:'m'}[k];
  const href=n=>link(k,{q,[key]:filt,page:n,...facets});
  const pages=Array.from({length:max},(_,i)=>i+1).filter(i=>i===1||i===max||Math.abs(i-page)<3);
  const pagination=max>1?`<nav class="pagination" aria-label="分页">${page>1?`<a aria-label="上一页" href="${href(page-1)}">${icon('prev',16)}</a>`:''}
  ${pages.map((n,i)=>(i&&pages[i-1]<n-1?'<span>…</span>':'')+`<a href="${href(n)}" ${n===page?'aria-current="page"':''}>${n}</a>`).join('')}
  ${page<max?`<a aria-label="下一页" href="${href(page+1)}">${icon('next',16)}</a>`:''}</nav>`:'';
  return `<div class="wrap page"><div class="kheader">${pagehead(k,groupNames[k],hints[k]||'搜索中文名称、牌号、编号或英文术语，空格分隔多个条件。结果也包含直接关联的材料和工序。')}
     ${alt&&T[alt]?.length?navLink(alt):''}</div>
     <div class="catalog"><aside><div class="sidecap">${mix?'资料类型':'按分类浏览'}</div><div class="groupLinks">${options}</div></aside>
     <div class="listing">${searchBar(q,true)}${facetControl(k,facets,before.filter(x=>!filt||x.group===filt))}
      <div class="reshead"><b>${filtered.length} 条结果</b>${q||filt||Object.keys(facets).length?`<a href="#${k}">重置筛选 ×</a>`:''}${q&&!mix?`<a href="${link('all',{q})}">全库检索</a>`:''}
      <span class="spacer"></span>${k==='saved'&&saved.length?`<button type="button" class="miniBtn" data-do="export-saved-md">导出清单 .md</button><button type="button" class="miniBtn" data-do="export-saved-json">备份 JSON</button>`:''}<a href="#compare">对比 <span class="compCount"></span></a></div>
      ${results||((k==='saved'&&!saved.length)?empty('这里还没有收藏','浏览时点书签图标即可留存常用条目。','r','浏览产品路线'):empty('未找到匹配条目','可试用更短的牌号、去掉状态后缀或清除分类。',k,'清除筛选'))}${pagination}
      ${k==='saved'&&recent.length?`<div class="recentStrip"><h3>最近浏览</h3><div class="rels">${recent.map(by).filter(Boolean).map(x=>compact(x)).join('')}</div></div>`:''}
     </div></div></div>`;
}


function mdinline(s){
 return esc(s).replace(/\[\[([A-Z][A-Z0-9]+)\]\]/g,(_,id)=>`<a class="inline-ref" href="#${id}" title="${esc(by(id)?.name)}">${id} ↗</a>`)
  .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>');
}
function article(s){
  return s.split(/\n\s*\n/).map(part=>{
    const a=part.trim().split('\n'), x=a[0];
    if(x.startsWith('## '))return '<h2>'+mdinline(x.slice(3))+'</h2>';
    if(x.startsWith('### '))return '<h3>'+mdinline(x.slice(4))+'</h3>';
    if(x.startsWith('> '))return '<blockquote>'+mdinline(part.slice(2))+'</blockquote>';
    if(x.startsWith('- '))return '<ul>'+a.map(v=>'<li>'+mdinline(v.slice(2))+'</li>').join('')+'</ul>';
    if(/^\d+\. /.test(x))return '<ol>'+a.map(v=>'<li>'+mdinline(v.replace(/^\d+\. /,''))+'</li>').join('')+'</ol>';
    if(x.startsWith('|')){
      const row=(v,tag)=>'<tr>'+v.replace(/^\||\|$/g,'').split('|').map(t=>'<'+tag+'>'+mdinline(t.trim())+'</'+tag+'>').join('')+'</tr>';
      return '<div class="scroll"><table><thead>'+row(x,'th')+'</thead><tbody>'+a.slice(2).map(v=>row(v,'td')).join('')+'</tbody></table></div>';
    }
    return '<p>'+mdinline(part)+'</p>';
  }).join('')
}
function valBlock(r,k){
  if(k==='path')return list(r[k]).map((x,i)=>`<a href="#${x.id}" class="ministep">${format(i+1)}. ${esc(x.name)}</a>`).join('');
  if(['materials','tests','material','applies'].includes(k))return `<div class="rels">${refGroup(r[k])}</div>`;
  return esc(r[k]);
}
function flow(r){
 const steps=list(r.path);
 const stepDefs=steps.map(x=>(reverse.get(x.id)||[]).filter(d=>d.type==='d'));
 return `<section class="flow"><div class="flowTitle"><h2>典型工序 <small>${steps.length} 步</small></h2><button data-do="steps">全部展开 ${icon('down',14)}</button></div><p class="muted">展开查看原理、变量和风险。示例仅标主要工序，转序清洁、过程检验等按图样和工艺评定安排。</p>
 ${steps.length>=5?`<div class="scrollHint">左右滑动查看全部 ${steps.length} 道工序 →</div>`:''}<div class="flowGraph" role="group" aria-label="工艺流程节点图">${steps.map((x,i)=>`${i?'<span class="flowArr" aria-hidden="true">→</span>':''}<button type="button" class="flowNode" data-open-step="${i}" title="${esc(x.id+' '+x.name)}"><span class="fnIdx">${format(i+1)}</span><span class="fnName">${esc(x.name)}</span>${stepDefs[i].length?`<em class="fnRisk" title="${stepDefs[i].length} 项关联缺陷风险">${stepDefs[i].length} 险</em>`:''}</button>`).join('')}</div>
 ${steps.map((x,i)=>`<details data-step-idx="${i}"><summary><span>${format(i+1)}</span><b>${esc(x.name)}</b><small>${x.id}</small>${icon('down',16)}</summary>
  <div class="stepInfo">${['principle','variables','risk','check'].map(f=>`<p><b>${fields[f]}</b>${esc(x[f])}</p>`).join('')}${jump('查看工艺与来源',x.id)}${stepDefs[i].length?`<div class="stepDefects"><strong>本步关联缺陷风险</strong><div>${stepDefs[i].map(d=>`<a href="#${d.id}">${sym(d.id)} ${esc(d.name)}</a>`).join('')}</div></div>`:''}</div></details>`).join('')}</section>`
}
function facts(r){
 const nums=props.get(r.id)||[];
 if(!nums.length)return '';
 return `<section class="propList"><h2>带条件的材料数值</h2><p class="muted">下限、范围、典型值与公称值分开阅读。点击编号核对原始资料。</p>
 ${nums.map(n=>`<a class="prop" href="#${n.id}"><span>${sym(n.id)} ${esc(n.name)}<small>${esc(n.group)}　·　${esc(n.condition)}</small></span><b>${esc(n.value)} <small>${esc(n.unit)}</small></b></a>`).join('')}</section>`;
}
function refs(r){
 const items=list(r.refs).filter(x=>'sb'.includes(x.type));
 if(!items.length)return '';
 return `<section class="refs"><h2>资料与标准 <small>${items.length}</small></h2>
 <p class="muted">来源用于核对原理和适用范围。标准须按订单复核版本，手册目录和厂商样本不提供本批合格证明。</p>
 ${items.map(x=>`<div class="srcRow"><a href="#${x.id}">${sym(x.id)} <span>${esc(x.org||x.region)} · ${title(x)}<small>${esc(x.kind||x.group)}　/　${esc(x.note||x.use)}</small></span></a>${external(x.url,'原文')}</div>`).join('')}</section>`;
}
function connections(r){
 const rows=reverse.get(r.id)||[];
 let sections=types.map(k=>[k,rows.filter(x=>x.type===k&&k!=='n')]).filter(([k,a])=>a.length);
 const up=by(r.material);
 if(!sections.length&&!up)return '';
 return `<section class="backlinks"><h2>关联查询</h2>${up?compact(up):''}${sections.map(([k,a])=>`<details ${a.length<7||k==='r'?'open':''}><summary>${labels[k]}　${a.length} ${icon('down',15)}</summary>
    <div class="relist">${a.map(x=>`<a href="#${x.id}">${sym(x.id)}<span>${esc(short(x))}</span></a>`).join('')}</div>
    </details>`).join('')}</section>`;
}
function detail(r){
 let keys=showFields[r.type];
 const notes={m:'牌号列举用于查找。化学、产品形态、交货状态与适用标准全部核准后才能决定代用。',
  r:'候选材料可能对应不同支路。这里仅给代表性主线，具体验收与施工按受控图样、工艺和合同执行。',
  s:'这是适用范围的查找入口。版次、修订件、管辖地与项目采标记录优先核对。',
  b:'外部站点可能有地区、网络、订阅或机构权限限制。根据标题、发布机构和编号可在原始目录继续检索。',
  p:'此处是工艺选择与验证线索。设备参数和安全措施须按材料、设备和现场条件评定。',
  q:'方法标准与验收标准须配套。确定取样、仪器、覆盖范围及判定规则后再放行。',
  n:'将数值与材料状态及原始来源一起使用。不可跨牌号、厚度区间或产品形态外推。',
  d:'现场先保全证据、隔离潜在受影响批次。以下列出待检假设，原因需由实物和记录共同验证。'};
 const arr=T[r.type], i=arr.indexOf(r);
 const prev=arr[i-1], next=arr[i+1];
 return `<div class="wrap page detail">
   <div class="crumb"><button data-do="up">${icon('back',16)} 返回</button> <a href="#${r.type}">${labels[r.type]}</a>${icon('next',13)}<a href="${link(r.type,{group:r.group})}">${esc(r.group)}</a></div>
   <div class="detailhead"><div><div class="eyebrow"><i></i> ${r.id}　 /　${typeEnglish[r.type].toUpperCase()}</div>
     <h1>${title(r)}</h1>${r.en?`<p>${esc(r.en)}</p>`:''}</div>${actions(r,true)}</div>
   <div class="reading">
    <article>${r.type==='g'?`<div class="prose"><p class="deck">${esc(r.intro)}</p>${r.id==="H01"?steelView():""}${article(r.body)}</div>`:
    `${r.url?external(r.url,'打开原始资料','bright'):''}${r.value?`<div class="value">${esc(r.value)} <small>${esc(r.unit)}</small></div>`:''}
     ${keys.map(k=>k==='path'?flow(r):`<section class="field ${['risk','caution','blind'].includes(k)?'warn':''}">
       <h2>${fields[k]}</h2><div>${valBlock(r,k)}</div></section>`).join('')}
     ${facts(r)}`}
    ${refs(r)}
    <div class="stepNav">${prev?`<a href="#${prev.id}">${icon('prev',15)}${esc(short(prev))}</a>`:'<span></span>'}${next?`<a href="#${next.id}">${esc(short(next))}${icon('next',15)}</a>`:''}</div>
    </article>
    <aside>${assetIds[r.id]?`<div class="cutaway"><img width="360" height="270" alt="${esc(r.name)}示意" src="${pic(assetIds[r.id])}"></div>`:''}
    ${notes[r.type]?`<div class="caution">${icon('target',19)}<p>${notes[r.type]}</p></div>`:''}
    ${r.type==="g"?guideMenu(r):""}${connections(r)}
    <div class="further">${mapLinks(r)}${r.type==='r'?navLink(`forms?form=itp&route=${r.id}`,'生成本路线 ITP 草案')+navLink(`forms?form=routing&route=${r.id}`,'生成本路线工艺卡')+navLink(`forms?form=rfq&route=${r.id}`,'生成询价单草案'):''}${r.type==='m'?((()=>{const dn=(props.get(r.id)||[]).find(n=>n.unit==='g/cm³');return (dn?navLink(`tools?tool=mass&rho=${encodeURIComponent(dn.value)}`,'按此密度估重'):'')+(['M29','M30','M35','M36'].includes(r.id)?navLink(`tools?tool=pren&preset=${r.id}`,'计算耐点蚀当量 PREN'):'');})()):''}${r.type==='d'?navLink(`forms?form=ncr&defect=${r.id}`,'带入 NCR 调查单'):''}${navLink('tools','打开工程计算')}${navLink('b','查阅资料出处')}${navLink('compare')}</div></aside>
   </div></div>`;
}
function compareRows(items,k){
 const rowKeys=k==='n'?['value',...showFields[k]]:showFields[k];
 return rowKeys.map(f=>{
  const vals=items.map(r=>f==='value'?String(r.value+' '+r.unit):String(r[f]||''));
  const differs=items.length>1&&new Set(vals).size>1;
  return {f,differs};
 });
}
function compareExportText(items,k,fmt){
 const rows=compareRows(items,k);
 const head=['比较项',...items.map(r=>`${r.id} ${short(r)}`)];
 const body=rows.map(({f})=>[fields[f]||'数据',...items.map(r=>f==='value'?`${r.value} ${r.unit}`:String(r[f]||'').replace(/[\t\r\n]+/g,' '))]);
 if(fmt==='tsv')return [head.join('\t'),...body.map(b=>b.join('\t'))].join('\n')+'\n';
 const escMd=s=>String(s).replace(/\|/g,'\\|');
 return `| ${head.map(escMd).join(' | ')} |\n| ${head.map(()=>'---').join(' | ')} |\n${body.map(b=>'| '+b.map(escMd).join(' | ')+' |').join('\n')}\n`;
}
function comparison(params){
 const selected=ids((params.get('ids')||'').replaceAll(',',' ')).filter(x=>by(x)&&'rmpqdns'.includes(by(x).type));
 if(selected.length&&selected.every(x=>by(x).type===by(selected[0]).type)){compare=[...new Set(selected)].slice(0,3);persist()}
 let items=compare.map(by).filter(Boolean), k=items[0]?.type;
 const choices=[['M29,M30,M35','304、316L 与 2205'],['M51,M52,M55','5083、6061 与 7075 铝合金'],['P132,P133,P135','激光、等离子与水射流'],['P169,P170,P174','MIG/MAG、TIG 与激光焊'],['P049,P053,P057','砂铸、熔模铸造与高压压铸'],['P236,P237,P239','整件热镀、连续热镀与电镀'],['R018,R029','热轧与组焊 H 型钢'],['Q32,Q33,Q34','渗透、磁粉与超声'],['D39,D40,D41','凝固裂纹、延迟氢裂与层状撕裂']];
 const rows=items.length?compareRows(items,k):[];
 let content=items.length?`<div class="compareHead"><a href="#${k}">${({m:'再选材料',r:'再选产品',n:'再选数值',s:'再选标准',p:'再选工艺',q:'再选检验',d:'再选缺陷'})[k]} ${icon('plus',15)}</a>${items.length>=2?`<button type="button" data-do="diffonly" aria-pressed="${diffOnly}">${diffOnly?'显示全部行':'仅看差异行'}</button>`:''}<button type="button" data-do="export-cmp-md">${icon('copy',16)} 复制 Markdown</button><button type="button" data-do="export-cmp-tsv">${icon('file',16)} 下载 TSV</button><button data-do="share">${icon('copy',16)} 复制对比链接</button><button data-do="clear">清空</button></div>
   ${items.length===1?'<p class="muted">已选一项。请在同一个栏目中再点一个对比按钮。</p>':''}
   <div class="scroll"><table class="cmp ${diffOnly&&items.length>=2?'diffOnly':''}"><thead><tr><th>比较项</th>${items.map(r=>`<th><button data-remove="${r.id}" aria-label="移除 ${esc(short(r))}">${icon('close',17)}</button><a href="#${r.id}">${sym(r.id)}<br>${title(r)}</a></th>`).join('')}</tr></thead>
   <tbody>${rows.map(({f,differs})=>`<tr class="${differs?'diffRow':'sameRow'}"><th>${fields[f]||'数据'}</th>${items.map(r=>`<td>${f==='value'?esc(r.value+' '+r.unit):valBlock(r,f)}</td>`).join('')}</tr>`).join('')}
   <tr class="diffRow"><th>出处</th>${items.map(r=>`<td>${r.url?external(r.url,'原始目录'):list(r.refs).map(x=>`<a class="inline-ref" href="#${x.id}">${x.id}</a>`).join(' ')}</td>`).join('')}</tr></tbody></table></div>`:
   empty('尚未选择对比项','在列表或条目页点击双栏图标，添加同一类的两到三项。','m','选择材料');
 return `<div class="wrap page">${pagehead('compare','并排对比','最多展示三项同类记录。示例工序只描述主要路径，材料数值须连同状态、厚度和测试条件一起看。')}
   ${content}<div class="presets"><h2>常用对比</h2>${choices.map(([v,t])=>`<a href="#compare?ids=${v}">${t} ${icon('arrow',16)}</a>`).join('')}</div></div>`
}
function about(){
 return `<div class="wrap page">${pagehead('about','如何使用这本图谱','研究基准 '+A.date+'　·　面向产品设计、采购、生产与质量沟通')}
 <div class="prose about"><h2>沿一条产品路线查下去</h2><p>先看 <a href="#R001">斜齿轮</a> 的材料选择和加工路线，展开“气体渗碳、低压渗碳与淬火”了解变量。再点 <a href="#Q23">硬化层测量</a> 查取样位置与方法边界。若要比较候选，在相同栏目中选两到三项。</p>
 <h2>怎样理解数字</h2><p>一条材料记录可能是合金族，也可能聚焦一个牌号。工艺条目既有单项方法，也有相关工序组。产品路线给出代表性主线，省略部分转运、清理、复验和并行支路。数量表示收录记录，不代表行业总数或市场份额。</p>
 <h2>资料的使用边界</h2><p>资料按统计、报告、标准目录、协会指南、厂商样本等标注。原理、风险与交付建议为综合整理，文末链接提供主题和数据的核对入口。部分手册仅查到目录或摘要。未取得的付费条文不作逐条引述或合格判定。</p>
 <p>实际交付先核司法管辖地、采用规范、图样版本和合同。未指定的温度、能力、压力、公差和抽样频次不能从相似零件推定。高风险操作由具备相应资格的人员根据经评定的程序执行。</p>
 <h2>本地数据与模型</h2><p>关键词检索、对比和计算均在浏览器运行。收藏和最近的对比仅尝试保存到当前浏览器。页面中的三维图为原创教学示意，尺寸、配合和材料颜色不作制造或验收依据。</p>
 <div class="further">${navLink('s')}${navLink('b')}${external(A.repo+'/tree/main/data','查看可复用数据')}${external(A.repo+'/tree/main/handbook','阅读 Markdown 分册')}</div></div></div>`;
}


let prior='', prevKey='', memory=new Map(), initialized=false;
const boxes=()=>[$('#panel'),$('#searchBox')];
function closeBoxes(){for(const box of boxes())if(box.open)box.close()}
function menu(){
 let nav=$('#nav'),b=$('[data-do=menu]');
 const open=nav.classList.toggle('open');b.setAttribute('aria-expanded',String(open));b.innerHTML=icon(open?'close':'menu',23)
}
function render(){
 closeBoxes();
 const [key,params]=loc(),r=db.get(key);
 if(prior&&prior!==location.hash)memory.set(prior,scrollY);
 let type=r?.type||key;
 mast(type);
 const titleText=r?(r.code||r.name):groupNames[key];
 document.title=key==='home'?'金属工业图谱 · Metal Atlas':(titleText||'未找到条目')+' · 金属工业图谱';
 let html;
 if(r){html=detail(r);pushRecent(r.id)}
 else if(key==='home')html=home();
 else if(key==='atlas')html=window.atlasPage(params);
 else if(key==='forms')html=window.formsPage(params);
 else if(types.includes(key)||key==='all'||key==='saved')html=catalog(key,params);
 else if(key==='compare')html=comparison(params);
 else if(key==='tools')html=window.calcPage(params);
 else if(key==='about')html=about();
 else html=`<div class="wrap page">${empty('未找到条目','请检查编号或回到检索页。','all','全库检索')}</div>`;
 $('#main').innerHTML=html;
 if(key==='tools')window.calcUpdate(true);
 document.body.dataset.view=type;
 persist();
 const selectedItem=$('.groupLinks .here');if(selectedItem){const group=selectedItem.parentElement;group.scrollLeft=selectedItem.offsetLeft-group.offsetLeft-6;group.scrollTop=selectedItem.offsetTop-group.offsetTop-15}
 if(initialized)$('#main').focus({preventScroll:true});
 scrollTo(0,r||key==='home'||key==='compare'||key==='tools'?0:memory.get(location.hash)||0);
 prevKey=prior;prior=location.hash||'#home';initialized=true
}
function go(hash){
 closeBoxes();
 if(location.hash===hash){render();scrollTo(0,0)}
 else location.hash=hash;
}
function setCompare(){
 if(loc()[0]==='compare'){
  history.replaceState(null,'',link('compare',{ids:compare.join(',')}));render()
 }
 persist()
}
function addCompare(id){
 const r=by(id);
 if(compare.includes(id)){compare=compare.filter(x=>x!==id);setCompare();say('已移出对比');return}
 if(compare.length&&by(compare[0]).type!==r.type||compare.length>=3){
  const box=$('#panel');
  const mixed=by(compare[0]).type!==r.type;
  box.innerHTML=`<div class="dlgTitle"><h2>${mixed?'更换对比类别':'对比栏已满'}</h2><button data-do="dismiss" aria-label="关闭">${icon('close')}</button></div>
   <p>${mixed?'当前对比的是'+labels[by(compare[0]).type]+'。切换到'+labels[r.type]+'会替换原有对比项。':'最多放入三项，请先移除一项。'}</p>
   <div class="rowbuttons"><a href="#compare">查看对比</a>${mixed?`<button class="bright" data-switch="${r.id}">换成当前条目</button>`:''}</div>`;
  box.showModal();return;
 }
 compare.push(id);setCompare();
 say('已加入对比 · '+compare.length+' / 3');
}
function quickDefault(){
 return recent.length?`<div class="quickLabel">最近浏览</div>`+recent.slice(0,6).map(by).filter(Boolean).map(r=>`<a href="#${r.id}">${sym(r.id)} ${title(r)} ${icon('arrow',15)}</a>`).join(''):'';
}
function searchDialog(){
 const box=$('#searchBox');
 box.innerHTML=`<div class="dlgTitle"><h2>全库检索</h2><button data-do="dismiss" aria-label="关闭">${icon('close')}</button></div>${searchBar()}${suggest()}<div id="quick">${quickDefault()}</div>`;
 box.showModal();box.querySelector('input').focus();
}
function share(){
 const [k]=loc(),url=A.site+(k==='compare'?link(k,{ids:compare.join(',')}):location.hash||'#home');
 function fallback(){
   const box=$('#panel');
   box.innerHTML=`<div class="dlgTitle"><h2>复制链接</h2><button data-do="dismiss" aria-label="关闭">${icon('close')}</button></div><input class="shareInput" readonly value="${esc(url)}">`;
   box.showModal();box.querySelector('input').select()
 }
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url).then(()=>say('网页链接已复制')).catch(fallback);else fallback()
}
function triggerDownload(name,text,mime,bom=false){
 const blob=new Blob([(bom?'\uFEFF':'')+text],{type:mime+';charset=utf-8'});
 const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),1500);
 say(`已导出 ${name}`);
}
document.addEventListener('submit',e=>{
 if(!e.target.matches('.search'))return;
 e.preventDefault();
 if(e.target.closest('#searchBox')){
  const act=$('#quick a.active');
  if(act){go(act.getAttribute('href'));return}
 }
 let q=e.target.elements.q.value.trim(), local=e.target.dataset.filter==='true';
 const [k,p]=loc(),type=local?k:'all';
 if(q&&by(q.toUpperCase())&&!local)go('#'+q.toUpperCase());
 else go(link(type,{q,type:local?p.get('type'):'',group:local?p.get('group'):'',...(local?getFacets(k,p):{})}));
});
document.addEventListener('input',e=>{
 if(!e.target.closest('#searchBox')||!e.target.matches('input'))return;
 let q=e.target.value.trim();
 $('#quick').innerHTML=q?(find(q).slice(0,8).map(r=>`<a href="#${r.id}">${sym(r.id)} ${title(r)} ${icon('arrow',15)}</a>`).join('')||'<p>试试更短的牌号或工艺名。</p>'):quickDefault();
});
document.addEventListener('keydown',e=>{
 if($('#searchBox')?.open&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
  const items=$$('#quick a');
  if(items.length){
   e.preventDefault();
   const cur=items.findIndex(x=>x.classList.contains('active'));
   const next=e.key==='ArrowDown'?(cur+1)%items.length:(cur<=0?items.length-1:cur-1);
   items.forEach((x,i)=>x.classList.toggle('active',i===next));
   items[next].scrollIntoView({block:'nearest'});
  }
  return;
 }
 if(e.key==='Escape'&&$('#nav.open'))menu();
 if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!e.target.closest('input,select,textarea'))){
    e.preventDefault();if(!boxes().some(x=>x.open))searchDialog()
 }
});
document.addEventListener('click',e=>{
 if(boxes().includes(e.target)){
   let rect=e.target.getBoundingClientRect();
   if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)e.target.close();
 }
 const a=e.target.closest('a');
 if(a?.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
 if(a?.getAttribute('href')?.startsWith('#')){
   closeBoxes(); if($('#nav.open'))menu();
   if(a.hash===location.hash)scrollTo(0,0);
 }
 const btn=e.target.closest('button');
 if(!btn)return;
 const d=btn.dataset;
 if(d.save){
    const present=saved.includes(d.save);
    if(present)saved=saved.filter(v=>v!==d.save);else saved.unshift(d.save);
    if(loc()[0]==='saved')render();else persist();
    say(present?'已取消收藏':'已收藏到本机浏览器')
 }
 if(d.comp)addCompare(d.comp);
 if(d.switch){compare=[d.switch];closeBoxes();setCompare();say('已更换对比类别')}
 if(d.remove){compare=compare.filter(v=>v!==d.remove);setCompare()}
 if(d.openStep!==undefined){
  const el=document.querySelector(`.flow details[data-step-idx="${d.openStep}"]`);
  if(el){el.open=true;el.scrollIntoView({behavior:'smooth',block:'center'});el.querySelector('summary')?.focus({preventScroll:true})}
  return;
 }
 switch(d.do){
 case 'menu':menu();break;
 case 'up':if(prevKey&&prevKey!==prior&&history.length>1)history.back();else go('#'+(by(loc()[0])?.type||'home'));break;
 case 'dismiss':closeBoxes();break;
 case 'search':searchDialog();break;
 case 'clear':compare=[];diffOnly=false;setCompare();break;
 case 'diffonly':diffOnly=!diffOnly;render();break;
 case 'export-cmp-md':{
  const items=compare.map(by).filter(Boolean);
  if(items.length){
   const md=compareExportText(items,items[0].type,'md');
   if(navigator.clipboard?.writeText)navigator.clipboard.writeText(md).then(()=>say('对比表格 Markdown 已复制')).catch(()=>triggerDownload('Metal-Atlas-compare.md',md,'text/markdown'));
   else triggerDownload('Metal-Atlas-compare.md',md,'text/markdown');
  }
 }break;
 case 'export-cmp-tsv':{
  const items=compare.map(by).filter(Boolean);
  if(items.length)triggerDownload(`Metal-Atlas-compare-${items.map(x=>x.id).join('-')}.tsv`,compareExportText(items,items[0].type,'tsv'),'text/tab-separated-values',true);
 }break;
 case 'export-saved-md':{
  const items=saved.map(by).filter(Boolean);
  const md='# 金属工业图谱 · 我的收藏\n\n'+items.map(r=>`- **${r.id}** ${short(r)}（${labels[r.type]} / ${r.group}）— ${A.site}#${r.id}`).join('\n')+'\n';
  triggerDownload('Metal-Atlas-saved.md',md,'text/markdown',false);
 }break;
 case 'export-saved-json':{
  triggerDownload('Metal-Atlas-saved.json',JSON.stringify({date:A.date,saved,compare,recent},null,2),'application/json',false);
 }break;
 case 'print':
  {const was=$$('details:not([open])');was.forEach(x=>x.open=true);window.print();was.forEach(x=>x.open=false)}break;
 case 'share':share();break;
 case 'steps':{const els=$$('.flow details'),show=els.some(s=>!s.open);els.forEach(d=>d.open=show);btn.innerHTML=(show?'全部收起 ':'全部展开 ')+icon('down',14)}break;
 }
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('hashchange',render);
document.addEventListener('DOMContentLoaded',render);
