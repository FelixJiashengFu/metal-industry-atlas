# H18 | 制造技术 | 粉末冶金、增材工艺鉴定与内流道清粉 | Powder metallurgy, additive qualification and depowdering

从含油轴套到带弯曲内流道的歧管，先区分哪些孔必须保留、哪些孔必须消除，再为最难触及的部位设计验证方法。

## 四条粉末路线的分界

| 产品与路线 | 主要成形机制 | 首先要证明的能力 |
|---|---|---|
| 含油轴套、粉末齿轮，刚模压制烧结 | 粉末压实，烧结形成颗粒间结合 | 脱模方向可行，台阶密度分布及烧结尺寸稳定 |
| 微型铰链，金属注射成形 | 粉末与黏结剂组成喂料，注射后脱脂、烧结 | 厚薄过渡处无脱脂裂纹，支承和收缩可重复 |
| 异形小件，黏结剂喷射 | 逐层选择性黏结，生坯脱粉后烧结 | 生坯搬运强度、烧结支承、方向性收缩及最终密度 |
| 随形冷却镶件，激光粉末床熔融 | 按层熔化和凝固，局部反复受热 | 悬垂面、残余应力、未熔合、内孔可清理与可检验 |

烧结轴套依赖连通孔储存润滑油，过度致密化或精加工涂抹孔口都可能损害供油。承载齿轮则关心齿根和工作面的局部密度、孔形及疲劳。即使两个零件整体密度相同，孔集中在齿根与均匀分散在低应力区的后果也不同。[[PM]] [[POW]] [[R010]] [[R115]] [[P276]]

## 烧结收缩算例：为什么不能只放大一个百分比

对注射成形件或黏结剂喷射件，先声明线收缩率 s = (生坯尺寸 − 烧结尺寸) / 生坯尺寸。假设某批校准块沿 X、Z 两向分别收缩 15% 和 17%，烧结后两向都要得到 20.00 mm，暂不计精加工余量，则生坯目标分别为 20 / 0.85 ≈ 23.53 mm 和 20 / 0.83 ≈ 24.10 mm。若沿 X 直接把 20 mm 放大 15%，烧结后只有 19.55 mm。[[P275]] [[P283]] [[MIM]]

这些是假设的实测收缩率。量产前还要比较模腔、装炉位置、支承接触面和壁厚差异。用基准孔距、外轮廓与平面度分别评价整体缩放和局部翘曲。若孔距已经达标而悬臂下垂，应先验证支承及温度均匀性，继续放大整个模型会同时破坏合格尺寸。[[R116]] [[R121]] [[Q03]]

## 粉末床熔融工艺怎样鉴定

**粉末。** 给原始粉、回收粉、筛分后粉和混配批分别编号，记录供应批次、取样位置、暴露历史及混配比例。对粒度分布注明数量基准或体积基准，并一起记录形貌、卫星颗粒、松装密度、流动性和适用的氧氮等成分。单个流动时间不能预测设备实际铺层效果，筛分也无法消除已发生的化学变化。[[I52907]] [[P269]] [[Q51]]

**设备与过程。** 固定设备编号、光路状态、成形平台位置、粉层厚度、扫描策略、气流方向和软件版本。将铺粉异常、氧含量和熔池监测记录定位到具体层和零件坐标。相同的名义体积能量密度可由不同的功率、速度和扫描间距组合得到，局部熔池深度和邻道搭接仍会不同。[[P279]] [[LAS]] [[AMQ]]

**零件与见证件。** 在代表性位置和方向布置拉伸、金相及薄壁试块。对承载支架特别考虑向下表面、支撑去除痕迹、孔边和疲劳起源。工艺评定覆盖实际的去应力、切离、热等静压、热处理和精加工顺序。热等静压可改善部分内部闭孔，无法据此认定表面连通缺陷、夹杂和粗糙沟槽已经消失。[[P274]] [[P286]] [[R118]] [[AMF]]

## 公开案例：同样是急转弯，换一种粉床工艺就清不干净

一项困粉研究比较了激光与电子束粉末床制造的急弯通道。研究所用的两种非直视清理方法能清除激光样件急弯内的粉末，却未能清净电子束样件中的相似通道。研究者将差异与粉粒间结合更强联系起来。称重可显示移除了多少粉，X 射线 CT 还能定位残留粉末。结论的适用范围受样件、材料与清理条件限制。[[DEPOW]] [[P280]] [[Q37]]

## 歧管交付前怎样证明每个支路都通

1. 设计时标出每个盲端、急弯、最小通径、局部低点和支撑拆除路径。把最困难的结构复制到可剖切的见证件中。若清理和检验均无法触及，评估增设可封闭的检查口或拆分制造。[[R119]] [[P278]]
2. 在相同干燥、装夹和支撑状态下分阶段称重，记录天平分辨力与重复性。质量趋稳可能表示粉被卡住，应结合内窥、CT 或牺牲件剖切，验证该方法对目标尺寸残留物的检出能力。[[Q31]] [[CT]]
3. 对各支路分别在规定介质和温度下测流量与压降。总流量合格可能只是其他支路分流增多。颗粒清洁度、支路畅通及外泄漏分开验收，并记录取样空白和回收效率。[[Q50]] [[Q54]] [[Q40]]

