# H10 | 工程决策 | 铝型材、钣金与压铸件怎么分流 | Aluminium product form, alloy and temper

从截面变化、壁厚、表面外观与连接方式四个条件出发，判断挤压、板材折弯、压铸或机加工更合适。

## 第一关是几何

| 几何或批量特征 | 优先试算 | 真实成本常藏在哪里 |
| --- | --- | --- |
| 长向截面基本固定，带筋或贯通腔 | 实心或分流模挤压 [[P087]] [[P089]] | 模芯强度、壁厚比、切头尾、时效和扭拧校正 |
| 薄壁壳体可展平，孔位常改 | 下料折弯加压铆 [[R044]] | 试折、弯序干涉、表面保护、接缝与密封 |
| 三维肋、凸台与安装柱多且年量稳定 | 压铸及局部精加工 [[R046]] | 模具改版、排气、加工后漏孔和合格率 |
| 小批、厚壁、不规则精密腔 | 板块粗精铣或五轴 [[P140]] [[P141]] | 材料去除、夹具次数、残余应力与深孔清洁 |
| 内部流路无法靠刀具触达 | 两半加工后连接、挤压加封盖或增材 [[R083]] [[R119]] | 结合验证、清粉、可检性及堵塞返工 |

挤压截面允许沿长度切口、钻孔和铣面。若所有细小凸台都安排在全长型材上，随后又切掉绝大部分，模具和用料反而会增加。可比较局部机加工、独立连接座、专用模具或铸造，按合格件而非采购公斤价排序。[[EXT]] [[ECON]]

## 第二关是完整交货状态

5052-H32 的重点是冷作与稳定化，适合很多折弯板件；6061-T651 厚板常用于对残余应力敏感的去料件；6063 常见于复杂挤压外形；6082 适合部分结构型材。交货状态会改变采购性能和后续加工反应。成分相近的商品名，也要按产品和标准逐项核对。[[M50]] [[M52]] [[M53]] [[M54]] [[G3190]]

T5 描述高温成形冷却后人工时效的一类制度，T6 是固溶后人工时效，符合要求的挤压在线淬冷也可用于获得相应状态。T651 等后缀另涉及消应力方式，板与挤压件的状态后缀适用性分别确认。焊后热影响区即使外观没有变化，局部析出状态仍可能改变。[[P091]] [[P213]] [[P214]] [[HTN]]

## 第三关是型材厚度组合

下表为 Hydro 挤压型材样本选读，室温静力指标按样本所列条件，单位 MPa。两种强度均为该样本选列下限。牌号、状态和截面厚度三个条件缺一，就不能将数字用于比价。[[AL6]] [[AL8]]

| 样本条件 | Rp0.2 | Rm | 容易误读的地方 |
| --- | --- | --- | --- |
| EN AW-6063 T5，t ≤ 10 mm | 130 | 175 | 未说明 T5 或 T6 时不能按较高值报价 |
| EN AW-6063 T6，t ≤ 10 mm | 170 | 215 | 与上一行牌号相同，状态不同 |
| EN AW-6063 T6，10 ＜ t ≤ 25 mm | 160 | 195 | 壁厚跨档后，表中两个指标都变了 |
| EN AW-6082 T6，空心型材 t ≤ 5 mm | 250 | 290 | 不套用到 6063 或板材 |
| EN AW-6082 T6，空心型材 5 ＜ t ≤ 15 mm | 260 | 310 | 此例的变化方向又与 6063 不同 |

设 6063-T6 空心型材同时有 4 mm 外壁和 12 mm 安装筋。按该样本跨组厚度的脚注，要在适用各行中取低值，整截面比较时对应 160 和 195 MPa。不能仅凭图上最常见的薄壁给整件套 170 和 215 MPa。真实订单另核所引用的标准版本、制造商保证与最终组焊状态。[[G6892]] [[B221]]

## 第四关是表面和接头

- **同色阳极氧化。** 先用同批合金、同一模具、同一机械精整和相同观察方向做样。装配后出现长条色差时，将分流焊合线、局部粗晶与挂具批次的空间分布分开对照。单看电压或膜厚难定原因。[[P233]] [[I7599]]
- **深孔硬质氧化。** 总膜厚由向内消耗与向外增长共同构成。若实测单边向内孔生长 12 μm，且两侧相同，孔径约缩小 24 μm。这里的 12 μm 是试样假设，不是给定总膜厚的固定分数。孔底、尖角和遮蔽边界需独立量测。[[P234]] [[I10074]] [[Q43]]
- **焊接冷板。** 接头耐压、密封、平面、流量压降和散热是五项不同的放行条件。先说明两侧压差及支撑，留焊根检验和清洁通路，再定夹具和最终铣削量。[[P184]] [[FSWF]] [[R083]]

