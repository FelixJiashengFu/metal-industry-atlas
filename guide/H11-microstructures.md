# H11 | 制造技术 | 从显微组织判断强度、韧性与成形性 | Microstructure, transformation and strengthening

同一牌号做成薄板、厚轴或焊接件会得到不同的组织，选材时要把热历程、变形历史和实际受力位置一起标明。

## 在显微照片上先找什么

看一张失效件金相图，先在零件轮廓上标出截面、表面、载荷方向和裂纹起点。沿轧向切能看出条带是否连续，横截面更容易看出夹杂在厚度上的聚集。先用低倍图找出变化区，再在异常区和同一零件的正常区用相同尺度比较。未浸蚀状态先记录孔洞、夹杂和石墨形态，显现组织后再比较晶界和相分布。保留制样前的原始断口，避免把磨抛拉出的孔误认为原有孔隙。[[MET]] [[Q12]] [[Q15]]

描述组织要分清三个层次。铁素体、奥氏体和渗碳体是不同的相。珠光体是铁素体与渗碳体共同组成的组织，片层间距会影响位错运动。带状分布、晶粒大小及取向又决定了局部变形是否集中。两块试样即使硬相面积分数接近，连续硬带和分散小岛对孔边拉伸的影响也会不同。[[FE]] [[M24]] [[EDGE]]

## 把工件冷却曲线放回相变图

平衡相图说明给定成分在充分接近平衡时允许出现哪些相。预测一根轴实际淬火后的组织，还要知道奥氏体化状态、晶粒大小和冷却过程。连续冷却转变图常记为 CCT，等温转变图常记为 TTT。前者适合对照连续降温的温度记录，后者描述到达某一温度并保持时的转变进程。图上的时间起算点和试样条件必须与所分析的过程相符。[[HT]] [[Q16]]

普通亚共析碳钢慢冷时，先析出铁素体，剩余奥氏体逐渐富碳，随后可形成珠光体。改变冷却路径，可能先发生贝氏体转变。仍未转变的奥氏体冷至马氏体起始温度以下，可通过无扩散切变形成马氏体。到室温仍可能保留部分奥氏体。马氏体中的高缺陷密度和过饱和碳使其具有高硬度，回火会改变碳的分布、析出物和残余应力。[[P206]] [[P207]]

将表面和心部两条曲线分别叠到匹配钢种的 CCT 图上。若心部在达到马氏体起始温度之前已形成较多铁素体和珠光体，提高表面硬度未必能补足心部承载能力。设计阶段应比较候选材料的淬透性和有效截面，试制时在最大截面做贯穿硬度分布。名义含碳量相近的 [[M06]] 与 [[M07]] 也应分别评估。

## 四种强化途径如何取舍

| 强化途径 | 组织如何变化 | 容易丢失的性能或状态 | 复核手段 |
|---|---|---|---|
| 细晶强化 | 更多晶界阻碍滑移，细化铁素体晶粒还可改善低温韧性 | 再加热会使局部晶粒长大 | 同时查粗晶区和冲击断口 |
| 固溶强化 | 溶质原子与位错相互作用 | 导电铜中的溶质会使电导下降 | 成分、导电率与拉伸配对 |
| 加工硬化 | 冷加工积累位错，继续滑移更困难 | 剩余成形余量降低，受热回复或再结晶后软化 | 比较加工前后屈服、伸长和方向性 |
| 析出强化 | 细小析出物迫使位错切过或绕过 | 长时受热使析出物粗化，强度可能回落 | 查时效记录、硬度及最终拉伸 |

同样追求导电与强度的平衡，冷作铜排可从截面和加工量入手，反复受热的电极则需比较铬锆铜的析出状态及受热后的软化行为。铝镁硅型材也能时效强化，但其材料状态与铜合金不能互套。[[M62]] [[M71]] [[M52]] [[Q48]] [[HTN]]

## 算例：晶粒减半，屈服能提高多少

对一组同成分、同组织类型、其他强化贡献近似不变的试样，假设拟合出 Hall–Petch 关系 σᵧ = σ₀ + k / √d，取演示系数 k = 0.50 MPa·m¹ᐟ²。若平均晶粒直径从 25 μm 降到 12.5 μm，先换算成米。两项的倒平方根分别为 200 和 282.8 m⁻¹ᐟ²，屈服增量约为 0.50 × 82.8 = 41.4 MPa。

