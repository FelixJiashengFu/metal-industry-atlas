'use strict';
/* Values are dimensional examples, never machine settings or design allowables. */
const num=(x,max=4)=>new Intl.NumberFormat('zh-CN',{maximumFractionDigits:max}).format(x);
const check=(yes,reason)=>{if(!yes)throw new RangeError(reason)};
const def=(name,label,value,unit='',min=0,max=1e10)=>({name,label,value,unit,min,max});
const sel=(name,label,values)=>({name,label,values});
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
const choices={bar:'实心圆棒',plate:'板材 / 扁条',pipe:'圆管',rhs:'方矩管（忽略圆角）',hex:'正六角棒',coil:'卷材（直径法）'};
const defaults={
 bar:[def('d','直径',50,'mm')],
 plate:[def('w','宽度',1000,'mm'),def('t','厚度',3,'mm')],
 pipe:[def('d','外径',60,'mm'),def('t','壁厚',3,'mm')],
 rhs:[def('w','外宽',80,'mm'),def('h','外高',40,'mm'),def('t','壁厚',3,'mm')],
 hex:[def('w','对边宽度',30,'mm')],
 coil:[def('d','外径',1100,'mm'),def('i','内径',508,'mm'),def('k','填充系数',.98,'',.01,1)]
};

/* Illustrative presets for quick exploration (never mill certificates). */
const cePresets={
 q235:{label:'Q235B 示例',vals:{c:0.16,mn:0.60,si:0.20,cr:0,mo:0,v:0,ni:0,cu:0,b:0}},
 q355:{label:'Q355 / S355 示例',vals:{c:0.18,mn:1.35,si:0.30,cr:0.05,mo:0.02,v:0.01,ni:0.05,cu:0.05,b:0}},
 '42crmo':{label:'42CrMo 示例',vals:{c:0.42,mn:0.75,si:0.25,cr:1.05,mo:0.20,v:0,ni:0,cu:0,b:0}},
 hsla:{label:'低合金高强 示例',vals:{c:0.10,mn:1.50,si:0.25,cr:0.20,mo:0.25,v:0.05,ni:0.30,cu:0.20,b:0.001}}
};
/* Typical composition entries from data/properties.tsv N006-N011 (unstated elements set to 0 for demo). */
const prenBench=[
 {key:'M29',nid:'N006',label:'304L',cr:18.1,mo:0,n:0,w:0},
 {key:'M30',nid:'N007',label:'316L',cr:17.2,mo:2.1,n:0,w:0},
 {key:'M35',nid:'N008',label:'2205',cr:22.4,mo:3.1,n:0.17,w:0},
 {key:'M36-904L',nid:'N010',label:'904L',cr:19.8,mo:4.3,n:0,w:0},
 {key:'M36',nid:'N009',label:'2507',cr:25.0,mo:4.0,n:0.27,w:0},
 {key:'M36-254',nid:'N011',label:'254 SMO',cr:20.0,mo:6.1,n:0.2,w:0}
];
const prenPresets=Object.fromEntries(prenBench.flatMap(x=>[
 [x.key,{label:`${x.label} (${x.nid})`,vals:{cr:x.cr,mo:x.mo,n:x.n,w:x.w,kn:'16'}}],
 [x.nid,{label:`${x.label} (${x.nid})`,vals:{cr:x.cr,mo:x.mo,n:x.n,w:x.w,kn:'16'}}]
]));
const thermalPresets=[
 ['碳钢 示例',12],['奥氏体不锈钢 示例',16.5],['铝合金 示例',23],['铜合金 示例',17],['钛合金 示例',8.6]
];

