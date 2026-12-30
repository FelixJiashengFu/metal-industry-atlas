# H27 | 现场与安全 | 再制造、剩余截面与寿命决策 | Remanufacturing, remaining section and service life

一根磨损轴颈能否再用，取决于损伤能否查清、剩余基体能否承载、修复层能否可靠工作，以及原来的失效原因是否已消除。

## 拆解前先保留会消失的证据

接收返厂件时记录设备号、零件序列号、原始图样、材料和热处理状态，查明运行时间、启停次数、负载变化、异常振动、温升、润滑与历次修复。核对零件是否已经安全退役、解除危险能量并完成残余介质处置。旧管段和封闭容器尤其要先取得可拆解、可清理的确认。[[P265]] [[LOCK]] [[R168]]

在清洗、喷砂或车削前拍摄整体安装关系，标明轴向、旋转方向、载荷区、密封侧和配合件位置。分别封存有代表性的润滑剂、磨屑和脱落物，保护断口及相对的断裂面。若把所有零件混在一起清洁，可能再也无法判断磨粒来自轴承、外界污染还是原有涂层。[[FAIL]] [[SKF]]

| 现场线索 | 竞争性解释 | 有助于区分的证据 |
|---|---|---|
| 轴颈一侧磨损明显 | 偏载、不同轴、轴承座变形或局部润滑不足 | 对侧接触痕、轴线和座孔测量、载荷方向 |
| 表面平行犁沟 | 外来颗粒、硬质脱落物或安装划伤 | 磨屑与沟槽成分、过滤记录、装配痕迹 |
| 局部片状剥落 | 接触疲劳、原喷层脱粘或基体裂纹 | 起裂位置、断口、层间截面和旧工艺记录 |
| 周期性振动升高 | 不平衡、弯轴、松动或轴承损伤 | 转速关联、相位、跳动和支承状态 |

损伤形貌用于提出假设。轴承外圈的剥落可能是最终损伤，最先发生的事件却可能是密封失效引入磨粒。处置单要把起始原因、损伤扩展机制和最终停机表现分开填写，明确哪些已有证据，哪些尚需拆检或试验。[[TRIB]] [[Q15]] [[Q53]]

## 清除损伤以后还剩多少基材

以两端中心或设计指定的基准建立轴向和周向坐标。在多个截面和角度测量直径、圆度、跳动和最深伤痕。记录清理前、清除旧层后、去除不合格材料后及终加工后的尺寸。局部深沟即使只占很短一段，也应单独核算，不能用全长平均直径掩盖。[[Q04]] [[R125]]

**教学算例。** 一根原直径 80 mm 的实心圆轴，去除损伤后某一整周截面的基体直径为 76 mm。若要恢复到 80 mm，最终单边补层厚度为 (80 − 76) / 2 = 2 mm，实际沉积还需考虑后续加工余量。这个几何结果不证明某一喷涂工艺适合这样的层厚。

假设弯矩不变、截面为完整光滑圆形、材料处于线弹性范围，且不计补层承载。圆轴抗弯截面系数为 πd³ / 32，故该处基体名义弯曲应力变成原来的 (80 / 76)³ ≈ 1.166 倍，增加约 16.6%。若还有键槽、轴肩、腐蚀坑、裂纹或偏心，必须另行评估局部应力、疲劳及断裂风险。不能用这个比例直接估算剩余年限。[[FRAC]] [[Q24]] [[Q25]]

## 如何在修磨、补层、换套和更换之间选择

| 候选路线 | 适用前提 | 再鉴定重点 |
|---|---|---|
| 修磨到批准的下一级尺寸 | 仍有足够工作层和配套件，设计允许减径 | 配合、圆角、最低剩余硬化层和磨削损伤 |
| 热喷涂恢复工作面 | 基材独立承载能力足够，界面和层厚可验证 | 表面准备、见证件结合性能、孔隙、边缘及磨后层厚 |
| 激光熔覆或堆焊 | 允许局部熔化，材料相容且热影响可接受 | 首层稀释、热影响区、裂纹、层间熔合与变形 |
| 更换轴套或单独部件 | 原结构允许配合和载荷路径变化 | 套筒防转、装配应力、同轴度、拆卸与密封 |
| 整件更新或退役 | 无法可靠清除损伤或证明剩余承载能力 | 防止旧件误回流，保留停用和材料去向记录 |

热喷涂和熔覆的界面形成方式不同，工艺评定和试样不能直接通用。见证件要能代表实际基材、表面准备、热历史和几何条件。对复合轧辊还需根据历次修磨记录及工作层分布确认最薄处，查明与芯部结合情况。[[SPRAY]] [[TSA]] [[P255]] [[P261]] [[P262]] [[R057]] [[R198]]

## 放行条件和下一次复查一起确定

