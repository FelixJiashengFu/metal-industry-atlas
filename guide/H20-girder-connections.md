# H20 | 制造技术 | 焊接梁制造与高强度螺栓拼接验收 | Welded girder fabrication and structural bolting inspection

以工厂组焊、现场螺栓拼接的钢梁为例，把焊接收缩、孔群偏差、摩擦面状态和连接副预紧记录对应到具体节点。

## 从拼接节点反推工厂工序

先在构件图标出梁号、上下翼缘、起拱方向、现场拼接线、腹板加劲肋和安装基准。由设计文件确认翼缘与腹板分别承担的内力、接头类型、孔型及允许的安装调整。若热轧型钢已满足截面与供货条件，可减少纵向焊接。变截面梁或厚翼缘构件则常需要组焊。[[R018]] [[R029]] [[FAB]]

加拿大建筑钢结构项目可从合同采用的 CSA S16 和 W59 核对设计、制造与检验分工，再核实钢熔焊企业认证。美国项目若指定 AWS D1.1 和 RCSC 高强螺栓连接规范，应分别按对应版次执行。桥梁、抗震体系或受疲劳荷载的细节还可能有专门要求。以下连接分类和方法以 RCSC 2020 为阅读示例。[[CSAS16]] [[W59]] [[W471]] [[AWS11]] [[RC]]

## 焊接梁的四个测量时点

| 阶段 | 必须保留的坐标或记录 | 发现偏差时查什么 |
|---|---|---|
| 钢板下料后 | 炉批和板号、端部基准、坡口及切割直线度 | 排版方向、切割热变形、初始板形 |
| 组对定位后 | 腹板偏心、翼缘垂直度、根部间隙、预置拱度 | 定位基准、夹具状态、定位焊和装配拘束 |
| 焊后冷却并解除夹具后 | 梁长、侧弯、扭转、起拱和端面转角 | 两侧焊接收缩差、热输入、焊序及支承 |
| 制孔与试拼后 | 孔群相对拼接基准的位置、端距、拼板贴合 | 基准转移、孔距累计偏差、现场装配顺序 |

腹板与翼缘的长纵缝适合评估埋弧焊，焊序需兼顾两侧收缩、焊接位置和翻身条件。过度拘束可以暂时压住变形，却可能增加残余应力。厚翼缘承受焊接收缩引起的厚向拉应力时，还要核查母材分层、厚向性能及接头细节对层状撕裂的影响。[[P172]] [[DIST]] [[LAM]] [[Q34]]

起拱实测应注明支点位置、构件姿态、自重和温度。假设两端相对计划基准分别高 2 mm、低 4 mm，跨中实测高 17 mm。两端连线在跨中的标高为 (2 − 4) / 2 = −1 mm，跨中相对该弦线的拱度为 18 mm。报告还应给出中间测站的曲线，避免单个跨中数值掩盖局部折弯。[[Q03]] [[P075]]

## 接头采用哪种预紧和传力方式

贴紧型连接要求板件达到规范定义的贴合状态。预拉力型连接另有螺栓预拉力要求。抗滑移型连接还要依靠规定的接触面条件和夹紧力，在指定荷载水平下限制相对滑移。螺栓经过预紧，不代表接头已经满足抗滑移设计。抗滑移验算之外，还要按适用要求复核剪切、孔壁承压和受拉等极限状态。[[P190]] [[RC]]

孔型、长圆孔方向、垫板、填板和孔边距应与批准图样一致。试拼时局部孔群错位，先用同一坐标系分别测梁端和拼板，区分整体平移、转角和孔距误差。未经批准扩孔可能改变有效截面、滑移条件与垫圈覆盖范围，应由设计责任方确认处置方案。

## 两种摩擦，影响完全不同

**第一种发生在螺纹和螺母或螺栓头支承面。** 以近似关系 T = KFd 说明敏感性，T 为扭矩，F 为轴向夹紧力，d 为公称直径，K 为综合扭矩系数。假设相同直径与相同扭矩下，连接副状态变化使 K 从 0.18 升到 0.22，估算夹紧力比为 0.18 / 0.22 ≈ 0.818，即减少约 18%。这些是假设数值，K 也不能当作板间抗滑移系数。[[I16047]] [[Q27]]

**第二种发生在拼接钢板的接触面。** 抗滑移型接头需核对设计要求的摩擦面等级和实际表面处理。采用涂层时，应核对获验证的涂层体系、基层处理、干膜厚度和贴合前固化条件。若设计要求特定无涂层接触面，涂装前就应遮蔽，并在组装封闭前检查飞漆、油污及现场修补痕迹。[[P228]] [[P247]] [[Q43]] [[RC]]

