# H19 | 制造技术 | 焊接工艺评定、作业文件与无损检测 | Welding procedure qualification and nondestructive testing

以一条全熔透钢板对接焊缝为例，从图样要求一路核对到工艺评定、人员资格、焊缝实测覆盖和返修复验。

## 一条焊缝对应哪些文件

假设梁翼缘对接焊缝编号为 W-17，母材为低合金结构钢，板厚 20 mm，焊缝长 600 mm，采用双面施焊。先确定工程采用的建造规范、版次、补充技术条件和图样，再查接头形式、受力类别、冲击要求、加工余量及检验时点。这里的尺寸只服务于记录示例，不能推导通用坡口或焊接参数。[[M02]] [[R029]] [[P167]]

| 文件或资格 | 它要回答的问题 | 审核时应当找到的内容 |
|---|---|---|
| 初步焊接工艺规程 pWPS | 拟用什么工艺制备评定试件 | 母材组合、接头详图、方法、顺序、焊材与热过程 |
| 焊接工艺评定记录 WPQR 或 PQR | 试件实际怎样焊成，试验证明了什么 | 实测参数、试件位置、试验结果、评定依据及适用范围 |
| 生产焊接工艺规程 WPS | 这条焊缝允许怎样制造 | 批准版本、适用接头、各焊道工艺范围与层间要求 |
| 焊工或操作人员资格 | 指定人员能否执行所分配的操作 | 方法、产品形式、位置、适用范围及持续有效记录 |
| 检验与试验计划 | 谁在什么阶段依据何种规则放行 | 停检点、方法、比例、验收文件、报告和复验规则 |

不同规范使用的文件名称和认可程序有差异。以 ISO 15614-1 的工艺试验路线为例，两个评定级别的检验范围和资格覆盖不同。该标准规定的第 2 级试验要求较多、覆盖范围较严，合同与应用标准均未指定级别时按其第 2 级要求执行。采用其他建造规范的预认可接头时，须单独核对允许条件，不能直接套用这一分级。[[WPS]] [[I15614]] [[I9606]]

## 判断一份旧评定能否支持新订单

建立三栏对照表，左栏填 W-17 的实际要求，中栏填旧评定所允许的范围，右栏逐项写出覆盖依据。母材要核牌号和分组，厚度要区分母材厚度与各焊接方法的熔敷厚度。若根部采用一种方法、填充和盖面使用另一种，还要分别核对工艺与人员资格。[[P170]] [[P169]]

继续比较焊接位置、衬垫、背面处理、保护气体、焊材分类、预热、层间温度、热输入和焊后热处理。新增低温冲击要求时应核查原试件的试验温度、缺口位置和试验覆盖。若某项超出批准范围，先确认能否使用其他有效评定，或按规范补充试验或重新评定。把生产文件中的允许值改宽不会扩大原有评定范围。[[I3834]] [[Q19]] [[P211]]

工艺试验中的宏观截面可检查根部熔透、侧壁熔合和焊道分布。横向拉伸、弯曲、冲击及硬度分别考察不同属性，按实际适用要求组合。硬度测线要跨过焊缝、热影响区和母材，窄硬化带可能落在两个压痕之间。[[Q17]] [[Q18]] [[I9015]]

## 检测方法要与缺欠方向匹配

| 待查部位 | 优先考虑 | 需要补证的盲区 |
|---|---|---|
| 组对、根部及可见焊趾 | 焊前、焊中、焊后目视和量规 | 封闭后无法补看的根部要预留停检点 |
| 铁磁性钢焊趾裂纹 | 磁粉检测，核对磁化方向 | 涂层、几何突变与单一磁场方向影响显示 |
| 非多孔表面的开口缺欠 | 渗透检测 | 闭合或埋藏缺欠、粗糙表面残留 |
| 侧壁未熔合 | 结合坡口图确定超声声束方向和扫查面 | 近表面、端部及加劲板遮挡区 |
| 体积型气孔和夹渣 | 适用时采用射线检测 | 厚度重叠和取向不利的细薄平面缺欠 |

检测技术等级、焊缝缺欠质量等级和某一检测方法的验收等级须分别列明。举例说，图样给出 ISO 5817 质量等级后，仍需依据适用文件确定超声或射线的技术和验收规则。人员证书也要核到方法与工业门类。[[I17635]] [[I5817]] [[I17637]] [[I17640]] [[I17636]] [[I9712]]

## 覆盖算例：报告写全长，实际还缺多少

