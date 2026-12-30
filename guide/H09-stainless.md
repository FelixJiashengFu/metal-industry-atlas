# H09 | 工程决策 | 304L、316L、2205 如何从工况选到焊后状态 | Selecting and verifying stainless steel

从清洗循环、滞留缝和焊根入手，决定应该换牌号、改结构、改焊后清理，还是先做环境试验。

## 先补齐七个问题

1. 接触的介质有哪些，正常运行、清洗、停机和异常浓缩时成分分别如何。
2. 温度是环境、流体主体还是局部金属壁温，有没有蒸发和反复干湿。
3. 已知氯离子、氧化剂、酸碱度和污染物的范围是什么，采样有没有覆盖最差时间。
4. 垫片、搭接、沉积物、焊根和螺纹下是否长期滞留，能否检查、冲洗与排净。
5. 存在持续拉应力、循环载荷或磨蚀吗。折弯、焊接和紧固引入的应力也要考虑。
6. 是否接触其他金属，接触面积比与电解质通路如何。不能只看两种金属的名称。
7. 腐蚀后果是可清洁外观、局部穿孔，还是承压泄漏。可接受的维护成本和停机时间是什么。[[COR]] [[CORT]] [[Q46]]

## 三种常用选择与升级条件

| 候选 | 先考虑它的理由 | 必须一起解决的问题 |
| --- | --- | --- |
| 304L | 一般温和环境、易深拉和焊接，供应形态多 | 低碳减轻特定敏化风险，仍会受氯盐和缝隙影响。查 [[M29]] |
| 316L | 含钼，有利于部分局部腐蚀环境 | 温热氯化物、蒸发和缝隙处仍有风险。查 [[M30]] |
| 2205 | 局部耐蚀和较高强度可能有利 | 复相组织、低温韧性、焊接窗口、弹回及供货形态要一起核。查 [[M35]] |
| 更高合金等级 | 极端局部环境可扩展到高钼奥氏体、超级双相或其他合金 | 只提高合金费用未必解决死角、接触腐蚀和焊根缺陷。查 [[M36]] [[M78]] [[M84]] |

以 Outokumpu 的同一份对照表为例，304L 样本给出的典型 Cr、Ni 为 18.1% 和 8.1%，316L 样本还列出 Mo 2.1%，2205 样本列出 Cr 22.4%、Mo 3.1% 和 N 0.17%。这些来自厂商产品对照，牌号允许范围要回到目标标准，实际炉次则看材证及复验。不能把表内典型点当成成分拒收线。[[SS3]] [[G20878]] [[A240]]

## 到货后怎样查低碳牌号

仓库用手持 XRF 看到 Cr、Ni、Mo 符合含钼奥氏体特征，可先做合金族分流。现场常用手持 XRF 对碳不具备确认能力。如果订单要求 316L，须把炉号和成品标识对应，查成分文件，再按项目要求用有相应校准能力的火花光谱或燃烧分析核碳。对表面覆层、修补焊及碳污染，先确认要测的是哪一层。[[PMI]] [[Q07]] [[Q08]] [[Q09]]

若承包商说“磁铁吸住是假不锈钢”，可拿铁素体不锈钢、双相钢和冷变形奥氏体作反例。磁响应可提示组织变化，化学成分与性能仍需独立证据。[[SS]] [[M32]]

## 案例 · 不锈钢扶手投用两个月出现褐斑

先记录斑点与工艺位置关系。若大片母材完好，褐斑沿现场磨痕成带，优先调查磨具、铁屑和焊接飞溅；若集中在焊口背面或排水不良处，优先看热色、缝隙及沉积。外观褐色本身不足以判断是游离铁锈还是基体已点蚀。

| 现场证据 | 下一步 | 决策依据 |
| --- | --- | --- |
| 褐斑随工具纹走，清理后无明显坑 | 核工具分区、表面铁污染和同批未施工件 | 用适用清理及验证方法做小样，并观察再暴露 |
| 焊口有深热色，内面根部粗糙 | 内窥，核背面保护及清理记录，必要时切片 | 评估氧化层和相邻贫铬区去除、剩余厚度及焊缝完整性 |
| 夹具下有深坑，外露面完好 | 记录最深坑、缝形、积盐与清洗死角 | 优先修正滞留界面，必要时更换零件并复评合金 |
| 焊区附近有分叉裂纹 | 按完整性风险隔离，保留断口和沉积物 | 对照应力、氯化物、温度、组织和断口，勿先磨平 |

