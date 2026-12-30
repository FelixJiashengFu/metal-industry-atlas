# H13 | 制造技术 | 铸造毛坯设计与铝压铸壳体泄漏排查 | Casting design and leak diagnosis in aluminium die castings

把毛坯轮廓、加工后的密封边界和凝固薄弱区叠在一张图上，才能看清哪些孔隙会在加工后形成泄漏通道。

## 路线选择从内腔和批量开始

同一个带油道的泵壳，少量试制可先用砂芯形成曲折内腔，重点验证芯偏、残砂和加工基准。稳定批量且形状允许抽芯时，可比较重力金属型、低压铸造与冷室高压压铸。薄壁长流程、大批量更看重快速充型与模具重复性，厚壁局部承载件则要评估补缩、热处理和内部致密性。[[P050]] [[P052]] [[P055]] [[P056]] [[P057]]

铝硅镁重力或低压铸件可按交付状态规划固溶、淬冷与时效。常规压铸件若内部有高压气孔，随后高温处理可能起泡。真空辅助能降低充型卷气风险，热处理或焊接适用性仍需在具体合金、模次和壁厚上验证。要求高度致密时也可评估挤压铸造，并核算保压传递和模具成本。[[M57]] [[M58]] [[M59]] [[P059]] [[P060]]

## 毛坯图上要同时画出四组边界

| 图层 | 必须标出的内容 | 评审时检查什么 |
|---|---|---|
| 成品功能 | 油路、水路、螺纹底孔、密封带与承载圆角 | 哪些表面之间绝不允许贯通 |
| 毛坯几何 | 分型面、拔模斜度、芯头、顶出区与飞边位置 | 分型错位、芯偏是否吃掉最小壁厚 |
| 加工与定位 | 首次夹紧面、基准转移、各面加工余量及刀具出口 | 密封槽最深处到孔隙高发区还剩多少金属 |
| 充型与凝固 | 浇口、末端汇流区、排气、局部冷却与热节 | 最后凝固处能否得到补缩，气体能否排出 |

厚凸台直接叠在薄壁上容易形成热节。可评估抽空凸台、用筋传递载荷、让转角平缓过渡，或移动浇口和局部冷却位置。圆角过大也会在交汇处增加局部金属体积。砂型和重力铸件要检查冒口到热节之间的补缩通路，高压压铸还要确认内浇口冻结前增压能否传到目标位置。[[CAST]] [[P048]] [[P289]]

## 两个图样评审算例

采用简化凝固模型 t = C × (V/A)ⁿ，其中 V 为体积，A 为有效散热面积。假设材料、初始温度和界面换热相同，取教学指数 n = 2。某凸台和邻壁的局部模数 V/A 分别为 6 mm 和 4 mm，前者估算凝固时间是后者的 2.25 倍。该比值提示存在孤立热节的可能。相邻金属间的接触面不能全部当成对铸型散热面，局部冷却和实际充型顺序还会改变结果。

再假设毛坯状态下内腔到外侧加工平面的名义距离为 5.0 mm，芯偏可能减少 0.6 mm，外侧最大切除量为 1.4 mm。若这两项互相独立、可以同向达到极限且已覆盖全部尺寸偏差，则最不利剩余壁厚为 3.0 mm。若成品图要求至少 3.2 mm，毛坯设计已经缺少 0.2 mm。优先改芯定位、基准或局部几何，无需等到试压才发现冲突。[[G42124X3]] [[Q02]] [[Q03]]

## 公开案例：浸渗过的铝压铸件仍会泄漏

一项 2023 年的研究对一件浸渗后仍泄漏的铝压铸件做了九个平行截面的对照。光学观察与微焦点 CT 的分辨率分别约为 3.5 μm 和 30 μm。对大于 60 μm 的缺陷，两种方法给出相近的统计特征，但 CT 漏掉了许多更小的缺陷。两处在重建图上分离的孔可能由更细的通道相连。这个试样的数值只说明当次检查能力，不能据此规定所有壳体的孔径限值。[[HPDC]] [[CT]] [[Q37]]

## 泵壳在精加工后漏油，按哪条路径查