假设 W-17 要求全长超声检测。沿焊缝由左至右建立坐标，第一面已验证可覆盖 20 至 420 mm，第二面覆盖 350 至 580 mm。两段重叠 70 mm，有效长度为 400 + 230 − 70 = 560 mm，占 93.3%。两端各缺 20 mm。即使长度覆盖补足，还要检查坡口两侧和全厚度是否达到要求。[[Q34]] [[Q35]] [[UT]]

若在坐标 385 mm 出现指向坡口侧壁的反射，先核对声程、几何回波和校准，再由合格人员按批准程序从其他方向复核。对超标指示记录深度、长度、位置和处置依据。端部未覆盖段另行安排经认可的补充检测，不能把已扫部位未发现超标指示写成整条焊缝合格。[[WF]]

返修记录应保留原指示、清除范围、清除后确认、返修工艺和复检报告。对有氢致延迟开裂风险的接头，最终检验时间按适用规范和工艺确定。加拿大钢结构项目还应分别核实制造企业的认证范围和施工检验要求，铝结构另查相应体系。[[HCR]] [[W471]] [[W59]] [[W472]] [[W592]] [[CERT]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [M02 · 低合金高强结构钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M02)
- [R029 · 焊接 H 型钢与变截面梁](https://felixjiashengfu.github.io/metal-industry-atlas/#R029)
- [P167 · 焊接工艺评定与组对](https://felixjiashengfu.github.io/metal-industry-atlas/#P167)
- [WPS · Welder and weld procedure approval](https://www.twi-global.com/technical-knowledge/faqs/faq-what-are-the-differences-between-welder-approval-and-weld-procedure-approval)
- [I15614 · 焊接工艺试验 第1部分](https://www.iso.org/standard/51792.html)
- [I9606 · 钢熔焊焊工资格考试](https://www.iso.org/standard/54936.html)
- [P170 · 钨极惰性气体保护焊](https://felixjiashengfu.github.io/metal-industry-atlas/#P170)
- [P169 · 熔化极气体保护焊](https://felixjiashengfu.github.io/metal-industry-atlas/#P169)
- [I3834 · 金属熔焊完整质量要求](https://www.iso.org/standard/81651.html)
- [Q19 · 夏比摆锤冲击](https://felixjiashengfu.github.io/metal-industry-atlas/#Q19)
- [P211 · 去应力与焊后热处理](https://felixjiashengfu.github.io/metal-industry-atlas/#P211)
- [Q17 · 室温拉伸](https://felixjiashengfu.github.io/metal-industry-atlas/#Q17)
- [Q18 · 弯曲、压扁、扩口与反弯](https://felixjiashengfu.github.io/metal-industry-atlas/#Q18)
- [I9015 · 电弧焊接头硬度试验](https://www.iso.org/standard/32821.html)
- [I17635 · 金属材料焊缝无损检测通则](https://www.iso.org/standard/85705.html)
- [I5817 · 熔焊接头缺欠质量等级](https://www.iso.org/standard/80209.html)
- [I17637 · 熔焊接头目视检测](https://www.iso.org/standard/67259.html)
- [I17640 · 焊缝超声检测技术、等级和评定](https://www.iso.org/standard/75737.html)
- [I17636 · 金属焊缝数字射线检测](https://www.iso.org/standard/78320.html)
- [I9712 · 无损检测人员资格鉴定与认证](https://www.iso.org/standard/75614.html)
- [Q34 · 常规超声探伤与测厚](https://felixjiashengfu.github.io/metal-industry-atlas/#Q34)
- [Q35 · 相控阵超声与衍射时差法](https://felixjiashengfu.github.io/metal-industry-atlas/#Q35)
- [UT · Ultrasonic testing · PAUT, TOFD](https://www.asnt.org/what-is-nondestructive-testing/methods/ultrasonic-testing)
- [WF · Lack of sidewall and inter-run fusion](https://www.twi-global.com/technical-knowledge/job-knowledge/weld-defects-imperfections-in-welds-lack-of-sidewall-and-inter-run-fusion-041)
- [HCR · Hydrogen cracks in steels · Identification](https://www.twi-global.com/technical-knowledge/job-knowledge/defects-hydrogen-cracks-in-steels-identification-045?vAction=swpTextOnly)
- [W471 · 钢熔焊企业认证](https://www.cwbgroup.org/services/certification/company-certification/csa-w471-fusion-welding-of-steel)
- [W59 · 钢结构焊接施工](https://webstore.ansi.org/standards/csa/CSAW592024)
- [W472 · 铝熔焊企业认证](https://www.cwbgroup.org/services/certification/company-certification/csa-w472-fusion-welding-of-aluminum)
- [W592 · 铝结构焊接施工](https://webstore.ansi.org/standards/csa/csaw592024-2524362)
- [CERT · Validating certification](https://www.cwbgroup.org/services/public-safety/validating-certification)
