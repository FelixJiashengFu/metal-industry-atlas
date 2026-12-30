# H17 | 制造技术 | 热处理路线选择与整炉质量控制 | Heat treatment selection and load qualification

一张合格的炉温曲线只能说明测点经历了怎样的热过程，成品放行还需要最不利截面的性能、尺寸和表面状态证据。

## 从零件截面提出热处理要求

先把零件分成承受整体弯扭的心部、抵抗接触磨损的表面、最薄的棱边与最厚的过渡区。分别标注这些位置需要的性能、允许变形、后续加工量，以及将来是否还要焊接、钎焊或烘烤。材料订单应同时确认牌号、原始状态、截面尺寸和必要的淬透性资料。[[G3077]] [[Q01]] [[HT]]

| 设计问题 | 可比较的路线 | 决定取舍的检查 |
|---|---|---|
| 毛坯偏硬、切削不稳 | 完全退火、正火，适用的高碳钢可球化退火 | 碳化物分布、硬度均匀性、后续奥氏体化响应 |
| 轴类需要整体强韧性 | 合金钢淬火加高温回火 | 最大截面心部组织、拉伸、冲击和轴线变形 |
| 低碳合金钢需较深耐磨层 | 渗碳后淬火、回火 | 最终表面硬度、有效层深、心部及磨后损伤 |
| 中碳钢只需局部耐磨 | 感应加热并淬硬目标区 | 硬化图形、起止过渡带、圆角、裂纹和未硬化区 |
| 精密件要求表面硬、尺寸变化小 | 预调质后渗氮 | 基体抗回火能力、氮化硬度层深、化合物层与尺寸增长 |

感应淬火利用基体原有的含碳量形成局部硬化层。渗碳先改变表层碳分布，随后通过淬火建立硬度。渗氮则利用氮扩散和合金氮化物等提高表层硬度，通常不再进行淬火。三者的深度判据不同，图样只写“硬层 1 mm”会导致供需双方采用不同的方法验收。[[P223]] [[CASE]] [[NIT]] [[I18203]]

## 装炉前确定什么代表最慢和最快位置

同一炉中，厚件中心升温慢，薄边和直接迎风位置可能先达到目标。炉控热电偶显示的温度与工件内部温度存在滞后。工艺评定应覆盖允许的装载质量、层数、间距、料筐和遮挡方式。在有代表性的装载中记录厚薄截面及不同炉位的响应，确认生产时应采用的计时依据和超限处置。[[P206]] [[P207]]

**计时算例。** 假设已批准的工艺以所有指定工件测点进入规定温度带后开始保温。炉温显示在第 18 分钟进入温度带，最慢工件测点在第 31 分钟才进入。若第 61 分钟结束且期间没有测点越界，则按工件计算有效保温为 30 分钟，按炉温计算会多计 13 分钟。这里仅演示时间定义，不能用来指定任何钢种的保温制度。

冷却也要留下独立记录。包括从出炉到进入冷却阶段的时间、介质状态、循环与装夹方向，气淬另核压力及气流分布。相同设备设定下，叠放、盲孔滞留和工件相互遮挡会造成局部冷却差异。事后只查最高炉温，很容易漏掉产生软点或弯曲的原因。[[P216]] [[HTF]]

## 轴类试制：表面硬度接近，心部性能差异大

假设两炉阶梯轴表面均在图样范围内，但第二炉最大轴肩附近的心部冲击结果偏低。先核对钢材炉号、取样方向、缺口方向、试验温度和试样尺寸。把各轴的原始材料炉号与热处理炉次交叉排列，避免把同一钢材批次引起的差异误判成设备故障。[[R002]] [[G2975]] [[G229]]

1. 沿最大直径的表层、半径中点和心部做硬度与金相配对。若心部出现较多先共析铁素体或珠光体，先核淬透性、有效截面及冷却历史。[[Q12]] [[Q22]]
2. 若表心硬度相近而韧性仍差，比较原奥氏体晶粒、夹杂、偏析和回火记录，再结合断口确定裂纹起源。硬度不能单独推算冲击吸收能量。[[I643]] [[Q13]] [[Q19]]
3. 将轴线变形、轴肩裂纹与装炉朝向逐件对应。发生裂纹的零件单独隔离，补回火无法消除已有裂纹。复热前还需评估晶粒长大、脱碳、尺寸余量和合同限制。[[Q33]] [[P295]]

## 铝型材实例：同一成分为什么会有不同强度

铝镁硅合金通过固溶、淬冷保留过饱和固溶体，再依靠自然或人工时效形成强化析出物。T5 与高温成形后的冷却及人工时效相联系，T6 表示固溶热处理后人工时效。能否利用挤压余热满足相应的固溶要求，要核实适用规范和全过程记录。[[P213]] [[P214]] [[HTN]]