清除损伤后先对基材复检，再决定是否允许覆盖。铁磁材料表面可评估磁粉法，非多孔表面开口缺欠可评估渗透法，较深部位按几何与材料验证超声检测能力。粗糙喷层、复杂曲面和薄界面会影响检测结果，报告应注明盲区及无法充分验证的区域。[[ND]] [[Q32]] [[Q33]] [[Q34]]

终加工后复查配合、表面纹理、跳动、硬度及有效层厚。旋转部件按适用要求验证平衡、振动和温升，建立可重复比较的初始记录。若原失效涉及偏载或污染，还要验证支承找正、密封和润滑系统的整改效果。[[Q06]] [[Q23]] [[Q29]] [[I21940]]

剩余寿命判断应列明允许载荷、转速和环境，记录已知循环历史、未确定的损伤和检测能力。由设计责任方或适用规范确定复查时点、触发提前检查的异常及停用条件。缺少关键历史或承载证据时，不承诺恢复原设计寿命。每次再制造都沿用原件身份，并新增修复批次和批准记录。[[P295]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [P265 · 修复前鉴定与再制造放行](https://felixjiashengfu.github.io/metal-industry-atlas/#P265)
- [LOCK · Control of hazardous energy](https://www.osha.gov/control-hazardous-energy)
- [R168 · 旧钢管评估与钢材循环](https://felixjiashengfu.github.io/metal-industry-atlas/#R168)
- [FAIL · ASM Handbook 11 · Failure Analysis and Prevention](https://dl.asminternational.org/handbooks/edited-volume/139/Failure-Analysis-and-Prevention)
- [SKF · Bearing damage analysis · ISO 15243](https://evolution.skf.com/bearing-damage-analysis-iso-15243-is-here-to-help-you/)
- [TRIB · ASM Handbook 18 · Friction, Lubrication, and Wear Technology](https://dl.asminternational.org/handbooks/edited-volume/50/Friction-Lubrication-and-Wear-Technology)
- [Q15 · 扫描电镜与微区能谱](https://felixjiashengfu.github.io/metal-industry-atlas/#Q15)
- [Q53 · 动平衡与振动诊断](https://felixjiashengfu.github.io/metal-industry-atlas/#Q53)
- [Q04 · 圆度、圆柱度与跳动](https://felixjiashengfu.github.io/metal-industry-atlas/#Q04)
- [R125 · 轴颈修复与耐磨辊再生](https://felixjiashengfu.github.io/metal-industry-atlas/#R125)
- [FRAC · ASM Handbook 19 · Fatigue and Fracture](https://dl.asminternational.org/handbooks/edited-volume/34/Fatigue-and-Fracture)
- [Q24 · 断裂韧度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q24)
- [Q25 · 疲劳与裂纹扩展](https://felixjiashengfu.github.io/metal-industry-atlas/#Q25)
- [SPRAY · Differences between thermal spray processes](https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-the-difference-between-the-thermal-spray-processes)
- [TSA · Thermal spray processes and application examples](https://dl.asminternational.org/technical-books/edited-volume/181/chapter/3673014/Thermal-Spray-Processes-and-Application-Examples)
- [P255 · 超音速火焰喷涂](https://felixjiashengfu.github.io/metal-industry-atlas/#P255)
- [P261 · 激光熔覆](https://felixjiashengfu.github.io/metal-industry-atlas/#P261)
- [P262 · 堆焊与耐蚀覆焊](https://felixjiashengfu.github.io/metal-industry-atlas/#P262)
- [R057 · 轧机工作辊与再制造辊](https://felixjiashengfu.github.io/metal-industry-atlas/#R057)
- [R198 · 高价值辊面激光再制造](https://felixjiashengfu.github.io/metal-industry-atlas/#R198)
- [ND · ASM Handbook 17 · Nondestructive Evaluation of Materials](https://dl.asminternational.org/handbooks/edited-volume/55/Nondestructive-Evaluation-of-Materials)
- [Q32 · 液体渗透检测](https://felixjiashengfu.github.io/metal-industry-atlas/#Q32)
- [Q33 · 磁粉检测](https://felixjiashengfu.github.io/metal-industry-atlas/#Q33)
- [Q34 · 常规超声探伤与测厚](https://felixjiashengfu.github.io/metal-industry-atlas/#Q34)
- [Q06 · 表面粗糙度与纹理](https://felixjiashengfu.github.io/metal-industry-atlas/#Q06)
- [Q23 · 硬化层、化合物层与脱碳](https://felixjiashengfu.github.io/metal-industry-atlas/#Q23)
- [Q29 · 摩擦、磨耗与咬合](https://felixjiashengfu.github.io/metal-industry-atlas/#Q29)
- [I21940 · 具有刚性特性的转子平衡](https://www.iso.org/standard/54074.html)
- [P295 · 批次隔离、返工与偏差放行](https://felixjiashengfu.github.io/metal-industry-atlas/#P295)
