# H32 | 工程决策 | 减速器壳体怎么做 · 从八台样机到批量生产 | Choosing a housing process from prototype to production

一只减速器需要四个轴承孔准确对位，还要封住润滑油，比较路线时先看哪部分承担载荷、哪部分只负责封闭，再决定是否值得开模。

## 先把试制任务写成可验证的功能

假设开发一款轻型平行轴减速器，外廓约 220 × 160 × 90 毫米。两根轴各由前后两处轴承支承，壳体和可拆端盖内共四个轴承座孔。订单先要 8 台样机，随后试产 200 台，若验证通过，预计年用量 6,000 台。所有数字只为本例设定，不能用作工艺切换的通用门槛。[[R005]]

假设图纸要求按定位销和规定紧固状态合箱后，在前后两个指定截面上测得的轴中心距均为 78.00 ± 0.03 毫米。即使两个截面中心距都合格，前后孔仍可能整体错位。还须分别约束同一根轴两端的支承轴线、两轴平行关系及安装面的方向。测量方案要写明轴线拟合方式、支承点和装配状态。[[G1182]] [[Q03]] [[Q04]]

把目标分为三组。第一组验证轴承配合和总成运转，第二组验证密封、排油和清洁，第三组考察交期、成本及变更代价。前两组有未解决的失效风险时，暂不按单价排名。

## 四种路线的筛选矩阵

| 路线 | 壳体怎样设计 | 本例适用阶段 | 否决或改图条件 |
| --- | --- | --- | --- |
| 整料数控加工（CNC） | 厚板铣腔，保留轴承座和定位台，精镗关键孔 | 首批样机及设计频繁变更阶段 | 深腔刀具无法到达，松夹后孔距漂移，盲区切屑排不出 |
| 钣金组合 | 折弯壳围住机加工承载框，轴承装在刚性侧板上 | 外罩、检修盖及允许分件的变型 | 要求薄板本身直接保持四孔精度，接缝无法可靠密封 |
| 铸造加精加工 | 筋、凸台和油槽随毛坯成形，孔及密封面留余量 | 量产前工艺试制与批量生产 | 抽芯干涉、轴承座热节难补缩，精加工后暴露连通孔 |
| 金属增材加精加工 | 合并复杂回油道和局部加强筋，预留去支撑和镗孔空间 | 内通道确有功能收益的试验版 | 无法排粉、检验内壁或清理支撑，装夹基准无处保留 |

矩阵按本例判断。实体箱体、承载框加外罩和带内部油道的整体壳体采用不同结构，需要在同等载荷、边界尺寸、质量目标和检验条件下比较。[[MACH]] [[SHEET]] [[CAST]] [[AM]] [[ECON]]

## 八台样机先解决装配

主体可先评估 6061-T651 板材，粗铣后释放夹紧并复测，再确定精加工余量。用安装面和定位结构统一壳体及端盖的基准，按实际合箱状态精镗或以同一套定位基准分件加工。若采用成套合镗，要记录配对号，并专门验证售后是否允许单换端盖。[[M52]] [[P140]] [[P143]] [[P291]]

若样机仅用于检查维修空间，折弯罩配机加工骨架可以较快验证拆装路径。要做噪声和漏油试验，则要保留真实承载和密封结构。用钣金罩验证过的空间，不能代替铸造筋板刚度或运行温升的验证。[[R180]] [[P114]]

## 两百台试产要暴露量产特有的问题

先判断孔座、壁厚和油槽能否脱模。砂型可比较复杂砂芯方案，重复件可评估重力金属型，薄壁多筋且需求稳定时再询冷室压铸。铸造铝硅镁、压铸铝硅铜与变形铝的组织和热处理条件不同。换路线时要重新确认材料、局部强度、螺纹承载和加工余量。[[M57]] [[M58]] [[P050]] [[P055]] [[P057]]

若计划最终压铸，先期砂型件只能验证部分几何与装配。量产批准还需用实际模具、实际合金和后加工线取样。选取不同模次和型腔，复查轴承座、螺孔与密封面附近的孔隙。成品检漏放在加工开孔后，断层成像用于定位缺陷，泄漏试验验证贯通性。[[R046]] [[HPDC]] [[Q37]] [[Q40]]

## 年用量兑现前保留退路