热色清除、普通去油、化学钝化各有目的。若有氧化皮和邻近贫铬层，单做钝化未必有效。对焊口先验几何、缺欠和剩余厚度，再选清理，最后确认表面与返修位置。[[SSP]] [[A380]] [[A967]] [[R031]]

## 把卫生管订单写完整

给出钢种、产品标准、管径和壁厚口径，明确内焊道要求、内外表面分区、可接受样板及粗糙度方法。粗糙度注明参数、方向、滤波和测位，内弯与焊缝不能被直管外表面代替。把焊根内窥、颗粒与化学残留、末端封口、清洗相容性和追溯列入交付。卫生管材合格仍需确认接头、坡度、排液及整个系统用途。[[R026]] [[A270]] [[Q06]] [[Q54]] [[FOOD]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [COR · ASM Handbook 13A · Corrosion: Fundamentals, Testing, and Protection](https://dl.asminternational.org/handbooks/edited-volume/46/Corrosion-Fundamentals-Testing-and-Protection)
- [CORT · Forms of corrosion](https://dl.asminternational.org/handbooks/edited-volume/139/chapter-abstract/2489038/Forms-of-Corrosion?redirectedFrom=fulltext)
- [Q46 · 晶间、点蚀与缝隙腐蚀评价](https://felixjiashengfu.github.io/metal-industry-atlas/#Q46)
- [M29 · 通用奥氏体不锈钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M29)
- [M30 · 含钼奥氏体不锈钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M30)
- [M35 · 双相不锈钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M35)
- [M36 · 超级双相及高合金奥氏体钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M36)
- [M78 · 工业纯钛](https://felixjiashengfu.github.io/metal-industry-atlas/#M78)
- [M84 · 镍铬钼耐蚀合金](https://felixjiashengfu.github.io/metal-industry-atlas/#M84)
- [SS3 · Forta range datasheet](https://www.outokumpu.com/-/media/files/products/forta/outokumpu-forta-range-datasheet.pdf?hash=7B45A6772A1C9FEFB2A94D694F888912&modified=20251117111938&revision=a7abe2a9-7ebb-45aa-88bf-ce0e9d4aca12)
- [G20878 · 不锈钢 牌号及化学成分](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=8B23C177DDD1CF1F010206D48DAAC71D)
- [A240 · 承压及一般用不锈钢板带](https://store.astm.org/a0240_a0240m-26.html)
- [PMI · PMI · XRF, LIBS and OES](https://www.thermofisher.com/blog/metals/pmi-technologies-whats-the-difference-between-xrf-libs-and-oes/)
- [Q07 · 手持 X 射线荧光筛查](https://felixjiashengfu.github.io/metal-industry-atlas/#Q07)
- [Q08 · 火花直读光谱](https://felixjiashengfu.github.io/metal-industry-atlas/#Q08)
- [Q09 · 燃烧红外碳硫分析](https://felixjiashengfu.github.io/metal-industry-atlas/#Q09)
- [SS · Categories, grades and product forms](https://worldstainless.org/about-stainless/what-are-stainless-steels/categories-grades-and-product-forms/)
- [M32 · 铁素体不锈钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M32)
- [SSP · Pickling and Passivating Stainless Steel](https://worldstainless.org/wp-content/uploads/2025/02/Passivating_Pickling_EN.pdf)
- [A380 · 不锈钢清洁、除鳞、酸洗与钝化](https://store.astm.org/a0380_a0380m-25.html)
- [A967 · 不锈钢零件化学钝化处理](https://store.astm.org/a0967_a0967m-25.html)
- [R031 · 室内外不锈钢栏杆](https://felixjiashengfu.github.io/metal-industry-atlas/#R031)
- [R026 · 不锈钢焊管与卫生管](https://felixjiashengfu.github.io/metal-industry-atlas/#R026)
- [A270 · 卫生用途不锈钢管](https://store.astm.org/a0270_a0270m-24.html)
- [Q06 · 表面粗糙度与纹理](https://felixjiashengfu.github.io/metal-industry-atlas/#Q06)
- [Q54 · 颗粒清洁度与残留物](https://felixjiashengfu.github.io/metal-industry-atlas/#Q54)
- [FOOD · Food and beverage industry](https://worldstainless.org/applications/industrial-applications/food-and-beverage-industry/)
