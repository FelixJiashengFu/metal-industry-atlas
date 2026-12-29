'use strict';
/* Values are dimensional examples, never machine settings or design allowables. */
const num=(x,max=4)=>new Intl.NumberFormat('zh-CN',{maximumFractionDigits:max}).format(x);
const check=(yes,reason)=>{if(!yes)throw new RangeError(reason)};
const def=(name,label,value,unit='',min=0,max=1e10)=>({name,label,value,unit,min,max});
const sel=(name,label,values)=>({name,label,values});
const choices={bar:'实心圆棒',plate:'板材 / 扁条',pipe:'圆管',rhs:'方矩管（忽略圆角）',hex:'正六角棒',coil:'卷材（直径法）'};
const defaults={
 bar:[def('d','直径',50,'mm')],
 plate:[def('w','宽度',1000,'mm'),def('t','厚度',3,'mm')],
 pipe:[def('d','外径',60,'mm'),def('t','壁厚',3,'mm')],
 rhs:[def('w','外宽',80,'mm'),def('h','外高',40,'mm'),def('t','壁厚',3,'mm')],
 hex:[def('w','对边宽度',30,'mm')],
 coil:[def('d','外径',1100,'mm'),def('i','内径',508,'mm'),def('k','填充系数',.98,'',.01,1)]
};
const mathTools={
 mass:{name:'理论重量',intro:'选择截面，输入净尺寸及密度。先按实心均质材料估重，再核多孔、覆层、圆角和加工余量。',
  calc:'m [kg] = 截面积 [mm²] × 长度 [mm] × 密度 [g/cm³] × 10⁻⁶ × 数量',
  note:'示例密度 7.85 g/cm³ 取普通结构钢近似值。方矩管忽略内外圆角，卷材按圆环体积及卷紧程度估计。结算按约定称重或专用型材表。',
  refs:'STDN TEAL TI1',form:shape=>[sel('shape','产品形状',choices),...defaults[shape],def('l',shape==='coil'?'卷宽':'长度',shape==='coil'?1250:6000,'mm'),def('rho','材料密度',7.85,'g/cm³',.01,30),def('qty','数量',1,'件',1,1e8)],
  run(v){
    check(Number.isInteger(v.qty),'数量需为正整数。');
    if(v.shape==='pipe')check(v.d>2*v.t,'圆管外径应大于两倍壁厚。');
    if(v.shape==='rhs')check(Math.min(v.w,v.h)>2*v.t,'方矩管两个外边长均须大于两倍壁厚。');
    if(v.shape==='coil')check(v.d>v.i,'卷材外径应大于内径。');
    const area={bar:Math.PI*v.d*v.d/4,plate:v.w*v.t,pipe:Math.PI*v.t*(v.d-v.t),
      rhs:v.w*v.h-(v.w-2*v.t)*(v.h-2*v.t),hex:Math.sqrt(3)/2*v.w*v.w,coil:Math.PI/4*(v.d**2-v.i**2)*v.k}[v.shape];
    check(area>0&&v.l>0&&v.rho>0&&(!['pipe','rhs','plate'].includes(v.shape)||v.t>0),'所有尺寸均须为正数。');
    const one=area*v.l*v.rho*1e-6;
    return ['总理论质量',one*v.qty,'kg',`单件 ${num(one,6)} kg　·　${v.shape==='coil'?'填充有效面积':'截面'} ${num(area,3)} mm²`]
  }},
 cost:{name:'批量成本比较',intro:'对比两条路线的固定费与每件合格品变动费。示例值仅演示计算，金额可用任意同一币种。',
  calc:'路线总额 = 固定费 F + 每件变动费 c × 合格交付量 N。交点 N* = (F₂ − F₁) / (c₁ − c₂)',
  note:'两条路线须满足相同功能与交期。固定投入只算本订单分摊，变动费已含材料损耗、检验、返工与回收净值。阶梯报价、产能上限与多次开机另算。',
  refs:'P287 P290 P293',form:()=>[def('a','A 固定费',2000),def('b','A 单件变动费',42),def('n','合格交付量',1000,'件',1,1e9),def('c','B 固定费',26000),def('d','B 单件变动费',12)],
  run(v){
   check(Number.isInteger(v.n),'请使用整数件数。');
   const a=v.a+v.n*v.b,b=v.c+v.n*v.d,cross=(v.c-v.a)/(v.b-v.d);
   check(Math.max(a,b)<=Number.MAX_SAFE_INTEGER/100,'总金额超出本示例的有效精度。');
   const label=Math.abs(a-b)<1e-7?'两方案在该批量下相同':(a<b?'A':'B')+' 方案本批节省';
   const info=v.b===v.d?(v.a===v.c?'两方案在所有批量相同':'单件变动费相同，没有交点'):cross>0?`理论交点 ${num(cross,3)} 件。超过交点后 ${v.b<v.d?'A':'B'} 的线性成本较低`:'正批量内没有交点';
   return [label,Math.abs(a-b),'金额单位',`A 总计 ${num(a,2)}，单件 ${num(a/v.n,3)}　·　B 总计 ${num(b,2)}，单件 ${num(b/v.n,3)}。${info}`,[['A',a],['B',b]]]
  }},
 yield:{name:'成材率与备料',intro:'先分清单件几何利用率与整件通过率，逐层反推毛坯和原材投入。',
  calc:'投料件数 = 向上取整（合格件数 / 一次通过率）。投料质量 = 投料件数 × 单件净重 / 材料利用率',
  note:'假设不返工、各件净重一致。通过率为期望值，不能保证实际交期。废料折价、起订量和整张套裁需另核。',
  refs:'P290 P297',form:()=>[def('n','计划合格件数',1000,'件',1,1e8),def('m','单件净质量',1.8,'kg',.000001),def('u','几何利用率',75,'%',.01,100),def('y','一次通过率',96,'%',.01,100)],
  run(v){check(Number.isInteger(v.n),'合格件数须为整数。');const n=Math.ceil(v.n*100/v.y),m=n*v.m*100/v.u;
   return ['预计原材需求',m,'kg',`约需 ${num(n)} 件毛坯　·　目标成品 ${num(v.n*v.m)} kg　·　未进目标成品部分 ${num(m-v.n*v.m)} kg（含向上取整）`]}},
 bend:{name:'单弯展开',intro:'输入两段直边的切点长度。角度取从平板弯过的角度，直角折弯填 90°。',
  calc:'BA = π × θ / 180 × (Rᵢ + Kt)。展开长 = 两侧直线切点长度之和 + BA',
  note:'K 为中性层距内表面的距离与板厚之比。示例 0.4 仅演算，按材料批次、模具和实测弯径试折标定。不得把外包尺寸直接当作切点直线长。',
  refs:'KF P114 SPR',form:()=>[def('a','直段 A',50,'mm'),def('b','直段 B',80,'mm'),def('t','厚度 t',2,'mm',.0001),def('r','内半径 Rᵢ',3,'mm',.0001),def('k','K 系数',.4,'',0,1),def('angle','弯过角度 θ',90,'°',.01,179.99)],
  run(v){const len=(v.r+v.k*v.t)*v.angle*Math.PI/180;return ['理论展开长度',len+v.a+v.b,'mm',`中性层弧长 BA = ${num(len)} mm　·　中性层半径 ${num(v.r+v.k*v.t)} mm`]}},
 fit:{name:'孔轴极限配合',intro:'输入同一基本尺寸的孔轴偏差，正值为大于基本尺寸。请特别留意 μm 与 mm 的换算。',
  calc:'最小间隙 = 孔下偏差 − 轴上偏差。最大间隙 = 孔上偏差 − 轴下偏差。负值表示过盈',
  note:'仅比较给定极限，零间隙边界单独陈述。未计几何误差、测量不确定度、温升、表面压平及表层厚度。',
  refs:'G1800X1 G1800X2 I14253',form:()=>[def('b','基本尺寸',30,'mm',.001),def('lo','孔下偏差',0,'μm',-1e6,1e6),def('hi','孔上偏差',21,'μm',-1e6,1e6),def('slo','轴下偏差',-20,'μm',-1e6,1e6),def('shi','轴上偏差',-7,'μm',-1e6,1e6)],
  run(v){check(v.hi>=v.lo&&v.shi>=v.slo,'每组上偏差应不小于下偏差。');check(Math.min(v.lo,v.slo)/1000+v.b>0,'孔和轴的极限尺寸需为正。');
  const mi=v.lo-v.shi,ma=v.hi-v.slo;
  return [mi===ma&&ma===0?'始终零间隙':mi>=0?'间隙配合':ma<=0?'过盈配合':'过渡配合',num(mi)+' 至 '+num(ma),'μm 间隙',`孔 ${num(v.b+v.lo/1000,6)}–${num(v.b+v.hi/1000,6)} mm　·　轴 ${num(v.b+v.slo/1000,6)}–${num(v.b+v.shi/1000,6)} mm`]}},
 zinc:{name:'纯锌层换算',intro:'用纯锌室温密度估算等效平均厚度。质量按每平方米板面投影面积计，先确定标识是单面还是双面合计。',
  calc:'等效平均厚度 [μm] = 单面单位面积质量 [g/m²] / 7.133 [g/cm³]',
  note:'双面等分为明确假设。实际两面可不等厚。锌铁合金、锌铝镁及热浸制件请按相应体系与实测值验收，不能将换算厚度作局部最低值。',
  refs:'GAUGE G2518 I2178',form:()=>[sel('side','质量口径',{two:'双面合计，假设等分',one:'指定单面'}),def('w','单位面积质量',275,'g/m²',.001)],
  run(v){const w=v.w/(v.side==='two'?2:1);return ['单面等效平均厚度',w/7.133,'μm',`单面折算 ${num(w)} g/m²。按纯锌计算，未校正界面合金或表面轮廓。`]}},
 paint:{name:'液体涂料用量',intro:'给定净涂装面积、目标干膜、混合后体积固体分和估计利用率。多道不同漆种须分开算。',
  calc:'理论涂布率 [m²/L] = 10 × 体积固体分 [%] / 干膜厚 [μm]。用量 = 面积 / 涂布率 / 利用率小数',
  note:'仅作备料粗算。实际还受表面轮廓、复杂边缘、混合损耗、膜厚分布和包装规格影响。体积固体分不能用质量固含量替代。',
  refs:'PAINT P247 I19840',form:()=>[def('a','净涂装面积',120,'m²',.001),def('t','目标总干膜',80,'μm',.001),def('s','体积固体分',65,'%',.01,100),def('u','涂料利用率',75,'%',.01,100)],
  run(v){const q=v.s*10/v.t;return ['预计混合漆用量',v.a/q*100/v.u,'L',`理论涂布率 ${num(q)} m²/L　·　理论湿膜 ${num(v.t*100/v.s)} μm　·　无损耗用量 ${num(v.a/q)} L`]}},
 capability:{name:'过程能力',intro:'对已稳定、近似正态、具有双侧规格的单一过程，用组内标准差计算潜在能力及偏心影响。',
  calc:'Cp = (USL − LSL) / (6σ)。Cpk = min[(USL − μ) / (3σ), (μ − LSL) / (3σ)]',
  note:'不以示例给出通用合格阈值。先查时间顺序、量具、分层和分布。用总体标准差而非组内估计时通常报告 Pp、Ppk。均值越出规格时 Cpk 可为负。',
  refs:'CPK Q55',form:()=>[def('l','规格下限 LSL',19.9,'',-1e10),def('u','规格上限 USL',20.1,'',-1e10),def('m','均值 μ',20.02,'',-1e10),def('s','组内标准差 σ',.02,'',1e-12)],
  run(v){check(v.u>v.l,'规格上限必须大于下限。');const p=(v.u-v.l)/(6*v.s),a=(v.u-v.m)/(3*v.s),b=(v.m-v.l)/(3*v.s);
    return ['Cpk · 考虑偏心',Math.min(a,b),'',`Cp = ${num(p)}　·　上侧 Cpu = ${num(a)}　·　下侧 Cpl = ${num(b)}`]}},
 turning:{name:'车削参数换算',intro:'将已由工艺确认的线速度、直径和每转进给换算为理论转速与进给速度。',
  calc:'n [r/min] = 1000 × v [m/min] / (π D [mm])。vƒ [mm/min] = f [mm/r] × n',
  note:'单行程恒直径纯切削时间，不含切入、换刀和装夹。演算值不构成设备设定，机床、工件夹持及刀具安全限制须另行核准。',
  refs:'CUT P138 GUARD',form:()=>[def('v','线速度',100,'m/min',.001),def('d','加工直径',50,'mm',.001),def('f','每转进给',.2,'mm/r',.00001),def('l','行程',120,'mm',.001)],
  run(v){const n=v.v*1000/(Math.PI*v.d);return ['理论主轴转速',n,'r/min',`进给速度 ${num(v.f*n)} mm/min　·　纯切削时间 ${num(v.l/(v.f*n))} min`]}}
};
function toolHTML(config,shape){
 return config.form(shape).map(x=>`<label>${esc(x.label)} ${x.unit?`<small>／ ${esc(x.unit)}</small>`:''}
  ${x.values?`<select name="${x.name}">${Object.entries(x.values).map(([k,n])=>`<option value="${k}" ${shape===k?'selected':''}>${n}</option>`).join('')}</select>`:
    `<input type="number" step="any" min="${x.min}" max="${x.max}" name="${x.name}" value="${x.value}" required>`}</label>`).join('')
}
window.calcPage=params=>{
 const key=Object.hasOwn(mathTools,params.get('tool'))?params.get('tool'):'mass',t=mathTools[key];
 return `<div class="wrap page">${pagehead('tools','工程计算','输入值均为可改的演算示例。实时计算只在本机完成，不上传尺寸或成本。')}
 <div class="toolArea"><nav class="toolTabs" aria-label="选择计算方式">${Object.entries(mathTools).map(([id,v])=>`<a href="#tools?tool=${id}" ${key===id?'aria-current="page"':''}>${v.name}</a>`).join('')}</nav>
 <section class="toolForm" data-tool="${key}"><h2>${t.name}</h2><p class="muted">${esc(t.intro)}</p>
 <form id="calc"><div class="inputs">${toolHTML(t,'plate')}</div></form>
 ${key==='mass'?`<div class="rhoButtons"><span>常用密度</span>${[['钢示例',7.85],['6061',2.70],['5083',2.66],['7075',2.81],['Ti-6Al-4V',4.43]].map(([name,v])=>`<button data-rho="${v}">${name} · ${v}</button>`).join('')}</div>`:''}
 <div class="answer" role="status" aria-live="polite"></div>
 <h3>计算依据</h3><div class="mathnote">${esc(t.calc)}</div><p>${esc(t.note)}</p>
 <div class="toolrefs rels">${list(t.refs).map(r=>compact(r)).join('')}</div><button data-reset="true">恢复演算示例</button></section></div></div>`;
};
window.calcUpdate=()=>{
 const el=$('#calc'),ans=$('.answer'),t=mathTools[$('.toolForm').dataset.tool];
 try{
  const input=Object.fromEntries([...el.elements].map(a=>[a.name,a.type==='number'?a.valueAsNumber:a.value]));
  for(const f of t.form(input.shape)){
    if(!f.values)check(Number.isFinite(input[f.name])&&input[f.name]>=f.min&&input[f.name]<=f.max,`请检查“${f.label}”，允许范围为 ${f.min} 至 ${f.max}。`)
  }
  const [name,value,unit,msg,bars]=t.run(input);
  check(typeof value==='string'||Number.isFinite(value),'结果超出数值范围。');
  const show=typeof value!=='number'?value:(Math.abs(value)>0&&Math.abs(value)<1e-5?value.toExponential(4):num(value,6));
  ans.innerHTML=`<p>${esc(name)}</p><div class="big">${esc(show)} <span>${esc(unit)}</span></div><p>${esc(msg)}</p>${bars?bars.map(([l,x])=>`<div class="costBar">${l}<span><i style="width:${x/(Math.max(...bars.map(v=>v[1]))||1)*100}%"></i></span>${num(x,2)}</div>`).join(''):''}`;
 }catch(e){ans.textContent=e.message}
};
document.addEventListener('input',e=>{
 if(!e.target.closest('#calc'))return;
 if(e.target.name==='shape'){
   const shape=e.target.value,el=$('#calc'),keep=['qty','rho'].map(x=>el.elements[x].value);
   $('.inputs').innerHTML=toolHTML(mathTools.mass,shape);el.elements.qty.value=keep[0];el.elements.rho.value=keep[1];el.elements.shape.focus()
 }
 window.calcUpdate()
});
document.addEventListener('submit',e=>{if(e.target.id==='calc'){e.preventDefault();window.calcUpdate()}});
document.addEventListener('click',e=>{
 if(e.target.dataset.rho){$('#calc').elements.rho.value=e.target.dataset.rho;window.calcUpdate()}
 if(e.target.dataset.reset){render()}
});