粉末处理须先按材料和设备评估燃爆、吸入和缺氧风险，采用相容的专用系统及批准程序。更换粉末来源、设备、摆放方向、关键软件或后处理路线时，记录受影响的质量特性，并按评定范围决定补充验证项目。场所和过程具备资格后，仍须保存具体构建批次与成品检验的对应关系。[[DUST]] [[I52920]] [[I52900]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [PM · Introducing Powder Metallurgy](https://www.mpif.org/IntrotoPM.aspx)
- [POW · ASM Handbook 7 · Powder Metallurgy](https://dl.asminternational.org/handbooks/edited-volume/22/Powder-Metallurgy)
- [R010 · 自润滑烧结轴套](https://felixjiashengfu.github.io/metal-industry-atlas/#R010)
- [R115 · 粉末冶金小齿轮](https://felixjiashengfu.github.io/metal-industry-atlas/#R115)
- [P276 · 烧结后整形、浸油与熔渗](https://felixjiashengfu.github.io/metal-industry-atlas/#P276)
- [P275 · 金属注射成形](https://felixjiashengfu.github.io/metal-industry-atlas/#P275)
- [P283 · 金属黏结剂喷射](https://felixjiashengfu.github.io/metal-industry-atlas/#P283)
- [MIM · Metal injection molding tutorial](https://www.mpif.org/Events/PowderMet2024/Program2024/EducationalOpportunities/MetalInjectionMoldingTutorial.aspx)
- [R116 · 金属注射成形微型铰链](https://felixjiashengfu.github.io/metal-industry-atlas/#R116)
- [R121 · 黏结剂喷射异形零件](https://felixjiashengfu.github.io/metal-industry-atlas/#R121)
- [Q03 · 三坐标与三维光学扫描](https://felixjiashengfu.github.io/metal-industry-atlas/#Q03)
- [I52907 · 金属粉末原料表征](https://www.iso.org/standard/73565.html)
- [P269 · 粉末筛分、复用与配批](https://felixjiashengfu.github.io/metal-industry-atlas/#P269)
- [Q51 · 粉体粒度、形貌与流动](https://felixjiashengfu.github.io/metal-industry-atlas/#Q51)
- [P279 · 激光粉末床熔融](https://felixjiashengfu.github.io/metal-industry-atlas/#P279)
- [LAS · FLaMI powder bed fusion testbed](https://www.nist.gov/publications/design-and-calibration-fundamentals-laser-matter-interaction-flami-powder-bed-fusion)
- [AMQ · High-consequence additive manufacturing · Strategy](https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.600-10.pdf)
- [P274 · 热等静压](https://felixjiashengfu.github.io/metal-industry-atlas/#P274)
- [P286 · 增材后处理与零件鉴定](https://felixjiashengfu.github.io/metal-industry-atlas/#P286)
- [R118 · 增材轻量钛支架](https://felixjiashengfu.github.io/metal-industry-atlas/#R118)
- [AMF · Damage tolerant design of additively manufactured metallic components](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=930229)
- [DEPOW · Assessment of trapped powder removal and inspection strategies for powder bed fusion techniques](https://link.springer.com/article/10.1007/s00170-020-04930-w)
- [P280 · 电子束粉末床熔融](https://felixjiashengfu.github.io/metal-industry-atlas/#P280)
- [Q37 · 工业计算机层析](https://felixjiashengfu.github.io/metal-industry-atlas/#Q37)
- [R119 · 增材一体化歧管](https://felixjiashengfu.github.io/metal-industry-atlas/#R119)
- [P278 · 增材设计、切片与支撑](https://felixjiashengfu.github.io/metal-industry-atlas/#P278)
- [Q31 · 目视、焊缝量规与内窥](https://felixjiashengfu.github.io/metal-industry-atlas/#Q31)
- [CT · Evaluating CT for metrology](https://www.nist.gov/publications/evaluating-ct-metrology-influence-material-thickness-measurements)
- [Q50 · 密度、孔隙与流量压降](https://felixjiashengfu.github.io/metal-industry-atlas/#Q50)
- [Q54 · 颗粒清洁度与残留物](https://felixjiashengfu.github.io/metal-industry-atlas/#Q54)
- [Q40 · 泄漏与密封试验](https://felixjiashengfu.github.io/metal-industry-atlas/#Q40)
- [DUST · Combustible Dust](https://www.osha.gov/combustible-dust/)
- [I52920 · 工业增材制造过程与生产场所资格原则](https://www.iso.org/standard/76911.html)
- [I52900 · 增材制造基础和术语](https://www.iso.org/standard/74514.html)