Hydro 依据 EN 755-2:2016 列出的 EN AW-6063 挤压型材样本中，壁厚不超过 10 mm 时，T5 的规定塑性延伸强度 Rp0.2 下限为 130 MPa，T6 为 170 MPa。壁厚大于 10 mm 且不超过 25 mm 时，T6 的对应值为 160 MPa。同一截面跨多个壁厚档时还须读取样本脚注。表中典型硬度不能替代拉伸验收值。[[AL6]] [[N051]] [[N055]] [[N057]]

若时效后硬度偏低，先对照挤压出口、淬冷、等待时间与时效炉装载，再按厚薄壁分区取样。淬冷阶段已析出粗大颗粒、时效不足和过时效都可能出现低硬度，追加时效的结果却不相同。可用硬度和电导率做同合金同状态的对照筛查，最终按实际产品标准核验拉伸、尺寸和外观。[[M53]] [[Q48]] [[Q17]] [[G6892]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [G3077 · 合金结构钢](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=78606D953D9BCAE203395F3FDF2991C6)
- [Q01 · 材证、标识与批次核对](https://felixjiashengfu.github.io/metal-industry-atlas/#Q01)
- [HT · ASM Handbook 4A · Steel Heat Treating Fundamentals and Processes](https://dl.asminternational.org/handbooks/edited-volume/18/Steel-Heat-Treating-Fundamentals-and-Processes)
- [P223 · 感应淬火](https://felixjiashengfu.github.io/metal-industry-atlas/#P223)
- [CASE · Case hardening with subsequent hardening](https://www.bodycote.com/what-we-do/precision-heat-treatment/case-hardening-atmosphere-vacuum/)
- [NIT · Case hardening without subsequent hardening](https://www.bodycote.com/what-we-do/precision-heat-treatment/case-hardening-without-subsequent-%20hardening-operation/)
- [I18203 · 钢表面硬化层厚度](https://www.iso.org/standard/89021.html)
- [P206 · 淬火](https://felixjiashengfu.github.io/metal-industry-atlas/#P206)
- [P207 · 回火与调质](https://felixjiashengfu.github.io/metal-industry-atlas/#P207)
- [P216 · 真空热处理与气淬](https://felixjiashengfu.github.io/metal-industry-atlas/#P216)
- [HTF · Carbon steel heat treating problems](https://dl.asminternational.org/failure-analysis/edited-volume/85/chapter-abstract/1871632/Carbon-Steel-Heat-Treating-Problems)
- [R002 · 阶梯轴与传动轴](https://felixjiashengfu.github.io/metal-industry-atlas/#R002)
- [G2975 · 钢及钢产品 力学性能试验取样位置及试样制备](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=2687DA56E2AC937347FC99A8AA067CBA)
- [G229 · 金属材料 夏比摆锤冲击试验方法](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=4543A15DFB5A36C29DE387EEB62BFB8F)
- [Q12 · 金相与晶粒度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q12)
- [Q22 · 维氏与显微硬度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q22)
- [I643 · 钢的显微表观晶粒度](https://www.iso.org/standard/82221.html)
- [Q13 · 夹杂物与洁净度评级](https://felixjiashengfu.github.io/metal-industry-atlas/#Q13)
- [Q19 · 夏比摆锤冲击](https://felixjiashengfu.github.io/metal-industry-atlas/#Q19)
- [Q33 · 磁粉检测](https://felixjiashengfu.github.io/metal-industry-atlas/#Q33)
- [P295 · 批次隔离、返工与偏差放行](https://felixjiashengfu.github.io/metal-industry-atlas/#P295)
- [P213 · 有色金属固溶处理与淬冷](https://felixjiashengfu.github.io/metal-industry-atlas/#P213)
- [P214 · 自然、人工与过时效](https://felixjiashengfu.github.io/metal-industry-atlas/#P214)
- [HTN · ASM Handbook 4E · Heat Treating of Nonferrous Alloys](https://dl.asminternational.org/handbooks/edited-volume/10/Heat-Treating-of-Nonferrous-Alloys)
- [AL6 · EN AW-6063 · Extruded products](https://www.hydro.com/globalassets/08-about-hydro/hydro-worldwide/germany/extrusion-germany/alloy-data-sheets/hydro-en-aw-6063.pdf)
- [N051 · EN AW-6063 T5 · Rp0.2 下限](https://felixjiashengfu.github.io/metal-industry-atlas/#N051)
- [N055 · EN AW-6063 T6 · Rp0.2 下限](https://felixjiashengfu.github.io/metal-industry-atlas/#N055)
- [N057 · EN AW-6063 T6 · Rp0.2 下限](https://felixjiashengfu.github.io/metal-industry-atlas/#N057)
- [M53 · 装饰及薄壁挤压铝](https://felixjiashengfu.github.io/metal-industry-atlas/#M53)
- [Q48 · 电导率、电阻率与接触电阻](https://felixjiashengfu.github.io/metal-industry-atlas/#Q48)
- [Q17 · 室温拉伸](https://felixjiashengfu.github.io/metal-industry-atlas/#Q17)
- [G6892 · 一般工业用铝及铝合金挤压型材](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=58108BA2613BD94536712DC11197ECD8)
