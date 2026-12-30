# H07 | 工程决策 | 把产品名称变成可报价的技术条件 | From trade names to an auditable purchase order

一张写着“100 × 50 × 3，黑色方管，6 米”的清单，至少还缺用途、尺寸口径、钢级、工艺和验收依据。先把这些问题问清，再比较报价。

## 先问它在系统里做什么

同样的外形可来自辊弯高频焊接、冷拔异型成形、切割组焊或装饰管线。首个判断是工件承担结构荷载、输送流体，还是只承担装饰与定位。下一步才是选择截面、连接方式和防护。图纸若只写“无缝方管”，应核实是结构受力要求、禁止焊缝、外观不可见，还是套接时不能有内毛刺。这四个要求的成本和验证办法完全不同。[[R021]] [[R022]] [[R023]] [[P097]] [[P101]]

| 任务 | 中国目录起点 | 国际或北美例子 | 还要明确的条件 |
| --- | --- | --- | --- |
| 冷弯结构空心型材 | [[G6728]] | [[A500]] [[CSA40]] | 钢级、角半径、焊缝位置、厚度定义、低温冲击 |
| 冷拔异型钢管 | [[G3094]] | 先按终用途选对应产品文件 | 成形方式、冷作或热处理态、内外轮廓与精密配合 |
| 低压流体输送焊管 | [[G3091]] | 对照具体范围查 [[A53]] | 介质、外径系列、壁厚、端部、镀层和试验 |
| 不锈钢机械与卫生管 | [[G20878]] 只先找成分 | 机械 [[A554]]，一般用途 [[A269]]，卫生 [[A270]]，配管 [[A312]] | 形状、焊道、内壁、清洁、试验与系统设计分别确认 |
| 结构用无缝管 | [[G8162]] | 另查目标市场产品文件 | 去料后最薄处、表层折叠、直线、用途限制 |

这些列表示可能从哪里开始读。中外标准间的材料范围、熔炼及成品分析偏差、性能分档、抽样和复试规定各异，不构成等效对照。以 GB/T 3094-2026 和 GB/T 6728-2025 为例，前者是冷拔异型钢管，后者是结构用冷弯型钢。即便外尺寸一致，也应确认生产方法和服务要求。[[G3094]] [[G6728]]

## 六层文件如何叠加

1. **项目约束。** 列项目所在地、业主规格、设计规范、图纸版本及制造商资格，记录谁有权批准偏差。加拿大钢结构可沿 [[CSAS16]] 核指定版本，压力设备和工艺管道则各自核建造与管系边界。[[BP8]] [[B313]]
2. **材料与产品。** “不锈钢”描述了一族材料。成分、钢板产品、制管后的产品规定需要分别定位。牌号后加状态、尺寸范围、表面及方向。[[G20878]] [[G3280]] [[A240]]
3. **制造。** 焊口、热处理和涂装各设一行。焊接方法、评定覆盖和企业资质分别核对。[[W471]] [[W472]] [[I15614]]
4. **检验。** 规定从何处取样、谁见证、使用哪种方法、判据来自哪个文件、复试如何处理。仅列拉伸方法无法给出最低屈服值。[[G2975]] [[G228X1]]
5. **证据。** 明确文件类型、试验结果、签发责任、原厂炉批与分销商分切的关系。订单若明确 EN 10204，应按该文件及合同要求交付，不能只拿空白样张或其他体系标题。[[EN10204]] [[G18253]] [[I10474]]
6. **变更。** 交货前要求披露替代钢厂、换牌号、换表处、补焊和外包加工。对可能改变功能的差异重新决定验证范围。[[P295]]

## 算例 · 100 × 50 × 3 方矩管估重

设外宽 100 mm、外高 50 mm、名义壁厚 3 mm、长度 6 000 mm。忽略内外圆角、焊缝及镀层，截面积为 100 × 50 − 94 × 44 = 864 mm²。用普通结构钢参考密度 7.85 g/cm³，理论米重约 6.7824 kg/m，单支 40.6944 kg，100 支 4 069.44 kg。[[STDN]] [[Q02]]

若用同一尖角模型把实测厚度假设为 2.8 mm，截面积降至 808.64 mm²，单支约 38.087 kg。相差约 6.4%。这里的 2.8 是灵敏度假设，不代表任何标准允许的负偏差。真正报价应先确认圆角、按公称米重或过磅结算、长度余量、镀层质量和支数。薄壁偏差还会影响承载，不能通过价格折让替代设计审核。

## 可以直接写进询价函的一段话

