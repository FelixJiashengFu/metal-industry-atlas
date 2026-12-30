# H15 | 制造技术 | 板料成形窗口、折弯展开与回弹补偿 | Sheet forming limits, bend allowance and springback

用一张试制记录分开处理进料、局部开裂、展开长度和卸载角度，避免用同一个折弯系数补偿所有偏差。

## 板料怎样进入模具

拉深时，法兰区沿径向被拉入凹模，周向受压容易起皱。压边力、拉深筋或摩擦阻力增大，可压住皱纹，却可能阻碍进料，使冲头圆角附近减薄。胀形时边界进料受限，表面积增长更多依靠板厚减薄。矩形水槽的直边与角部常处于不同变形状态，调整前先在坯料外缘设测点，记录各点进入模具的距离。[[P118]] [[P119]] [[R108]] [[DRAW]]

| 试制观察 | 先量什么 | 下一组对照 |
|---|---|---|
| 法兰起皱，外缘流入过多 | 皱峰位置、压边面接触与左右进料差 | 保持材料和润滑相同，比较不同局部约束 |
| 冲头圆角减薄并拉裂 | 裂纹前的减薄图、圆角磨损、外缘流入量 | 比较进料阻力及圆角过渡 |
| 翻边从毛刺侧起裂 | 冲裁间隙、毛刺方向、断裂带和刀口磨损 | 同批料对比冲孔与精加工孔 |
| 卸载后边墙卷曲 | 贴模状态、自由状态和切边后的三维轮廓 | 分开检查弯曲回弹、反弯和切边应力释放 |

材料卡要包括实测厚度、屈服强度、抗拉强度、加工硬化指数 n 和塑性应变比 r，并注明方向与拟合区间。较大的 n 有利于分散塑性变形，较高的平均 r 通常有利于深拉深。若 0°、45°、90° 相对轧向的 r 值分别为 1.8、1.2、2.0，则平均值 (1.8 + 2 × 1.2 + 2.0) / 4 = 1.55，平面各向异性指标 Δr = (1.8 − 2 × 1.2 + 2.0) / 2 = 0.70。后者提示要检查制耳及修边余量。[[M04]] [[Q17]] [[SHEET]]

## 成形极限和剪切边缘分开验证

试模时把横轴设为压边约束，纵轴设为某一指定测点的进料量。每次试验标出起皱、开裂或合格，并附上相同位置的成品厚度。先找到同时避开两种失效的区间，再用厚度、材料强度和润滑条件接近实际波动边界的板料复验。若两个边界没有重叠区，应回头调整坯料轮廓、圆角或工序分配。[[P293]]

将网格或数字图像相关测得的主、次应变画到同材料、同厚度及相同应变定义的成形极限图上。接近局部颈缩边界的位置优先复查。多道次预变形、反向弯曲或强烈厚向应变梯度会改变判读条件。即使测点落在极限曲线以下，切边裂纹仍可能发生。[[Q28]] [[EDGE]]

教学示例中，冲孔初始直径为 10.0 mm，按约定的贯穿裂纹判据测得终孔径为 14.0 mm。按孔径增量计算的扩孔率为 (14.0 − 10.0) / 10.0 × 100% = 40%。报告要保留制孔方法、冲裁方向、扩孔工具、毛刺朝向和判停依据。若用精加工孔得到更高结果，不能直接填进量产冲孔的验收栏。[[P110]] [[P121]]

## 折弯算例：外腿 50 mm 与 35 mm 的直角支架

设两条外表面直线延长并相交于虚拟尖角 O。A、B 分别从两端沿外表面量到 O。每条直边的圆弧切点都在抵达 O 之前，切点到 O 的距离记为外退距 S。展开时保留两段实际直线，再加中性层圆弧长度 BA。[[P114]] [[KF]]

| 参数 | 本例输入 | 测量或定义 |
|---|---|---|
| 外腿 A、B | 50.00、35.00 mm | 都量至同一虚拟外尖角 |
| 板厚 t、内半径 R | 2.00、3.00 mm | 厚度取原板实测值，内半径取成形后值 |
| 转角 θ | 90°，即 π/2 rad | 平板为 0°，等于 180° 减成品内夹角 |
| K 系数 | 假设为 0.40 | 中性层距内表面的距离除以板厚 |