## 询价时要求供方一并回复

请返回实际挤压方向、型材理论截面面积和米重、最薄关键壁、分流焊合线可能位置、头尾切除规则、最低起订、模具修复归属、表面封样、热处理状态与声明性能对应的最大厚度。若有精加工，明确使用的夹持基准、表处前后检验、切后直线度和最终试装对象。[[P288]] [[Q01]] [[Q03]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [P087 · 正向热挤压](https://felixjiashengfu.github.io/metal-industry-atlas/#P087)
- [P089 · 分流组合模空心挤压](https://felixjiashengfu.github.io/metal-industry-atlas/#P089)
- [R044 · 户外电气机柜与配电箱](https://felixjiashengfu.github.io/metal-industry-atlas/#R044)
- [R046 · 压铸铝电机端盖与泵壳](https://felixjiashengfu.github.io/metal-industry-atlas/#R046)
- [P140 · 面铣、周铣与型腔铣削](https://felixjiashengfu.github.io/metal-industry-atlas/#P140)
- [P141 · 多轴联动与复合加工](https://felixjiashengfu.github.io/metal-industry-atlas/#P141)
- [R083 · 水冷板与液冷流道](https://felixjiashengfu.github.io/metal-industry-atlas/#R083)
- [R119 · 增材一体化歧管](https://felixjiashengfu.github.io/metal-industry-atlas/#R119)
- [EXT · Aluminum Extrusion Process Basics](https://aec.org/aluminum-extrusion-process)
- [ECON · Design for cost optimization](https://european-aluminium.eu/wp-content/uploads/2022/11/aam-design-4-design-for-cost-optimization.pdf)
- [M50 · 中镁铝合金](https://felixjiashengfu.github.io/metal-industry-atlas/#M50)
- [M52 · 通用热处理铝合金](https://felixjiashengfu.github.io/metal-industry-atlas/#M52)
- [M53 · 装饰及薄壁挤压铝](https://felixjiashengfu.github.io/metal-industry-atlas/#M53)
- [M54 · 结构挤压铝](https://felixjiashengfu.github.io/metal-industry-atlas/#M54)
- [G3190 · 变形铝及铝合金化学成分](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=0E66ACED31283E3F3D7C0638D9BBC407)
- [P091 · 在线淬冷与拉伸校直](https://felixjiashengfu.github.io/metal-industry-atlas/#P091)
- [P213 · 有色金属固溶处理与淬冷](https://felixjiashengfu.github.io/metal-industry-atlas/#P213)
- [P214 · 自然、人工与过时效](https://felixjiashengfu.github.io/metal-industry-atlas/#P214)
- [HTN · ASM Handbook 4E · Heat Treating of Nonferrous Alloys](https://dl.asminternational.org/handbooks/edited-volume/10/Heat-Treating-of-Nonferrous-Alloys)
- [AL6 · EN AW-6063 · Extruded products](https://www.hydro.com/globalassets/08-about-hydro/hydro-worldwide/germany/extrusion-germany/alloy-data-sheets/hydro-en-aw-6063.pdf)
- [AL8 · EN AW-6082 · Extruded products](https://www.hydro.com/Document/Index?id=7824&name=Hydro+EN+AW+6082.PDF)
- [G6892 · 一般工业用铝及铝合金挤压型材](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=58108BA2613BD94536712DC11197ECD8)
- [B221 · 铝合金挤压棒、线、型材与管材（公制）](https://store.astm.org/b0221m-21.html)
- [P233 · 装饰与防护阳极氧化](https://felixjiashengfu.github.io/metal-industry-atlas/#P233)
- [I7599 · 铝装饰和防护阳极氧化](https://www.iso.org/standard/70156.html)
- [P234 · 硬质阳极氧化](https://felixjiashengfu.github.io/metal-industry-atlas/#P234)
- [I10074 · 铝及铝合金硬质阳极氧化](https://www.iso.org/standard/80119.html)
- [Q43 · 镀层和干膜测厚](https://felixjiashengfu.github.io/metal-industry-atlas/#Q43)
- [P184 · 搅拌摩擦焊](https://felixjiashengfu.github.io/metal-industry-atlas/#P184)
- [FSWF · Phased array inspection and fatigue performance of FSW joints](https://www.twi-global.com/technical-knowledge/published-papers/correlation-of-phased-array-inspection-and-fatigue-performance-of-fsw-joints-june-2007)
- [P288 · 面向制造与装配设计](https://felixjiashengfu.github.io/metal-industry-atlas/#P288)
- [Q01 · 材证、标识与批次核对](https://felixjiashengfu.github.io/metal-industry-atlas/#Q01)
- [Q03 · 三坐标与三维光学扫描](https://felixjiashengfu.github.io/metal-industry-atlas/#Q03)
