# H16 | 制造技术 | 切削与磨削：渗碳齿轮的层深和烧伤 | Cutting, grinding and surface integrity of carburized gears

渗碳齿轮交付前要同时回答三件事，齿形是否正确、最终工作面还剩多少有效硬化层、精磨有没有造成局部热损伤。

## 从齿坯开始安排加工基准

对带内孔的斜齿轮，先在图上标出装配轴线、定位端面、齿宽方向及左右齿面。锻坯经过适当的预备热处理后加工内孔和端面，以它们定位切齿。内孔圆度偏差、端面跳动和装夹间隙会改变切齿中心。热处理后若孔发生椭圆变形，应先评估修复基准所需的去除量，再用修复后的轴线测整圈齿面余量。[[R001]] [[P138]] [[P148]] [[Q04]]

滚齿适用于刀具能连续展成的外齿。内齿、邻近挡肩或退刀受限时，可评估插齿和强力刮齿。成形磨齿用修整出的砂轮轮廓形成齿槽，展成磨齿依靠工具与工件的相对运动生成齿面。比较节拍前先检查修形自由度、齿根接触、干涉、砂轮修整和测量程序能否覆盖图样要求。[[P149]] [[P152]] [[GEAR]]

## 切削参数先统一单位

以热前车削齿坯外圆为计算示例。假设工件直径 D 为 100 mm，选定的切削速度 v 为 150 m/min，每转进给 f 为 0.20 mm/r，则转速 n = 1000v / (πD) ≈ 477 r/min，轴向进给速度 fn ≈ 95.5 mm/min。若有效切削行程含切入切出共 60 mm，单次连续走刀约需 37.7 秒，未计加减速、装夹、换刀与测量。上述输入只演示换算，实际参数取决于材料状态、刀具和设备。[[CUT]] [[MACH]]

出现周期性波纹时，记录纹距与转速、进给、主轴或夹具转频的关系，比较支撑和刀具悬伸变化前后的振动。磨削时还要记录砂轮规格、实际直径、修整器状态、修整后累计去除量、主轴功率和冷却液到达接触区的情况。表面粗糙度平均值会掩盖局部划痕和波纹。[[Q06]] [[I21920]]

## 余量与有效硬化层如何联算

在渗碳钢齿轮上，碳浓度随深度改变，淬火与回火后形成硬度梯度。应分开规定表面硬度、心部硬度、有效硬化层深度及组织要求。以最终齿面为零点，明确齿宽位置、齿廓位置和测线方向。齿根弯曲危险区与节圆附近接触区承担的载荷不同，一条齿面测线不能代表两处。[[M08]] [[P218]] [[Q23]] [[I18203]]

在同一法向位置上，若热后、磨前有效层深估计为 1.08 mm，预计单面磨去 0.18 mm，且假设磨削不改变剩余硬度曲线，则成品估计还剩 0.90 mm。假设某齿偏心导致单面实际去掉 0.32 mm，该处就只剩约 0.76 mm。这里扣除的是沿该点表面法线去掉的金属厚度，径向进给量、双面齿厚变化和单面法向磨量不能混用。

## 截面硬度测线算例

假设本订单在指定齿面约定以 550 HV 1 为判定硬度，成品目标深度为 0.80 至 1.10 mm。以下为教学数据，截面已保护边缘并制备平整，试验力、压痕间距和重复测线按采用的方法执行。[[I6507]] [[Q22]]

| 距最终工作面法向距离 | 正常齿面 A | 余量偏大齿面 B |
|---|---|---|
| 0.60 mm | 660 HV 1 | 614 HV 1 |
| 0.80 mm | 590 HV 1 | 534 HV 1 |
| 1.00 mm | 510 HV 1 | 470 HV 1 |

若约定在相邻点间线性插值，A 为 0.80 + 0.20 × (590 − 550) / (590 − 510) = 0.90 mm。B 为 0.60 + 0.20 × (614 − 550) / (614 − 534) = 0.76 mm，低于示例下限。两处取平均会掩盖局部不足。若曲线反复穿越阈值，先查制样、测点、软带及组织，按采用方法重新布点和判定。