请按附图及指定版产品文件报价。注明钢厂、成形方法、牌号、交货态、壁厚口径、内焊道及定尺公差。分列材料、定尺、机加工、涂覆、检验、包装和运费。首批交付前提供同类材证样例、实际截面量测方案、焊缝检测范围及子批追溯方式。任何代用、返修或委外路线变更，请在投料前提交书面差异和验证计划。

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [R021 · 冷弯方管与矩形空心型钢](https://felixjiashengfu.github.io/metal-industry-atlas/#R021)
- [R022 · 低压流体焊接钢管](https://felixjiashengfu.github.io/metal-industry-atlas/#R022)
- [R023 · 结构用无缝钢管](https://felixjiashengfu.github.io/metal-industry-atlas/#R023)
- [P097 · 高频电阻与感应焊管](https://felixjiashengfu.github.io/metal-industry-atlas/#P097)
- [P101 · 辊弯成型与方矩管定型](https://felixjiashengfu.github.io/metal-industry-atlas/#P101)
- [G6728 · 结构用冷弯型钢](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=D2862F3B35CBDC75C7262BEAEE5B47FD)
- [A500 · 冷成形碳钢结构管](https://store.astm.org/a0500_a0500m-23.html)
- [CSA40 · 轧制或焊接结构用钢与结构级钢](https://webstore.ansi.org/standards/csa/csag4020201321r2023)
- [G3094 · 冷拔异型钢管](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=1C28896352B9D37A1DD2897E8A2E6A07)
- [G3091 · 低压流体输送用焊接钢管](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=B905BB84FD17C2E1ECFD90AFDD97DA3D)
- [A53 · 黑管及热浸镀锌钢管](https://store.astm.org/a0053_a0053m-24.html)
- [G20878 · 不锈钢 牌号及化学成分](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=8B23C177DDD1CF1F010206D48DAAC71D)
- [A554 · 焊接不锈钢机械管](https://store.astm.org/a0554-26.html)
- [A269 · 一般用途奥氏体不锈钢管](https://store.astm.org/a0269_a0269m-25.html)
- [A270 · 卫生用途不锈钢管](https://store.astm.org/a0270_a0270m-24.html)
- [A312 · 奥氏体不锈钢管](https://store.astm.org/a0312_a0312m-25.html)
- [G8162 · 结构用无缝钢管](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=09C5862DBA6CDD8D5E388C4516F5D579)
- [CSAS16 · 钢结构设计与施工](https://webstore.ansi.org/standards/csa/CSAS162024)
- [BP8 · 压力容器建造规则第 1 分册](https://www.asme.org/codes-standards/find-codes-standards/bpvc-viii-1-bpvc-section-viii-rules-construction-pressure-vessels-division-1/2025)
- [B313 · 工艺管道](https://www.asme.org/codes-standards/find-codes-standards/b31-3-process-piping)
- [G3280 · 不锈钢冷轧钢板和钢带](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=D70887EA9D2E0DEDA308A4177EE4B81C)
- [A240 · 承压及一般用不锈钢板带](https://store.astm.org/a0240_a0240m-26.html)
- [W471 · 钢熔焊企业认证](https://www.cwbgroup.org/services/certification/company-certification/csa-w471-fusion-welding-of-steel)
- [W472 · 铝熔焊企业认证](https://www.cwbgroup.org/services/certification/company-certification/csa-w472-fusion-welding-of-aluminum)
- [I15614 · 焊接工艺试验 第1部分](https://www.iso.org/standard/51792.html)
- [G2975 · 钢及钢产品 力学性能试验取样位置及试样制备](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=2687DA56E2AC937347FC99A8AA067CBA)
- [G228X1 · 金属材料 拉伸试验 第1部分:室温试验方法](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=199802936CD7F87F7E148344384BD6EE)
- [EN10204 · 金属产品检验文件的类型](https://webstore.ansi.org/standards/bsi/BSEN102042004)
- [G18253 · 钢及钢产品 检验文件的类型](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=75BDFF36F3E78F0AD38F6D9AD55D0240)
- [I10474 · 钢和钢产品检验文件](https://www.iso.org/standard/53736.html)
- [P295 · 批次隔离、返工与偏差放行](https://felixjiashengfu.github.io/metal-industry-atlas/#P295)
- [STDN · Structural steel sections and plates · EPD](https://steelconstruction.info/upload/Wiki-Files/6/64/Bauforumstahl_EPD_2018.pdf)
- [Q02 · 常规尺寸与壁厚](https://felixjiashengfu.github.io/metal-industry-atlas/#Q02)