1. 先用已知合格件、检验夹具自检和标准漏孔核实检测系统。记录介质、压差方向、温度、稳定时间和漏率单位。把夹具密封、螺堵和铸件本体分开排查。[[Q40]] [[I20485]]
2. 按模腔、模次、熔次和加工工位标记泄漏点。对同一件依次记录粗加工、开孔和开槽后的检测结果，确定哪一步首次暴露通道。[[R046]]
3. 将漏点与 CT、实际切削轮廓配准，选一件失效件和同模腔正常件剖切。圆整孔优先查卷气和排气，枝晶状孔优先查热节和补缩，薄膜状界面还需查氧化膜卷入。孔形只能缩小排查范围。[[CD]] [[Q12]]
4. 若异常跟随加工工位，复核定位偏移和刀具补偿。若集中在某模腔末端，先核对排气和真空曲线。若集中在厚壁底部，再比对模温和增压传递。试改后同时复查漏率分布、壁厚及关键部位内部质量。

只有图样或书面处置允许时才考虑浸渗，记录覆盖批次、工序时点、后续加工和复检。浸渗无法恢复裂纹或大缩孔造成的承载损失。密封性和承压完整性应分别评价，涉及压力的试验须采用经批准的隔离、防护与卸压程序。[[P065]] [[Q41]] [[PRESS]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [P050 · 树脂自硬砂铸造](https://felixjiashengfu.github.io/metal-industry-atlas/#P050)
- [P052 · 冷芯盒与无机制芯](https://felixjiashengfu.github.io/metal-industry-atlas/#P052)
- [P055 · 重力金属型铸造](https://felixjiashengfu.github.io/metal-industry-atlas/#P055)
- [P056 · 低压铸造](https://felixjiashengfu.github.io/metal-industry-atlas/#P056)
- [P057 · 冷室高压压铸](https://felixjiashengfu.github.io/metal-industry-atlas/#P057)
- [M57 · 可热处理铸造铝硅镁](https://felixjiashengfu.github.io/metal-industry-atlas/#M57)
- [M58 · 压铸铝硅铜](https://felixjiashengfu.github.io/metal-industry-atlas/#M58)
- [M59 · 结构压铸铝合金](https://felixjiashengfu.github.io/metal-industry-atlas/#M59)
- [P059 · 真空辅助结构压铸](https://felixjiashengfu.github.io/metal-industry-atlas/#P059)
- [P060 · 挤压铸造与液态模锻](https://felixjiashengfu.github.io/metal-industry-atlas/#P060)
- [CAST · ASM Handbook 15 · Casting](https://dl.asminternational.org/handbooks/edited-volume/27/Casting)
- [P048 · 浇道、冒口与冷铁设计](https://felixjiashengfu.github.io/metal-industry-atlas/#P048)
- [P289 · 铸造成形与热处理仿真](https://felixjiashengfu.github.io/metal-industry-atlas/#P289)
- [G42124X3 · 模制件的尺寸和几何公差 第3部分 · 铸件及机械加工余量](https://std.samr.gov.cn/gb/search/gbDetailed?id=36DE96AA3EC2CD71E06397BE0A0A23D9)
- [Q02 · 常规尺寸与壁厚](https://felixjiashengfu.github.io/metal-industry-atlas/#Q02)
- [Q03 · 三坐标与三维光学扫描](https://felixjiashengfu.github.io/metal-industry-atlas/#Q03)
- [HPDC · Detection of Porosity in Impregnated Die-Cast Aluminum Alloy Piece by Metallography and Computer Tomography](https://www.mdpi.com/2073-4352/13/7/1014)
- [CT · Evaluating CT for metrology](https://www.nist.gov/publications/evaluating-ct-metrology-influence-material-thickness-measurements)
- [Q37 · 工业计算机层析](https://felixjiashengfu.github.io/metal-industry-atlas/#Q37)
- [Q40 · 泄漏与密封试验](https://felixjiashengfu.github.io/metal-industry-atlas/#Q40)
- [I20485 · 示踪气体检漏](https://www.iso.org/standard/68190.html)
- [R046 · 压铸铝电机端盖与泵壳](https://felixjiashengfu.github.io/metal-industry-atlas/#R046)
- [CD · Common defects in various casting processes](https://dl.asminternational.org/handbooks/edited-volume/27/chapter-abstract/372716/Common-Defects-in-Various-Casting-Processes?redirectedFrom=PDF)
- [Q12 · 金相与晶粒度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q12)
- [P065 · 经批准的铸件浸渗](https://felixjiashengfu.github.io/metal-industry-atlas/#P065)
- [Q41 · 承压完整性验证](https://felixjiashengfu.github.io/metal-industry-atlas/#Q41)
- [PRESS · GS4 · Safety requirements for pressure testing](https://www.hse.gov.uk/pubns/gs4.pdf)
