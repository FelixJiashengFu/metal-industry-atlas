# H08 | 工程决策 | 同样叫镀锌，为什么不能按一张表验收 | Galvanized sheet, fabricated articles and fasteners

从卷材、焊后构件和紧固件三类订单出发，分清层系、工序先后、数量单位及成品验收方法。

## 先凭实物和制造顺序分流

| 拿到的产品 | 锌层在哪里形成 | 首先核对 | 容易漏掉 |
| --- | --- | --- | --- |
| 预镀板、卷、辊压檩条 | 连续带钢线上，通常早于分条及折弯 | [[G2518]] [[A653]] | 切边、焊口及双面镀层质量定义 |
| 焊后护栏、钢构件 | 完成主要焊接后按批浸镀 | [[G13912]] [[I1461]] [[A123]] | 空腔、板厚分组、排液、局部测厚、修补 |
| 机械或结构紧固件 | 按连接副专用制度镀覆 | [[I10684]] [[I4042]] [[I10683]] | 氢脆风险、螺纹容纳、润滑与预紧 |
| 复合防护件 | 锌层外再加粉层或漆膜 | [[P251]] [[DUP]] | 间隔期、防白锈后处理、涂覆前准备和分层厚度 |

采购方问“是不是热镀锌”，最有用的追问是“切断、钻孔和焊接时，锌层已经在了吗”。预镀管在焊区或切口需要局部防护，整件后镀则要预先规划通气、排液和螺纹。两条路线都能用于合适的产品，成本与失效位置不同。[[R030]] [[R036]] [[R043]]

## 典型误读 · 双面质量与单面厚度

假设供需双方在教学算例中明确给出每平方米投影板面积两面的纯锌合计质量为 275 g，暂按两面一样厚。每面 137.5 g/m²。厚 1 μm、面积 1 m² 的层体积正好 1 cm³，所以用 7.133 g/cm³ 除算得到单面等效厚度约 19.28 μm。[[GAUGE]]

若真实分布为一面 160、另一面 115 g/m²，同一个总量就对应约 22.43 和 16.12 μm。只读总量分不出薄侧。此处没有将任何一组数字作为标准验收值。产品文件对取样、单点、多点和两面分配另有定义，锌铁或锌铝镁层的密度及反应层也不同。不要把 275 直接当成 μm 或据此判断焊后制件镀层合格。[[Q43]] [[P237]]

## 焊后栏杆的四个停检点

1. **出图前。** 按计划浸镀姿态画出扶手、立柱、角撑、底板、装饰盖和内隔板。逐个核对独立空腔与相连腔体是否真正贯通。只在外管开孔而内隔板没有连通，仍然可能封闭。通气及排液由镀锌厂按实物会签，结构开孔还要设计批准。[[VENT]] [[RAIL]] [[I14713]]
2. **封闭前。** 记录内板开孔和焊接顺序，保留可追溯照片。把不能核实的封腔件隔离，暂停送镀。熔融金属遇水或内部受热增压风险严重，现场不得凭经验试浸。[[MELT]] [[GDES]]
3. **镀前移交。** 确认焊渣、油漆和不可溶标记已处理，焊缝检验已完成，明确螺纹、配合孔、接地或摩擦面、吊点和允修区域。细管焊厚底板时另审变形及镀后试装。[[P236]] [[Q31]]
4. **镀后及现场交接。** 分开记录有无漏镀、排锌瘤、变形、孔口可装性、局部和平均厚度。运到现场再查潮湿堆放、切割、钻孔、现场焊接及修复范围。[[Q43]] [[P296]] [[WET]]

## 为什么仪器显示 145 μm，仍不知道面漆够不够

设在同一件、同一组标记位置，镀后涂前测得 86、91、93 μm，复合涂装后为 139、148、151 μm。逐点差值分别为 53、57、58 μm，平均 56 μm。这只是基于配准位置和相容测量条件的差值筛查。若底层在扫砂中被磨掉、基线测在另一构件、探头受曲率影响或两次测量不确定度较大，就不能据此给面漆放行。[[I2178]] [[I19840]]

应预先指定基线采集时点、粗糙度处理、测点图和争议时截面或其他分层方法。对返修薄区仍按适用规范单独判定，不能用全批平均值抵消。[[DUP]] [[Q44]]