## 磨齿烧伤为什么有时变软，有时变硬

局部热输入使已回火的组织进一步回火时，可能出现软化和表面压应力损失。若局部重新奥氏体化并快速冷却，又可能形成高硬度的再淬硬层，其下仍有软化带。单个表面硬度读数可能同时漏掉两种风险。针对 12Cr2Ni4A 齿轮的成形磨削研究观察到回火型烧伤，径向磨削深度显著影响温升，齿廓不同位置的温度也有差异。试验中的参数组合不能移作其他砂轮和齿形的限值。[[BURN]]

处理批量异常时，按齿号和齿宽位置对齐磨前余量图、功率峰值及烧伤指示。经验证的表面浸蚀或巴克豪森噪声检测可用于筛查，后者须用匹配材质、组织和几何的对照件建立判读依据。对疑点和正常区成对取样，复核微硬度、金相和残余应力，另用磁粉检查适用的表面裂纹。[[Q12]] [[Q14]] [[Q33]]

返磨前重新核算剩余齿厚、层深和修形余量。最终记录左右齿面的齿廓、螺旋线、齿距偏差、烧伤检查与最薄层位置。几何偏差等级只能回答齿面制造精度，噪声和寿命还需要相应的啮合、载荷谱与耐久验证。[[Q52]] [[I1328]] [[Q25]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [R001 · 渗碳磨齿斜齿轮](https://felixjiashengfu.github.io/metal-industry-atlas/#R001)
- [P138 · 外圆、端面与内孔车削](https://felixjiashengfu.github.io/metal-industry-atlas/#P138)
- [P148 · 滚齿](https://felixjiashengfu.github.io/metal-industry-atlas/#P148)
- [Q04 · 圆度、圆柱度与跳动](https://felixjiashengfu.github.io/metal-industry-atlas/#Q04)
- [P149 · 插齿与强力刮齿](https://felixjiashengfu.github.io/metal-industry-atlas/#P149)
- [P152 · 成形磨齿与展成磨齿](https://felixjiashengfu.github.io/metal-industry-atlas/#P152)
- [GEAR · Grinding Guidelines for Superior Surfaces](https://gearsolutions.com/features/grinding-guidelines-for-superior-surfaces/)
- [CUT · Formulas and definitions for turning · Metric](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-turning-metric-enu.pdf)
- [MACH · ASM Handbook 16 · Machining](https://dl.asminternational.org/handbooks/edited-volume/33/Machining)
- [Q06 · 表面粗糙度与纹理](https://felixjiashengfu.github.io/metal-industry-atlas/#Q06)
- [I21920 · 轮廓法表面结构参数](https://www.iso.org/standard/72226.html)
- [M08 · 渗碳齿轮钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M08)
- [P218 · 气体渗碳、低压渗碳与淬火](https://felixjiashengfu.github.io/metal-industry-atlas/#P218)
- [Q23 · 硬化层、化合物层与脱碳](https://felixjiashengfu.github.io/metal-industry-atlas/#Q23)
- [I18203 · 钢表面硬化层厚度](https://www.iso.org/standard/89021.html)
- [I6507 · 维氏硬度](https://www.iso.org/standard/83898.html)
- [Q22 · 维氏与显微硬度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q22)
- [BURN · Towards Understanding Subsurface Characteristics in Burn Process of Gear Profile Grinding](https://www.mdpi.com/1996-1944/16/6/2493)
- [Q12 · 金相与晶粒度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q12)
- [Q14 · X 射线衍射与残余应力](https://felixjiashengfu.github.io/metal-industry-atlas/#Q14)
- [Q33 · 磁粉检测](https://felixjiashengfu.github.io/metal-industry-atlas/#Q33)
- [Q52 · 齿轮几何与啮合](https://felixjiashengfu.github.io/metal-industry-atlas/#Q52)
- [I1328 · 圆柱齿轮齿面偏差分类](https://www.iso.org/standard/45309.html)
- [Q25 · 疲劳与裂纹扩展](https://felixjiashengfu.github.io/metal-industry-atlas/#Q25)