本例优先用整料加工交样，保留钣金检修盖，待设计冻结和订单明确后比较铸造报价。若新增弯曲内油道，再让激光粉床熔融方案与分体钻孔加堵头方案竞争，同时计入清粉、热处理、精加工、内腔清洁验证和堵头泄漏风险。[[P278]] [[P279]] [[P286]] [[Q54]]

最后用同一验收表记录合箱几何、热态运转、泄漏、拆装互换和每周可交付合格量。若铸件泄漏集中在一个模腔，或换端盖后孔系失准，先针对原因修正和再验证，再逐步切换产量。[[P293]] [[P295]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [R005 · 齿轮箱壳体](https://felixjiashengfu.github.io/metal-industry-atlas/#R005)
- [G1182 · 产品几何技术规范（GPS） 几何公差 形状、方向、位置和跳动公差标注](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=C87A687A21B36E2F2D3A09BDF03DCA01)
- [Q03 · 三坐标与三维光学扫描](https://felixjiashengfu.github.io/metal-industry-atlas/#Q03)
- [Q04 · 圆度、圆柱度与跳动](https://felixjiashengfu.github.io/metal-industry-atlas/#Q04)
- [MACH · ASM Handbook 16 · Machining](https://dl.asminternational.org/handbooks/edited-volume/33/Machining)
- [SHEET · ASM Handbook 14B · Metalworking: Sheet Forming](https://dl.asminternational.org/handbooks/edited-volume/35/Metalworking-Sheet-Forming)
- [CAST · ASM Handbook 15 · Casting](https://dl.asminternational.org/handbooks/edited-volume/27/Casting)
- [AM · Additive Manufacturing Technologies](https://www.nist.gov/additive-manufacturing/additive-manufacturing-technologies)
- [ECON · Design for cost optimization](https://european-aluminium.eu/wp-content/uploads/2022/11/aam-design-4-design-for-cost-optimization.pdf)
- [M52 · 通用热处理铝合金](https://felixjiashengfu.github.io/metal-industry-atlas/#M52)
- [P140 · 面铣、周铣与型腔铣削](https://felixjiashengfu.github.io/metal-industry-atlas/#P140)
- [P143 · 镗孔与坐标镗](https://felixjiashengfu.github.io/metal-industry-atlas/#P143)
- [P291 · 工装、定位与夹紧](https://felixjiashengfu.github.io/metal-industry-atlas/#P291)
- [R180 · 原型钣金壳与定制护罩](https://felixjiashengfu.github.io/metal-industry-atlas/#R180)
- [P114 · 空气折弯](https://felixjiashengfu.github.io/metal-industry-atlas/#P114)
- [M57 · 可热处理铸造铝硅镁](https://felixjiashengfu.github.io/metal-industry-atlas/#M57)
- [M58 · 压铸铝硅铜](https://felixjiashengfu.github.io/metal-industry-atlas/#M58)
- [P050 · 树脂自硬砂铸造](https://felixjiashengfu.github.io/metal-industry-atlas/#P050)
- [P055 · 重力金属型铸造](https://felixjiashengfu.github.io/metal-industry-atlas/#P055)
- [P057 · 冷室高压压铸](https://felixjiashengfu.github.io/metal-industry-atlas/#P057)
- [R046 · 压铸铝电机端盖与泵壳](https://felixjiashengfu.github.io/metal-industry-atlas/#R046)
- [HPDC · Detection of Porosity in Impregnated Die-Cast Aluminum Alloy Piece by Metallography and Computer Tomography](https://www.mdpi.com/2073-4352/13/7/1014)
- [Q37 · 工业计算机层析](https://felixjiashengfu.github.io/metal-industry-atlas/#Q37)
- [Q40 · 泄漏与密封试验](https://felixjiashengfu.github.io/metal-industry-atlas/#Q40)
- [P278 · 增材设计、切片与支撑](https://felixjiashengfu.github.io/metal-industry-atlas/#P278)
- [P279 · 激光粉末床熔融](https://felixjiashengfu.github.io/metal-industry-atlas/#P279)
- [P286 · 增材后处理与零件鉴定](https://felixjiashengfu.github.io/metal-industry-atlas/#P286)
- [Q54 · 颗粒清洁度与残留物](https://felixjiashengfu.github.io/metal-industry-atlas/#Q54)
- [P293 · 试产、首件与控制计划](https://felixjiashengfu.github.io/metal-industry-atlas/#P293)
- [P295 · 批次隔离、返工与偏差放行](https://felixjiashengfu.github.io/metal-industry-atlas/#P295)