这个增量只估算细晶贡献。若控轧同时改变了析出和相比例，就不能把实测屈服差全部归给晶粒。测量还要说明统计的是铁素体晶粒还是原奥氏体晶粒，混晶样品应报告分布及粗晶位置。[[P068]] [[I643]] [[G228X1]]

## 现场判例：拉伸合格，冲孔翻边却开裂

假设车架纵梁换用相同抗拉强度级别的新卷，裂纹只沿冲孔出口侧扩展。保留旧卷与新卷，分别用现行冲孔和精加工孔做交叉对照，固定取样方向、孔径和翻边几何。若两批精加工孔表现接近而新卷冲孔明显变差，优先查刃口、间隙、剪切硬化区和毛刺方向。若两种孔都变差，再查硬相连通性、带状偏析和夹杂。[[R090]] [[P121]] [[Q28]]

双相钢利用软基体与硬岛共同承载，含亚稳残余奥氏体的钢还可在变形中逐步形成马氏体，维持加工硬化。两者的均匀伸长、弯曲极限和切边扩张能力应分别评价。放行时保留量产边缘条件下的成形结果，并按约定位置和方向报告拉伸及必要的冲击试验。[[AH]] [[M25]] [[G2975]] [[G229]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [MET · ASM Handbook 9 · Metallography and Microstructures](https://dl.asminternational.org/handbooks/edited-volume/38/Metallography-and-Microstructures)
- [Q12 · 金相与晶粒度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q12)
- [Q15 · 扫描电镜与微区能谱](https://felixjiashengfu.github.io/metal-industry-atlas/#Q15)
- [FE · ASM Handbook 1 · Properties and Selection: Irons, Steels, and High-Performance Alloys](https://dl.asminternational.org/handbooks/edited-volume/16/Properties-and-Selection-Irons-Steels-and-High)
- [M24 · 双相钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M24)
- [EDGE · AHSS Edge Stretching Limits](https://ahssinsights.org/news/ahss-edge-stretching-limits/)
- [HT · ASM Handbook 4A · Steel Heat Treating Fundamentals and Processes](https://dl.asminternational.org/handbooks/edited-volume/18/Steel-Heat-Treating-Fundamentals-and-Processes)
- [Q16 · 相变与热分析](https://felixjiashengfu.github.io/metal-industry-atlas/#Q16)
- [P206 · 淬火](https://felixjiashengfu.github.io/metal-industry-atlas/#P206)
- [P207 · 回火与调质](https://felixjiashengfu.github.io/metal-industry-atlas/#P207)
- [M06 · 中碳机械用钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M06)
- [M07 · 合金调质钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M07)
- [M62 · 电解韧铜与无氧铜](https://felixjiashengfu.github.io/metal-industry-atlas/#M62)
- [M71 · 铬锆铜](https://felixjiashengfu.github.io/metal-industry-atlas/#M71)
- [M52 · 通用热处理铝合金](https://felixjiashengfu.github.io/metal-industry-atlas/#M52)
- [Q48 · 电导率、电阻率与接触电阻](https://felixjiashengfu.github.io/metal-industry-atlas/#Q48)
- [HTN · ASM Handbook 4E · Heat Treating of Nonferrous Alloys](https://dl.asminternational.org/handbooks/edited-volume/10/Heat-Treating-of-Nonferrous-Alloys)
- [P068 · 热机械控制轧制与冷却](https://felixjiashengfu.github.io/metal-industry-atlas/#P068)
- [I643 · 钢的显微表观晶粒度](https://www.iso.org/standard/82221.html)
- [G228X1 · 金属材料 拉伸试验 第1部分:室温试验方法](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=199802936CD7F87F7E148344384BD6EE)
- [R090 · 高强钢车架与纵梁](https://felixjiashengfu.github.io/metal-industry-atlas/#R090)
- [P121 · 孔翻边与扩孔](https://felixjiashengfu.github.io/metal-industry-atlas/#P121)
- [Q28 · 板料成形性与扩孔](https://felixjiashengfu.github.io/metal-industry-atlas/#Q28)
- [AH · AHSS Guidelines · Defining Steels](https://ahssinsights.org/metallurgy/defining-steels/)
- [M25 · 相变诱发塑性钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M25)
- [G2975 · 钢及钢产品 力学性能试验取样位置及试样制备](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=2687DA56E2AC937347FC99A8AA067CBA)
- [G229 · 金属材料 夏比摆锤冲击试验方法](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=4543A15DFB5A36C29DE387EEB62BFB8F)