## 验收证据要跟着安装方法走

收货时把螺栓、螺母和垫圈的标记、批次、等级、长度、涂层及润滑状态与采购文件对应。安装前的验证需代表实际连接副组合、状态、工具与施工方法。若换批、受潮、污染或润滑条件变化，先核查原验证是否仍有代表性。[[R103]] [[F3125]]

| 采用的方法 | 检查记录应能证明什么 |
|---|---|
| 螺母转角法 | 起始贴紧状态、相对位置标记、转动件和规定转角 |
| 标定扳手法 | 实际批次的安装前验证、工具标定及施工时有效状态 |
| 扭剪型连接副 | 贴紧阶段尾端完整，随后按规定顺序完成终拧和尾端脱落 |
| 直接张力指示器 | 安装方向、初始间隙及终拧后的规定量规检查 |

仅凭一张断尾照片无法证明整组螺栓曾按要求贴紧。发现记录缺失时，先按节点编号、连接副批次、班组和工具划出受影响范围，由项目责任方按采用规范安排检查或更换。事后随意测一个启动力矩，无法还原安装时的轴力。最终交付应能从每个节点反查焊缝检测、孔群实测、隐蔽摩擦面、连接副证明、安装验证与偏差处置。[[RC]] [[Q01]] [[P295]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [R018 · 热轧 H 型钢与槽角钢](https://felixjiashengfu.github.io/metal-industry-atlas/#R018)
- [R029 · 焊接 H 型钢与变截面梁](https://felixjiashengfu.github.io/metal-industry-atlas/#R029)
- [FAB · Fabrication](https://steelconstruction.info/topics/fabrication/)
- [CSAS16 · 钢结构设计与施工](https://webstore.ansi.org/standards/csa/CSAS162024)
- [W59 · 钢结构焊接施工](https://webstore.ansi.org/standards/csa/CSAW592024)
- [W471 · 钢熔焊企业认证](https://www.cwbgroup.org/services/certification/company-certification/csa-w471-fusion-welding-of-steel)
- [AWS11 · 钢结构焊接规范](https://www.aws.org/standards-and-publications/codes-and-standards/d1-1/)
- [RC · Specification for Structural Joints Using High-Strength Bolts · 2020](https://boltcouncil.org/files/2020RCSCSpecification.pdf)
- [P172 · 埋弧焊](https://felixjiashengfu.github.io/metal-industry-atlas/#P172)
- [DIST · Distortion control by fabrication techniques](https://www.twi-global.com/technical-knowledge/job-knowledge/distortion-control-prevention-by-fabrication-techniques-036)
- [LAM · Lamellar tearing](https://www.twi-global.com/pdfs/files-public/bplamtear.pdf)
- [Q34 · 常规超声探伤与测厚](https://felixjiashengfu.github.io/metal-industry-atlas/#Q34)
- [Q03 · 三坐标与三维光学扫描](https://felixjiashengfu.github.io/metal-industry-atlas/#Q03)
- [P075 · 辊式与拉伸矫直](https://felixjiashengfu.github.io/metal-industry-atlas/#P075)
- [P190 · 螺栓预紧连接](https://felixjiashengfu.github.io/metal-industry-atlas/#P190)
- [I16047 · 紧固件扭矩与夹紧力试验](https://www.iso.org/standard/27788.html)
- [Q27 · 紧固件保证载荷与扭矩轴力](https://felixjiashengfu.github.io/metal-industry-atlas/#Q27)
- [P228 · 喷砂、抛丸与扫砂](https://felixjiashengfu.github.io/metal-industry-atlas/#P228)
- [P247 · 液体涂装](https://felixjiashengfu.github.io/metal-industry-atlas/#P247)
- [Q43 · 镀层和干膜测厚](https://felixjiashengfu.github.io/metal-industry-atlas/#Q43)
- [R103 · 结构用高强螺栓套件](https://felixjiashengfu.github.io/metal-industry-atlas/#R103)
- [F3125 · 高强结构螺栓和组件](https://store.astm.org/f3125_f3125m-26.html)
- [Q01 · 材证、标识与批次核对](https://felixjiashengfu.github.io/metal-industry-atlas/#Q01)
- [P295 · 批次隔离、返工与偏差放行](https://felixjiashengfu.github.io/metal-industry-atlas/#P295)