1. 计算外退距 S = (R + t) × tan(θ/2) = 5.00 mm。两段直线合计为 50 + 35 − 2 × 5 = 75.00 mm。
2. 用弧度计算弯曲余量 BA = θ × (R + Kt) = π/2 × 3.80 ≈ 5.969 mm。
3. 展开长度 L = A + B − 2S + BA ≈ 80.97 mm。若软件使用折弯扣除量 BD，则输入 2S − BA ≈ 4.03 mm。两种方法只选一种。

若试片实测展开长 81.15 mm，成形后两腿、内半径与角度恰好等于表中数值，则实测 BA 为 6.15 mm，反算 K = (6.15 / (π/2) − 3) / 2 ≈ 0.458。这里的 K 是特定板料和模具组合的等效值。内半径测错、用内尺寸代替外尺寸、量入毛刺都会污染反算结果。[[BEND]]

## 回弹算例：怎样选下一次试弯点

用内夹角记录同批试片。加载到 87.0° 后卸载为 90.6°，另一片加载到 86.0° 后卸载为 89.4°。若目标自由内夹角为 90.0°，在两点间线性插值得下一次加载内夹角约为 86.5°。这只是试弯目标，机床行程还取决于模口、冲头、挠度及控制器角度定义。[[SPR]] [[P115]]

确认角度后复测两腿、弯曲线两端与中部角度、内半径及孔到折边距离。长边两端与中间偏差明显时先查挠度和模具对中。角度稳定而腿长偏移时再核对后挡料、基准和展开表。将材料批次、轧向、厚度、模具编号、实测角度及扣除量一起存档，换批时用同一测量基准复验。[[R044]] [[Q03]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [P118 · 拉深与再拉深](https://felixjiashengfu.github.io/metal-industry-atlas/#P118)
- [P119 · 胀形与拉伸成形](https://felixjiashengfu.github.io/metal-industry-atlas/#P119)
- [R108 · 不锈钢厨房水槽](https://felixjiashengfu.github.io/metal-industry-atlas/#R108)
- [DRAW · Drawing](https://ahssinsights.org/forming/forming-modes/drawing/)
- [M04 · 深冲与超深冲低碳板](https://felixjiashengfu.github.io/metal-industry-atlas/#M04)
- [Q17 · 室温拉伸](https://felixjiashengfu.github.io/metal-industry-atlas/#Q17)
- [SHEET · ASM Handbook 14B · Metalworking: Sheet Forming](https://dl.asminternational.org/handbooks/edited-volume/35/Metalworking-Sheet-Forming)
- [P293 · 试产、首件与控制计划](https://felixjiashengfu.github.io/metal-industry-atlas/#P293)
- [Q28 · 板料成形性与扩孔](https://felixjiashengfu.github.io/metal-industry-atlas/#Q28)
- [EDGE · AHSS Edge Stretching Limits](https://ahssinsights.org/news/ahss-edge-stretching-limits/)
- [P110 · 冲孔与落料](https://felixjiashengfu.github.io/metal-industry-atlas/#P110)
- [P121 · 孔翻边与扩孔](https://felixjiashengfu.github.io/metal-industry-atlas/#P121)
- [P114 · 空气折弯](https://felixjiashengfu.github.io/metal-industry-atlas/#P114)
- [KF · K-Factor](https://help.solidworks.com/2025/english/SolidWorks/sldworks/c_K_Factor.htm?id=25.5.2)
- [BEND · Press brake · Workpiece recommendations](https://www.ssab.com/en/support/how-to-process/how-to-bend/how-to-press-brake/how-to-set-up-the-work-piece/recommendations)
- [SPR · Correcting Springback](https://ahssinsights.org/forming/springback/correcting-springback/)
- [P115 · 压底、校正弯曲与压印](https://felixjiashengfu.github.io/metal-industry-atlas/#P115)
- [R044 · 户外电气机柜与配电箱](https://felixjiashengfu.github.io/metal-industry-atlas/#R044)
- [Q03 · 三坐标与三维光学扫描](https://felixjiashengfu.github.io/metal-industry-atlas/#Q03)