## 加拿大订单单独核一次用途

CSA G164:26 的公开范围重点针对电力及通信系统所用不规则制件，涵盖热浸与热扩散路线，另列连续镀制品等排除项。普通建筑栏杆不要仅因目的地为加拿大就指定该文件。让客户或项目工程师在图样、采购条件中确认实际采用的标准、版次和补充要求。[[CSAG164]] [[A123]] [[W59]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [G2518 · 连续热镀锌和锌合金镀层钢板及钢带](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=8CF827D58C84C167F29E0DDBFC809FAB)
- [A653 · 连续镀锌或锌铁合金钢板](https://store.astm.org/a0653_a0653m-25a.html)
- [G13912 · 金属覆盖层 钢铁制件热浸镀锌层 技术要求及试验方法](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=9190F0DFA59976C6E3F22DB390393F4D)
- [I1461 · 钢铁制件热浸锌层](https://www.iso.org/standard/81435.html)
- [A123 · 钢铁制件热浸锌层](https://store.astm.org/a0123_a0123m-24.html)
- [I10684 · 紧固件热浸镀锌层](https://www.iso.org/standard/36897.html)
- [I4042 · 紧固件电镀层体系](https://www.iso.org/standard/77913.html)
- [I10683 · 非电解锌片涂层体系](https://www.iso.org/standard/70609.html)
- [P251 · 热浸锌加有机涂层](https://felixjiashengfu.github.io/metal-industry-atlas/#P251)
- [DUP · Preparing HDG for powder coat](https://galvanizeit.org/specification-and-inspection/specifying-duplex-systems/preparing-hdg-for-powder-coating)
- [R030 · 镀锌栏杆与户外扶手](https://felixjiashengfu.github.io/metal-industry-atlas/#R030)
- [R036 · 轻钢龙骨与冷弯檩条](https://felixjiashengfu.github.io/metal-industry-atlas/#R036)
- [R043 · 装配式支架与槽钢连接件](https://felixjiashengfu.github.io/metal-industry-atlas/#R043)
- [GAUGE · Coating thickness measurements](https://galvanizeit.org/knowledgebase/article/inspection-of-products-coating-thickness-measurements)
- [Q43 · 镀层和干膜测厚](https://felixjiashengfu.github.io/metal-industry-atlas/#Q43)
- [P237 · 连续带钢热浸镀](https://felixjiashengfu.github.io/metal-industry-atlas/#P237)
- [VENT · Hollow Structures](https://galvanizeit.org/designing-for-hot-dip-galvanizing/design-fabrication/venting-drainage/hollow-structures)
- [RAIL · Tubular fabrications](https://galvanizeit.org/design-and-fabrication/design-considerations/venting-and-drainage/tubular-fabrications)
- [I14713 · 钢铁制件热浸镀锌设计建议](https://www.iso.org/standard/71136.html)
- [MELT · Safety hazards in the molten metal industries](https://www.hse.gov.uk/moltenmetals/safety-topics.htm)
- [GDES · Design of products to be hot-dip galvanized after fabrication](https://galvanizeit.org/uploads/publications/Design_Guide_Galvanized_Steel_Structures.pdf)
- [P236 · 整件热浸镀锌](https://felixjiashengfu.github.io/metal-industry-atlas/#P236)
- [Q31 · 目视、焊缝量规与内窥](https://felixjiashengfu.github.io/metal-industry-atlas/#Q31)
- [P296 · 防锈、干燥与分隔包装](https://felixjiashengfu.github.io/metal-industry-atlas/#P296)
- [WET · Finish and appearance · Wet storage stain](https://galvanizeit.org/inspection-course/types-of-inspection/finish-appearance/finish-visual-defects/u-z)
- [I2178 · 磁性基材上的非磁性层测厚](https://www.iso.org/standard/63004.html)
- [I19840 · 粗糙钢面干膜厚度的测量与判定](https://www.iso.org/standard/59523.html)
- [Q44 · 涂膜划格与拉开](https://felixjiashengfu.github.io/metal-industry-atlas/#Q44)
- [CSAG164 · 不规则形状制件的镀锌](https://webstore.ansi.org/standards/csa/csag1642026)
- [W59 · 钢结构焊接施工](https://webstore.ansi.org/standards/csa/CSAW592024)