function svgWrap(title,inner,w=520,h=176){
 return `<div class="vizBox"><svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div><div class="scrollHint mobileOnly">左右滑动查看完整图表 →</div>`;
}
function vizMass(v){
 const c=`fill="#ff713328" stroke="#ff935f" stroke-width="2"`, dim=`fill="#b6bdc2" font-size="11" font-family="SFMono-Regular,Consolas,monospace"`, g=`stroke="#303537" stroke-width="1" stroke-dasharray="3 3"`;
 let body='';
 if(v.shape==='bar'){
  body=`<line x1="160" y1="88" x2="360" y2="88" ${g}/><line x1="260" y1="20" x2="260" y2="156" ${g}/>
   <circle cx="260" cy="88" r="52" ${c}/>
   <line x1="208" y1="88" x2="312" y2="88" stroke="#d1d6d9" stroke-width="1.2"/>
   <text x="260" y="156" text-anchor="middle" ${dim}>Ø ${num(v.d,2)} mm  ·  L ${num(v.l,1)} mm</text>`;
 }else if(v.shape==='plate'){
  const ratio=clamp(v.t/Math.max(v.w,1e-6),0.06,0.45), bh=Math.max(12,Math.round(ratio*260));
  const y=Math.round(84-bh/2);
  body=`<rect x="120" y="${y}" width="280" height="${bh}" rx="1" ${c}/>
   <line x1="120" y1="${y+bh+18}" x2="400" y2="${y+bh+18}" stroke="#9aa4aa" stroke-width="1"/>
   <text x="260" y="${y+bh+34}" text-anchor="middle" ${dim}>w ${num(v.w,2)} mm  ×  t ${num(v.t,2)} mm  ·  L ${num(v.l,1)} mm</text>`;
 }else if(v.shape==='pipe'){
  const ir=clamp((v.d-2*v.t)/v.d*52,8,48);
  body=`<line x1="160" y1="84" x2="360" y2="84" ${g}/><line x1="260" y1="18" x2="260" y2="150" ${g}/>
   <circle cx="260" cy="84" r="52" ${c}/><circle cx="260" cy="84" r="${ir.toFixed(1)}" fill="#131617" stroke="#ff935f" stroke-width="1.6"/>
   <text x="260" y="160" text-anchor="middle" ${dim}>OD ${num(v.d,2)} mm  ·  t ${num(v.t,2)} mm  ·  ID ${num(v.d-2*v.t,2)} mm</text>`;
 }else if(v.shape==='rhs'){
  const scale=Math.min(220/v.w,96/v.h), rw=v.w*scale, rh=v.h*scale, tw=Math.max(3,Math.min(rw/2-4,rh/2-4,v.t*scale));
  const x=260-rw/2, y=82-rh/2;
  body=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" rx="3" ${c}/>
   <rect x="${(x+tw).toFixed(1)}" y="${(y+tw).toFixed(1)}" width="${(rw-2*tw).toFixed(1)}" height="${(rh-2*tw).toFixed(1)}" rx="1" fill="#131617" stroke="#ff935f" stroke-width="1.4"/>
   <text x="260" y="158" text-anchor="middle" ${dim}>${num(v.w,1)} × ${num(v.h,1)} × ${num(v.t,2)} mm（忽略圆角）</text>`;
 }else if(v.shape==='hex'){
  const R=54, pts=Array.from({length:6},(_,i)=>{const ang=Math.PI/3*i;return `${(260+R*Math.cos(ang)).toFixed(1)},${(82+R*Math.sin(ang)).toFixed(1)}`}).join(' ');
  body=`<polygon points="${pts}" ${c}/><line x1="260" y1="${82-R*Math.sqrt(3)/2}" x2="260" y2="${82+R*Math.sqrt(3)/2}" stroke="#d1d6d9" stroke-width="1.2" stroke-dasharray="3 2"/>
   <text x="260" y="158" text-anchor="middle" ${dim}>对边 S ${num(v.w,2)} mm  ·  L ${num(v.l,1)} mm</text>`;
 }else{
  const ir=clamp(v.i/v.d*54,10,48);
  body=`<circle cx="260" cy="82" r="54" fill="#ff713322" stroke="#ff935f" stroke-width="2"/>
   <circle cx="260" cy="82" r="${ir.toFixed(1)}" fill="#131617" stroke="#ff935f" stroke-width="1.8"/>
   <text x="260" y="160" text-anchor="middle" ${dim}>OD ${num(v.d,0)} · ID ${num(v.i,0)} mm · 卷宽 ${num(v.l,0)} mm · k=${num(v.k,2)}</text>`;
 }
 return svgWrap(`${choices[v.shape]}截面示意`,body);
}
function vizCost(v){
 const cross=(v.c-v.a)/(v.b-v.d);
 const maxN=Math.max(v.n*1.45, cross>0&&Number.isFinite(cross)?cross*1.6:0, 10);
 const maxY=Math.max(v.a+v.b*maxN, v.c+v.d*maxN, 1);
 const x0=58, x1=490, y0=140, y1=20;
 const sx=n=>x0+(n/maxN)*(x1-x0), sy=y=>y0-(y/maxY)*(y0-y1);
 const curX=sx(v.n), curYa=sy(v.a+v.b*v.n), curYb=sy(v.c+v.d*v.n);
 const crossMark=(v.b!==v.d&&cross>0&&cross<=maxN)?
  `<line x1="${sx(cross).toFixed(1)}" y1="${sy(v.a+v.b*cross).toFixed(1)}" x2="${sx(cross).toFixed(1)}" y2="${y0}" stroke="#9aa4aa" stroke-dasharray="3 3"/>
   <circle cx="${sx(cross).toFixed(1)}" cy="${sy(v.a+v.b*cross).toFixed(1)}" r="4" fill="#eff1f2" stroke="#101213" stroke-width="1.5"/>
   <text x="${sx(cross).toFixed(1)}" y="${Math.max(14,sy(v.a+v.b*cross)-8).toFixed(1)}" text-anchor="middle" fill="#eff1f2" font-size="10" font-family="SFMono-Regular,Consolas,monospace">N*=${num(cross,0)}</text>`:'';
 return svgWrap('A 与 B 批量总成本曲线',
  `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#414648"/><line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#414648"/>
   <line x1="${x0}" y1="${sy(v.a).toFixed(1)}" x2="${x1}" y2="${sy(v.a+v.b*maxN).toFixed(1)}" stroke="#d1d6d9" stroke-width="2"/>
   <line x1="${x0}" y1="${sy(v.c).toFixed(1)}" x2="${x1}" y2="${sy(v.c+v.d*maxN).toFixed(1)}" stroke="#ff7133" stroke-width="2"/>
   <line x1="${curX.toFixed(1)}" y1="${y1}" x2="${curX.toFixed(1)}" y2="${y0}" stroke="#ff935f" stroke-width="1" stroke-dasharray="2 2"/>
   <circle cx="${curX.toFixed(1)}" cy="${curYa.toFixed(1)}" r="4" fill="#d1d6d9"/><circle cx="${curX.toFixed(1)}" cy="${curYb.toFixed(1)}" r="4" fill="#ff7133"/>
   ${crossMark}
   <text x="${curX.toFixed(1)}" y="${y0+16}" text-anchor="middle" fill="#ff935f" font-size="10" font-family="SFMono-Regular,Consolas,monospace">当前 ${num(v.n,0)}</text>
   <text x="${x0}" y="${y0+28}" fill="#9aa4aa" font-size="10">0</text>
   <text x="${x1}" y="${y0+28}" text-anchor="end" fill="#9aa4aa" font-size="10">${num(maxN,0)} 件</text>
   <rect x="${x1-120}" y="8" width="12" height="3" fill="#d1d6d9"/><text x="${x1-104}" y="13" fill="#d1d6d9" font-size="10">方案 A</text>
   <rect x="${x1-58}" y="8" width="12" height="3" fill="#ff7133"/><text x="${x1-42}" y="13" fill="#ff935f" font-size="10">方案 B</text>`);
}
function vizBend(v){
 const rad=v.angle*Math.PI/180;
 const rIn=46, thk=18, rOut=rIn+thk, rK=rIn+v.k*thk;
 const ox=220, oy=108;
 const p=(r,a)=>[ox+r*Math.cos(a), oy-r*Math.sin(a)];
 const start=-Math.PI/2, end=start+rad;
 const [ix1,iy1]=p(rIn,start),[ix2,iy2]=p(rIn,end),[ox1,oy1]=p(rOut,start),[ox2,oy2]=p(rOut,end),[kx1,ky1]=p(rK,start),[kx2,ky2]=p(rK,end);
 const lg=rad>Math.PI?1:0;
 const dx=Math.cos(end+Math.PI/2)*90, dy=-Math.sin(end+Math.PI/2)*90;
 return svgWrap('单弯展开中性层示意',
  `<path d="M110,${iy1.toFixed(1)} L${ix1.toFixed(1)},${iy1.toFixed(1)} A${rIn},${rIn} 0 ${lg} 0 ${ix2.toFixed(1)},${iy2.toFixed(1)} L${(ix2+dx).toFixed(1)},${(iy2+dy).toFixed(1)} L${(ox2+dx).toFixed(1)},${(oy2+dy).toFixed(1)} L${ox2.toFixed(1)},${oy2.toFixed(1)} A${rOut},${rOut} 0 ${lg} 1 ${ox1.toFixed(1)},${oy1.toFixed(1)} L110,${oy1.toFixed(1)} Z" fill="#ff713324" stroke="#d1d6d9" stroke-width="1.6"/>
   <path d="M110,${ky1.toFixed(1)} L${kx1.toFixed(1)},${ky1.toFixed(1)} A${rK.toFixed(1)},${rK.toFixed(1)} 0 ${lg} 0 ${kx2.toFixed(1)},${ky2.toFixed(1)} L${(kx2+dx).toFixed(1)},${(ky2+dy).toFixed(1)}" fill="none" stroke="#ff7133" stroke-width="2" stroke-dasharray="5 3"/>
   <text x="118" y="${(oy1+18).toFixed(1)}" fill="#b6bdc2" font-size="11" font-family="SFMono-Regular,Consolas,monospace">直段 A ${num(v.a,1)}</text>
   <text x="348" y="64" fill="#b6bdc2" font-size="11" font-family="SFMono-Regular,Consolas,monospace">直段 B ${num(v.b,1)}</text>
   <text x="348" y="84" fill="#ff935f" font-size="11" font-family="SFMono-Regular,Consolas,monospace">Rᵢ=${num(v.r,1)}  t=${num(v.t,1)}  K=${num(v.k,2)}</text>
   <text x="348" y="104" fill="#9aa4aa" font-size="11" font-family="SFMono-Regular,Consolas,monospace">θ=${num(v.angle,1)}°  虚线=中性层</text>`);
}
function vizFit(v){
 const lo=Math.min(v.lo,v.slo,0), hi=Math.max(v.hi,v.shi,0), span=Math.max(hi-lo,10), pad=span*0.18;
 const minX=lo-pad, maxX=hi+pad, x0=76, x1=490;
 const sx=val=>x0+(val-minX)/(maxX-minX)*(x1-x0);
 const zero=sx(0), hx=sx(v.lo), hw=Math.max(3,sx(v.hi)-hx), shx=sx(v.slo), shw=Math.max(3,sx(v.shi)-shx);
 return svgWrap('孔轴公差带对照图',
  `<line x1="${x0}" y1="128" x2="${x1}" y2="128" stroke="#414648"/>
   <line x1="${zero.toFixed(1)}" y1="22" x2="${zero.toFixed(1)}" y2="136" stroke="#eff1f2" stroke-width="1.2" stroke-dasharray="4 3"/>
   <text x="${zero.toFixed(1)}" y="152" text-anchor="middle" fill="#eff1f2" font-size="10" font-family="SFMono-Regular,Consolas,monospace">0 μm（基本尺寸 ${num(v.b,2)}）</text>
   <text x="14" y="54" fill="#d1d6d9" font-size="12">孔带</text>
   <rect x="${hx.toFixed(1)}" y="36" width="${hw.toFixed(1)}" height="28" fill="#c7d1d640" stroke="#d1d6d9" stroke-width="1.8"/>
   <text x="${(hx+hw/2).toFixed(1)}" y="30" text-anchor="middle" fill="#d1d6d9" font-size="10" font-family="SFMono-Regular,Consolas,monospace">[${num(v.lo,0)}, ${num(v.hi,0)}]</text>
   <text x="14" y="102" fill="#ff935f" font-size="12">轴带</text>
   <rect x="${shx.toFixed(1)}" y="84" width="${shw.toFixed(1)}" height="28" fill="#ff713335" stroke="#ff7133" stroke-width="1.8"/>
   <text x="${(shx+shw/2).toFixed(1)}" y="122" text-anchor="middle" fill="#ff935f" font-size="10" font-family="SFMono-Regular,Consolas,monospace">[${num(v.slo,0)}, ${num(v.shi,0)}]</text>`);
}
function vizCap(v){
 const lo=Math.min(v.l,v.m-3.6*v.s), hi=Math.max(v.u,v.m+3.6*v.s), span=Math.max(hi-lo,1e-9), pad=span*0.08;
 const a=lo-pad, b=hi+pad, x0=30, x1=490, y0=138, h=106;
 const sx=x=>x0+(x-a)/(b-a)*(x1-x0);
 const pts=[];
 for(let i=0;i<=80;i++){
  const xv=a+(b-a)*i/80, z=(xv-v.m)/v.s, yv=Math.exp(-0.5*z*z);
  pts.push(`${sx(xv).toFixed(1)},${(y0-yv*h).toFixed(1)}`);
 }
 const fillPts=`${sx(a).toFixed(1)},${y0} ${pts.join(' ')} ${sx(b).toFixed(1)},${y0}`;
 return svgWrap('正态分布与规格限',
  `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#414648"/>
   <polygon points="${fillPts}" fill="#ff713322" stroke="none"/>
   <polyline points="${pts.join(' ')}" fill="none" stroke="#d1d6d9" stroke-width="2"/>
   <line x1="${sx(v.l).toFixed(1)}" y1="20" x2="${sx(v.l).toFixed(1)}" y2="${y0}" stroke="#ff7133" stroke-width="2"/>
   <line x1="${sx(v.u).toFixed(1)}" y1="20" x2="${sx(v.u).toFixed(1)}" y2="${y0}" stroke="#ff7133" stroke-width="2"/>
   <line x1="${sx(v.m).toFixed(1)}" y1="24" x2="${sx(v.m).toFixed(1)}" y2="${y0}" stroke="#eff1f2" stroke-width="1.2" stroke-dasharray="3 3"/>
   <text x="${sx(v.l).toFixed(1)}" y="155" text-anchor="middle" fill="#ff935f" font-size="10" font-family="SFMono-Regular,Consolas,monospace">LSL ${num(v.l,3)}</text>
   <text x="${sx(v.u).toFixed(1)}" y="155" text-anchor="middle" fill="#ff935f" font-size="10" font-family="SFMono-Regular,Consolas,monospace">USL ${num(v.u,3)}</text>
   <text x="${sx(v.m).toFixed(1)}" y="18" text-anchor="middle" fill="#eff1f2" font-size="10" font-family="SFMono-Regular,Consolas,monospace">μ=${num(v.m,3)}</text>`);
}
function vizCE(v,ce){
 const x0=52, x1=490, y0=140, y1=20, maxC=0.6, maxCE=0.85;
 const sx=c=>x0+clamp(c/maxC,0,1)*(x1-x0), sy=e=>y0-clamp(e/maxCE,0,1)*(y0-y1);
 return svgWrap('碳量与 CE(IIW) 分区示意',
  `<rect x="${x0}" y="${sy(0.40).toFixed(1)}" width="${x1-x0}" height="${(y0-sy(0.40)).toFixed(1)}" fill="#3e5c4a38"/>
   <rect x="${x0}" y="${sy(0.55).toFixed(1)}" width="${x1-x0}" height="${(sy(0.40)-sy(0.55)).toFixed(1)}" fill="#b8733330"/>
   <rect x="${x0}" y="${y1}" width="${x1-x0}" height="${(sy(0.55)-y1).toFixed(1)}" fill="#ff713328"/>
   <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#414648"/><line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#414648"/>
   <line x1="${x0}" y1="${sy(0.40).toFixed(1)}" x2="${x1}" y2="${sy(0.40).toFixed(1)}" stroke="#9aa4aa" stroke-dasharray="3 3"/>
   <line x1="${x0}" y1="${sy(0.55).toFixed(1)}" x2="${x1}" y2="${sy(0.55).toFixed(1)}" stroke="#ff935f" stroke-dasharray="3 3"/>
   <text x="${x1-6}" y="${(sy(0.40)+14).toFixed(1)}" text-anchor="end" fill="#b6bdc2" font-size="10">低敏感示意区（仍核厚度/氢/拘束）</text>
   <text x="${x1-6}" y="${(sy(0.55)+14).toFixed(1)}" text-anchor="end" fill="#ff935f" font-size="10">典型需评估预热/层温区</text>
   <text x="${x1-6}" y="${y1+14}" text-anchor="end" fill="#ffb18c" font-size="10">高淬硬敏感区</text>
   <circle cx="${sx(v.c).toFixed(1)}" cy="${sy(ce).toFixed(1)}" r="6" fill="#ff7133" stroke="#eff1f2" stroke-width="2"/>
   <text x="${sx(v.c).toFixed(1)}" y="${Math.max(32,sy(ce)-11).toFixed(1)}" text-anchor="middle" fill="#eff1f2" font-size="10" font-family="SFMono-Regular,Consolas,monospace">C=${num(v.c,2)}% CE=${num(ce,2)}</text>
   <text x="${x0}" y="${y0+18}" fill="#9aa4aa" font-size="10">0%</text><text x="${x1}" y="${y0+18}" text-anchor="end" fill="#9aa4aa" font-size="10">C 0.60%</text>
   <text x="10" y="28" fill="#9aa4aa" font-size="10">0.85</text><text x="10" y="142" fill="#9aa4aa" font-size="10">0</text>`);
}
function vizPREN(v,pren){
 const kn=Number(v.kn);
 const rows=[...prenBench.map(b=>({label:b.label,val:b.cr+3.3*(b.mo+0.5*b.w)+kn*b.n,cur:false})),{label:'当前输入',val:pren,cur:true}];
 const maxV=Math.max(48,...rows.map(r=>r.val));
 const h=28*rows.length+26;
 const bars=rows.map((r,i)=>{
  const y=14+i*28, bw=clamp(r.val/maxV*330,2,330);
  return `<text x="78" y="${y+15}" text-anchor="end" fill="${r.cur?'#ff935f':'#b6bdc2'}" font-size="11" font-family="SFMono-Regular,Consolas,monospace">${r.label}</text>
   <rect x="88" y="${y+3}" width="${bw.toFixed(1)}" height="16" rx="1" fill="${r.cur?'#ff7133':'#556066'}"/>
   <text x="${(94+bw).toFixed(1)}" y="${y+15}" fill="${r.cur?'#eff1f2':'#b6bdc2'}" font-size="11" font-family="SFMono-Regular,Consolas,monospace">${r.val.toFixed(1)}</text>`;
 }).join('');
 return svgWrap('常见不锈钢 PREN 典型值对比',bars,520,h);
}
function vizHeat(v,q){
 const vMin=Math.max(60,v.v*0.4), vMax=Math.max(600,v.v*1.9);
 const x0=54, x1=490, y0=138, y1=20;
 const qOf=spd=>Number(v.k)*v.u*v.i*60/(1000*spd);
 const maxQ=Math.max(qOf(vMin),q*1.2,0.5);
 const sx=spd=>x0+(spd-vMin)/(vMax-vMin)*(x1-x0), sy=val=>y0-clamp(val/maxQ,0,1)*(y0-y1);
 const pts=Array.from({length:48},(_,i)=>{const spd=vMin+(vMax-vMin)*i/47;return `${sx(spd).toFixed(1)},${sy(qOf(spd)).toFixed(1)}`}).join(' ');
 return svgWrap('热输入随焊接速度变化曲线',
  `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#414648"/><line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#414648"/>
   <polyline points="${pts}" fill="none" stroke="#d1d6d9" stroke-width="2"/>
   <line x1="${sx(v.v).toFixed(1)}" y1="${sy(q).toFixed(1)}" x2="${sx(v.v).toFixed(1)}" y2="${y0}" stroke="#ff935f" stroke-dasharray="3 3"/>
   <circle cx="${sx(v.v).toFixed(1)}" cy="${sy(q).toFixed(1)}" r="5" fill="#ff7133" stroke="#eff1f2" stroke-width="1.5"/>
   <text x="${sx(v.v).toFixed(1)}" y="${Math.max(16,sy(q)-10).toFixed(1)}" text-anchor="middle" fill="#ff935f" font-size="10" font-family="SFMono-Regular,Consolas,monospace">${num(q,2)} kJ/mm @ ${num(v.v,0)}</text>
   <text x="${x0}" y="${y0+18}" fill="#9aa4aa" font-size="10">${num(vMin,0)}</text>
   <text x="${x1}" y="${y0+18}" text-anchor="end" fill="#9aa4aa" font-size="10">${num(vMax,0)} mm/min</text>
   <text x="10" y="28" fill="#9aa4aa" font-size="10">${num(maxQ,1)}</text><text x="10" y="${y0}" fill="#9aa4aa" font-size="10">0</text>`);
}
function vizMilling(v){
 const R=50, cx=260, cy=80, frac=clamp(v.ae/v.d,0.03,1), engH=frac*2*R;
 return svgWrap('铣刀径向切宽比例示意',
  `<rect x="130" y="${(cy+R-engH).toFixed(1)}" width="260" height="${(engH+26).toFixed(1)}" fill="#303537" stroke="#5a6164" stroke-width="1"/>
   <circle cx="${cx}" cy="${cy}" r="${R}" fill="#ff713324" stroke="#ff935f" stroke-width="2"/>
   <circle cx="${cx}" cy="${cy}" r="3" fill="#eff1f2"/>
   <line x1="${cx+66}" y1="${(cy+R-engH).toFixed(1)}" x2="${cx+66}" y2="${(cy+R).toFixed(1)}" stroke="#ff935f" stroke-width="2"/>
   <text x="${cx+76}" y="${(cy+R-engH/2+4).toFixed(1)}" fill="#ff935f" font-size="11" font-family="SFMono-Regular,Consolas,monospace">ae=${num(v.ae,1)} (${num(frac*100,0)}%D)</text>
   <text x="${cx}" y="158" text-anchor="middle" fill="#b6bdc2" font-size="11" font-family="SFMono-Regular,Consolas,monospace">D=${num(v.d,1)} mm · z=${v.z} · ap=${num(v.ap,1)} mm</text>`);
}
function vizThermal(v,dl){
 const pct=clamp(Math.abs(dl)/(Math.max(Math.abs(dl),100))*180,10,180);
 const expanding=dl>=0;
 return svgWrap('温差尺寸变化示意',
  `<rect x="120" y="54" width="220" height="34" fill="#303537" stroke="#b6bdc2" stroke-width="1.5"/>
   ${expanding?`<rect x="340" y="54" width="${pct.toFixed(1)}" height="34" fill="#ff713344" stroke="#ff7133" stroke-width="1.8" stroke-dasharray="4 2"/>`
   :`<rect x="${(340-pct).toFixed(1)}" y="54" width="${pct.toFixed(1)}" height="34" fill="#5da9d633" stroke="#7ec8f2" stroke-width="1.8" stroke-dasharray="4 2"/>`}
   <text x="230" y="75" text-anchor="middle" fill="#eff1f2" font-size="11" font-family="SFMono-Regular,Consolas,monospace">L₀ = ${num(v.l,2)} mm</text>
   <text x="260" y="118" text-anchor="middle" fill="${expanding?'#ff935f':'#7ec8f2'}" font-size="12" font-family="SFMono-Regular,Consolas,monospace">ΔT = ${v.dt>=0?'+':''}${num(v.dt,1)} K  →  ΔL = ${dl>=0?'+':''}${num(dl,2)} μm（非按比例放大）</text>
   <text x="260" y="140" text-anchor="middle" fill="#9aa4aa" font-size="10" font-family="SFMono-Regular,Consolas,monospace">L₁ ≈ ${num(v.l+dl/1000,6)} mm</text>`);
}

const mathTools={
 mass:{name:'理论重量',intro:'选择截面，输入净尺寸及密度。先按实心均质材料估重，再核多孔、覆层、圆角和加工余量。',
  calc:'m [kg] = 截面积 [mm²] × 长度 [mm] × 密度 [g/cm³] × 10⁻⁶ × 数量',
  note:'示例密度 7.85 g/cm³ 取普通结构钢近似值。方矩管忽略内外圆角，卷材按圆环体积及卷紧程度估计。结算按约定称重或专用型材表。',
  refs:'STDN TEAL TI1',form:shape=>[sel('shape','产品形状',choices),...defaults[choices[shape]?shape:'plate'],def('l',shape==='coil'?'卷宽':'长度',shape==='coil'?1250:6000,'mm'),def('rho','材料密度',7.85,'g/cm³',.01,30),def('qty','数量',1,'件',1,1e8)],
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
  },viz:v=>vizMass(v)},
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
  },viz:v=>vizCost(v)},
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
  run(v){const len=(v.r+v.k*v.t)*v.angle*Math.PI/180;return ['理论展开长度',len+v.a+v.b,'mm',`中性层弧长 BA = ${num(len)} mm　·　中性层半径 ${num(v.r+v.k*v.t)} mm`]},viz:v=>vizBend(v)},
 fit:{name:'孔轴极限配合',intro:'输入同一基本尺寸的孔轴偏差，正值为大于基本尺寸。请特别留意 μm 与 mm 的换算。',
  calc:'最小间隙 = 孔下偏差 − 轴上偏差。最大间隙 = 孔上偏差 − 轴下偏差。负值表示过盈',
  note:'仅比较给定极限，零间隙边界单独陈述。未计几何误差、测量不确定度、温升、表面压平及表层厚度。',
  refs:'G1800X1 G1800X2 I14253',form:()=>[def('b','基本尺寸',30,'mm',.001),def('lo','孔下偏差',0,'μm',-1e6,1e6),def('hi','孔上偏差',21,'μm',-1e6,1e6),def('slo','轴下偏差',-20,'μm',-1e6,1e6),def('shi','轴上偏差',-7,'μm',-1e6,1e6)],
  run(v){check(v.hi>=v.lo&&v.shi>=v.slo,'每组上偏差应不小于下偏差。');check(Math.min(v.lo,v.slo)/1000+v.b>0,'孔和轴的极限尺寸需为正。');
  const mi=v.lo-v.shi,ma=v.hi-v.slo;
  return [mi===ma&&ma===0?'始终零间隙':mi>=0?'间隙配合':ma<=0?'过盈配合':'过渡配合',num(mi)+' 至 '+num(ma),'μm 间隙',`孔 ${num(v.b+v.lo/1000,6)}–${num(v.b+v.hi/1000,6)} mm　·　轴 ${num(v.b+v.slo/1000,6)}–${num(v.b+v.shi/1000,6)} mm`]},viz:v=>vizFit(v)},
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
    return ['Cpk · 考虑偏心',Math.min(a,b),'',`Cp = ${num(p)}　·　上侧 Cpu = ${num(a)}　·　下侧 Cpl = ${num(b)}`]},viz:v=>vizCap(v)},
 turning:{name:'车削参数换算',intro:'将已由工艺确认的线速度、直径和每转进给换算为理论转速与进给速度。',
  calc:'n [r/min] = 1000 × v [m/min] / (π D [mm])。vƒ [mm/min] = f [mm/r] × n',
  note:'单行程恒直径纯切削时间，不含切入、换刀和装夹。演算值不构成设备设定，机床、工件夹持及刀具安全限制须另行核准。',
  refs:'CUT P138 GUARD',form:()=>[def('v','线速度',100,'m/min',.001),def('d','加工直径',50,'mm',.001),def('f','每转进给',.2,'mm/r',.00001),def('l','行程',120,'mm',.001)],
  run(v){const n=v.v*1000/(Math.PI*v.d);return ['理论主轴转速',n,'r/min',`进给速度 ${num(v.f*n)} mm/min　·　纯切削时间 ${num(v.l/(v.f*n))} min`]}},
 ce:{name:'碳当量 CE / Pcm',intro:'依据炉批化学成分估算钢材焊接淬硬倾向。用于冷裂纹风险初筛，不能替代焊接工艺评定与预热核算。',
  calc:'CE(IIW) = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15　·　Pcm = C + Si/30 + (Mn + Cu + Cr)/20 + Ni/60 + Mo/15 + V/10 + 5B',
  note:'元素均按质量分数 % 输入。示例按钮仅为教学示意值，不能作为牌号保证成分。是否预热及层间温度还须综合板厚、扩散氢含量、接头拘束度和有效热输入，按适用焊接规范核定。',
  refs:'AWS11 I15614 I3834 WELD',
  form:()=>[def('c','C 碳',0.18,'%',0,5),def('mn','Mn 锰',1.35,'%',0,20),def('si','Si 硅',0.30,'%',0,10),def('cr','Cr 铬',0.05,'%',0,30),def('mo','Mo 钼',0.02,'%',0,15),def('v','V 钒',0.01,'%',0,10),def('ni','Ni 镍',0.05,'%',0,40),def('cu','Cu 铜',0.05,'%',0,10),def('b','B 硼',0,'%',0,1)],
  run(v){
   const sum=v.c+v.mn+v.si+v.cr+v.mo+v.v+v.ni+v.cu+v.b;
   check(sum<100,'所列合金元素总和须小于 100%。');
   const ce=v.c+v.mn/6+(v.cr+v.mo+v.v)/5+(v.ni+v.cu)/15;
   const pcm=v.c+v.si/30+(v.mn+v.cu+v.cr)/20+v.ni/60+v.mo/15+v.v/10+5*v.b;
   return ['碳当量 CE(IIW)',ce,'%',`Pcm = ${num(pcm,4)}%　·　所列元素合计 ${num(sum,3)}%`];
  },viz:(v,out)=>vizCE(v,out[1])},
 pren:{name:'不锈钢 PREN',intro:'用 Cr、Mo、W、N 质量分数比较奥氏体与双相不锈钢的耐点蚀倾向。只作同类筛选，不直接等于使用温度或寿命。',
  calc:'PREN = %Cr + 3.3 × (%Mo + 0.5 × %W) + kₙ × %N（kₙ 常取 16，部分双相/高氮文献取 30）',
  note:'预设取自本库 N006–N011 典型成分；未在表中列出的 N/W 按 0 演示，实际采购须核炉批材证。缝隙腐蚀、氯离子浓度、温度、相平衡及焊后氧化皮会显著影响现场表现。',
  refs:'SS3 COR A240 G20878',
  form:()=>[def('cr','Cr 铬',17.2,'%',0,40),def('mo','Mo 钼',2.1,'%',0,15),def('n','N 氮',0.04,'%',0,2),def('w','W 钨',0,'%',0,10),sel('kn','氮系数 kₙ',{'16':'16 × N（常用基准）','30':'30 × N（部分高氮/双相文献）'})],
  run(v){
   const kn=Number(v.kn), mTerm=3.3*(v.mo+0.5*v.w), nTerm=kn*v.n, val=v.cr+mTerm+nTerm;
   return ['耐点蚀当量 PREN',val,'',`Cr 贡献 ${num(v.cr,2)}　·　3.3(Mo+0.5W) 贡献 ${num(mTerm,2)}　·　${kn}N 贡献 ${num(nTerm,2)}`];
  },viz:(v,out)=>vizPREN(v,out[1])},
 heatinput:{name:'焊接热输入',intro:'根据电弧电压、焊接电流、焊接速度与工艺热效率系数计算单位长度有效热输入。',
  calc:'E [kJ/mm] = U [V] × I [A] × 60 / (1000 × v [mm/min])　·　Q [kJ/mm] = k × E',
  note:'k 值取常见标准近似（SAW 1.0；GMAW/SMAW/FCAW 0.8；GTAW/PAW 0.6），具体项目以所采用规范或 WPS 计算口径为准。热输入过高或过低均可能影响韧性与冷裂风险。',
  refs:'I15614 I3834 WELD GMA',
  form:()=>[sel('k','工艺热效率 k',{'0.8':'0.8 · GMAW / SMAW / FCAW','1.0':'1.0 · SAW 埋弧焊','0.6':'0.6 · GTAW (TIG) / PAW'}),def('u','电弧电压 U',26,'V',1,120),def('i','焊接电流 I',220,'A',1,3000),def('v','焊接速度 v',300,'mm/min',1,10000)],
  run(v){
   const e=v.u*v.i*60/(1000*v.v), q=Number(v.k)*e, p=v.u*v.i/1000;
   return ['有效热输入 Q',q,'kJ/mm',`电弧能量 E = ${num(e,3)} kJ/mm　·　瞬时电弧功率 ${num(p,2)} kW`];
  },viz:(v,out)=>vizHeat(v,out[1])},
 milling:{name:'铣削参数与 MRR',intro:'换算理论主轴转速、工作台进给与材料去除率，用于粗评节拍与机床能力余量。',
  calc:'n [r/min] = 1000 v꜀ / (π D)　·　vƒ [mm/min] = fᴢ × z × n　·　MRR [cm³/min] = aₚ × aₑ × vƒ / 1000',
  note:'未计切屑平均厚度修正、刀杆挠度、功率扭矩限制与刀具磨损。演算结果须由受控程序、刀具样本及首件试切确认。',
  refs:'CUT MACH P140 P141',
  form:()=>[def('vc','切削线速度 v꜀',150,'m/min',.1),def('d','刀具直径 D',20,'mm',.1),def('z','有效齿数 z',4,'齿',1,100),def('fz','每齿进给 fᴢ',0.08,'mm/z',.0001),def('ap','轴向切深 aₚ',4,'mm',.001),def('ae','径向切宽 aₑ',10,'mm',.001)],
  run(v){
   check(Number.isInteger(v.z)&&v.z>=1,'有效齿数须为正整数。');
   check(v.ae<=v.d,'径向切宽不能大于刀具直径。');
   const n=v.vc*1000/(Math.PI*v.d), vf=v.fz*v.z*n, mrr=v.ap*v.ae*vf/1000;
   return ['理论材料去除率 MRR',mrr,'cm³/min',`主轴转速 ${num(n,1)} r/min　·　工作台进给 ${num(vf,1)} mm/min　·　径向包角比例 ${num(v.ae/v.d*100,1)}%`];
  },viz:v=>vizMilling(v)},
 thermal:{name:'热膨胀与温差配合',intro:'估算均质金属在温差 ΔT 下的线性伸长或收缩，辅助检查过盈热装窗口及长跨件补偿余量。',
  calc:'ΔL [μm] = α [×10⁻⁶/K] × L₀ [mm] × ΔT [K] / 1000（即 α × 10⁻⁶ × L₀ × ΔT [mm]）',
  note:'假设所选温区内线膨胀系数 α 为常数（按钮为常见室温至中温教学近似）。轴承热装及热处理件必须同时核查最高允许加热温度、相变与回火软化边界。',
  refs:'G1800X1 G1800X2 P195 BRG',
  form:()=>[def('l','基准尺寸 L₀',100,'mm',.001),def('a','线膨胀系数 α',12,'×10⁻⁶/K',0.1,60),def('dt','温差 ΔT',100,'K',-250,1200)],
  run(v){
   const dl=v.a*v.l*v.dt/1000;
   return ['理论线性变化 ΔL',dl,'μm',`变化量 ${num(dl/1000,6)} mm　·　目标尺寸 L₁ ≈ ${num(v.l+dl/1000,6)} mm`];
  },viz:(v,out)=>vizThermal(v,out[1])}
};

function toolHTML(config,shape){
 return config.form(shape).map(x=>`<label>${esc(x.label)} ${x.unit?`<small>／ ${esc(x.unit)}</small>`:''}
  ${x.values?`<select name="${x.name}">${Object.entries(x.values).map(([k,n])=>`<option value="${k}" ${shape===k?'selected':''}>${n}</option>`).join('')}</select>`:
    `<input type="number" step="any" min="${x.min}" max="${x.max}" name="${x.name}" value="${x.value}" required>`}</label>`).join('')
}
function presetBar(key){
 if(key==='mass')return `<div class="rhoButtons"><span>常用密度（示例）</span>${[['钢示例',7.85],['6061',2.70],['5083',2.66],['7075',2.81],['Ti-6Al-4V',4.43]].map(([name,v])=>`<button type="button" data-rho="${v}">${name} · ${v}</button>`).join('')}</div>`;
 if(key==='ce')return `<div class="rhoButtons presetBar"><span>教学示例（非保证成分）</span>${Object.entries(cePresets).map(([id,p])=>`<button type="button" data-ce-preset="${id}">${esc(p.label)}</button>`).join('')}</div>`;
 if(key==='pren')return `<div class="rhoButtons presetBar"><span>典型成分预设（N006–N011）</span>${prenBench.map(b=>`<button type="button" data-pren-preset="${b.key}">${esc(b.label)} · ${b.nid}</button>`).join('')}</div>`;
 if(key==='thermal')return `<div class="rhoButtons presetBar"><span>常见 α 示例（×10⁻⁶/K）</span>${thermalPresets.map(([name,v])=>`<button type="button" data-alpha="${v}">${esc(name)} · ${v}</button>`).join('')}</div>`;
 return '';
}
window.calcPage=params=>{
 const key=Object.hasOwn(mathTools,params.get('tool'))?params.get('tool'):'mass',t=mathTools[key];
 const shape=choices[params.get('shape')]?params.get('shape'):'plate';
 let html=`<div class="wrap page">${pagehead('tools','工程计算','输入值均为可改的演算示例。实时计算与图解只在本机完成，不上传尺寸或成本。')}
 <div class="toolArea"><nav class="toolTabs" aria-label="选择计算方式">${Object.entries(mathTools).map(([id,v])=>`<a href="#tools?tool=${id}" ${key===id?'aria-current="page"':''}>${v.name}</a>`).join('')}</nav>
 <section class="toolForm" data-tool="${key}"><h2>${t.name}</h2><p class="muted">${esc(t.intro)}</p>
 <form id="calc"><div class="inputs">${toolHTML(t,shape)}</div></form>
 ${presetBar(key)}
 <div class="answer" role="status" aria-live="polite"></div>
 <h3>计算依据</h3><div class="mathnote">${esc(t.calc)}</div><p>${esc(t.note)}</p>
 <div class="toolrefs rels">${list(t.refs).map(r=>compact(r)).join('')}</div><button type="button" data-reset="true">恢复演算示例</button></section></div></div>`;
 return html;
};
function applyCalcQuery(){
 const el=$('#calc');if(!el)return;
 const [,params]=loc(),key=$('.toolForm')?.dataset.tool;
 if(key==='mass'&&params.get('rho')){
  const rho=Number(params.get('rho'));
  if(Number.isFinite(rho)&&rho>=0.01&&rho<=30)el.elements.rho.value=String(rho);
 }
 if(key==='pren'&&params.get('preset')){
  const p=prenPresets[params.get('preset')];
  if(p)for(const [k,v] of Object.entries(p.vals))if(el.elements[k])el.elements[k].value=String(v);
 }
}
let calcInitHash='';
window.calcUpdate=(fromRoute=false)=>{
 if(fromRoute&&location.hash!==calcInitHash){applyCalcQuery();calcInitHash=location.hash}
 const el=$('#calc'),ans=$('.answer'),t=mathTools[$('.toolForm').dataset.tool];
 if(!el||!ans||!t)return;
 try{
  const input=Object.fromEntries([...el.elements].filter(a=>a.name).map(a=>[a.name,a.type==='number'?a.valueAsNumber:a.value]));
  for(const f of t.form(input.shape)){
    if(!f.values)check(Number.isFinite(input[f.name])&&input[f.name]>=f.min&&input[f.name]<=f.max,`请检查“${f.label}”，允许范围为 ${f.min} 至 ${f.max}。`)
  }
  const out=t.run(input);
  const [name,value,unit,msg,bars]=out;
  check(typeof value==='string'||Number.isFinite(value),'结果超出数值范围。');
  const show=typeof value!=='number'?value:(Math.abs(value)>0&&Math.abs(value)<1e-5?value.toExponential(4):num(value,6));
  const diagram=t.viz?t.viz(input,out):'';
  ans.innerHTML=`<p>${esc(name)}</p><div class="big">${esc(show)} <span>${esc(unit)}</span></div><p>${esc(msg)}</p>${bars?bars.map(([l,x])=>`<div class="costBar">${l}<span><i style="width:${x/(Math.max(...bars.map(v=>v[1]))||1)*100}%"></i></span>${num(x,2)}</div>`).join(''):''}${diagram}`;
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
 const btn=e.target.closest('button');if(!btn)return;
 const el=$('#calc');
 if(btn.dataset.rho&&el?.elements.rho){el.elements.rho.value=btn.dataset.rho;window.calcUpdate()}
 if(btn.dataset.alpha&&el?.elements.a){el.elements.a.value=btn.dataset.alpha;window.calcUpdate()}
 if(btn.dataset.cePreset&&el&&cePresets[btn.dataset.cePreset]){
  for(const [k,v] of Object.entries(cePresets[btn.dataset.cePreset].vals))if(el.elements[k])el.elements[k].value=String(v);
  window.calcUpdate();
 }
 if(btn.dataset.prenPreset&&el&&prenPresets[btn.dataset.prenPreset]){
  for(const [k,v] of Object.entries(prenPresets[btn.dataset.prenPreset].vals))if(el.elements[k])el.elements[k].value=String(v);
  window.calcUpdate();
 }
 if(btn.dataset.reset){calcInitHash='';render()}
});
