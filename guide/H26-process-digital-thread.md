# H26 | 现场与安全 | 从工艺仿真到统计监控与制造追溯 | Process simulation, statistical monitoring and the digital thread

以两腔压铸泵壳为例，把模具预测、实际制造、精加工和检漏结果连到同一件产品，判断设计变更是否真的解决了问题。

## 先把仿真问题写成能被实物推翻的判断

假设泵壳的密封槽在加工后偶发泄漏，工程团队怀疑螺纹凸台底部是最后凝固区。把待验证的判断写成“在相同工况下，方案 B 能缩小靠近密封槽底的孤立液相区，同时不把末端汇流区移到另一个密封面”。这样可事先约定剖切位置、测温点和比较指标，避免试制后选择最符合预测的照片。[[R046]] [[P289]] [[MODEL]]

| 模型输入 | 现场数据来源 | 常见误差 |
|---|---|---|
| 毛坯、模具和冷却通道几何 | 实际修模版次、芯杆及镶件测量 | 继续使用初始设计，漏掉修模或磨损 |
| 金属与模具热物性 | 合金批次、温度相关物性、相变潜热 | 把室温数据外推至整个凝固区间 |
| 初始温度与边界换热 | 分区温度记录、生产节拍及冷却回路状态 | 用单一稳态温度代表开机到连续生产 |
| 充型和增压过程 | 机台实测曲线、传感器位置及采样率 | 将控制器设定值当成型腔实际响应 |
| 成品坐标 | 加工基准、槽深、实测内腔与装夹偏移 | 用毛坯表面到热节的距离代表成品剩余壁厚 |

先检查网格和时间步改变后，热节位置、凝固顺序和关键温度是否收敛。再用一组生产记录标定不易直接测得的换热条件，留出其他模次或工况做独立验证。调网格解决数值离散问题，实测对照才检查模型是否描述了真实生产。某节点最后凝固只提示缩松风险，泄漏还需要连通路径和相应的压差。[[SIM]] [[HPDC]] [[Q37]] [[Q40]]

## 数字线程要能跨越拆批、混批和返工

设熔次为 L08，压铸模次为 1246，模腔为 B，毛坯号为 L08-1246-B。这个编号关联毛坯、机加工件和检漏报告。若沿用同一模次号生产下一熔次，仍可借助熔次与模腔区分。若多台设备共用编号规则，还须纳入工厂和机台标识，或使用全局唯一的产品标识。[[P292]] [[DT]]

- 设计记录保留图样、模具、刀路、后处理器和检测程序版本，以及每次变更的生效范围。
- 制造记录保留实际机台、工装、刀具寿命、补偿量、执行程序版本、时间戳和报警，标明数据单位与采样频率。
- 检测记录保留量具、校准状态、原始读数、坐标变换、判定规则及测量时的产品状态。
- 流转记录保留母批到子批、合箱到出货单的对应关系。返工生成新工序记录，并链接原始不合格结果。

一旦漏扫条码、时间漂移或设备离线，系统应明确标出未绑定的数据。仅按最近时间自动配对，可能把 A 腔的检漏结果贴到 B 腔。上线验收时，可抽一只箱子反查到模次，再从一个异常模次正查到全部去向，两次都要核对数量和返工分支。[[Q01]] [[G19001]]

## 两腔平均合格，为什么仍要看控制图

以下是一组教学数据。将实测槽深减去图样名义值，单位为 mm。每组均取同一稳定时段、同一腔号的连续件，并保持两腔样本数相同。

| 分组 | A 腔平均偏差 | B 腔平均偏差 | 两腔合并平均偏差 |
|---|---|---|---|
| 换刀前 | +0.01 | −0.01 | 0.00 |
| 换刀后 | +0.07 | −0.07 | 0.00 |

合并均值完全没变，但两腔均值间距从 0.02 mm 增到 0.14 mm。先按腔号、夹具位和测量工位拆分，复核量具重复性并交换对照件。若变化跟随夹具位，再核装夹、找正和程序补偿。只有两组均值还不足以建立控制限，也不能据此判定换刀就是原因。[[Q55]] [[STAT]]

连续尺寸可按合理子组监控均值与组内离散，单件低频数据可评估单值与移动极差图。若只记录每批检漏不合格件占比，应保留每批检查数和不合格数，并核实同批相关性。控制图信号触发原因调查，产品是否符合要求仍依据图样和约定的判定规则。[[P294]] [[I14253]]

## 更换机台或程序后的验证

将原机台与新机台、旧程序与新程序列成对照矩阵，只比较已经过安全和适用性评审的组合。先离线核对坐标原点、单位、刀补方向、夹具干涉和程序输出，再按受控试制方案验证代表性零件。若机台和程序同时变更且无法交叉验证，应把结论限定为新组合的表现。[[P290]] [[P291]] [[P293]]

新组合放行前复核关键槽深、位置、最小壁厚和检漏，并覆盖不同模腔、升温阶段及刀具寿命后段。若数据绑定异常或验证失败，暂停受影响产品放行，从最后一个可信记录向后排查。恢复旧程序后仍须确认工装、补偿和测量版本相容，已加工的零件单独处置。[[P295]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [R046 · 压铸铝电机端盖与泵壳](https://felixjiashengfu.github.io/metal-industry-atlas/#R046)
- [P289 · 铸造成形与热处理仿真](https://felixjiashengfu.github.io/metal-industry-atlas/#P289)
- [MODEL · ASM Handbook 22A · Fundamentals of Modeling for Metals Processing](https://dl.asminternational.org/handbooks/edited-volume/57/Fundamentals-of-Modeling-for-Metals-Processing)
- [SIM · ASM Handbook 22B · Metals Process Simulation](https://dl.asminternational.org/handbooks/edited-volume/58/Metals-Process-Simulation)
- [HPDC · Detection of Porosity in Impregnated Die-Cast Aluminum Alloy Piece by Metallography and Computer Tomography](https://www.mdpi.com/2073-4352/13/7/1014)
- [Q37 · 工业计算机层析](https://felixjiashengfu.github.io/metal-industry-atlas/#Q37)
- [Q40 · 泄漏与密封试验](https://felixjiashengfu.github.io/metal-industry-atlas/#Q40)
- [P292 · 机器人、在线反馈与数字追溯](https://felixjiashengfu.github.io/metal-industry-atlas/#P292)
- [DT · Digital twin implementation based on ISO 23247](https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.400-2.pdf)
- [Q01 · 材证、标识与批次核对](https://felixjiashengfu.github.io/metal-industry-atlas/#Q01)
- [G19001 · 质量管理体系 要求](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=8211B23BE58F6076946628F7E83CB1BC)
- [Q55 · 测量系统与过程能力](https://felixjiashengfu.github.io/metal-industry-atlas/#Q55)
- [STAT · e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/)
- [P294 · 统计过程控制与异常反应](https://felixjiashengfu.github.io/metal-industry-atlas/#P294)
- [I14253 · 几何量测合格与不合格判定规则](https://www.iso.org/standard/70137.html)
- [P290 · 排样、套裁与数控编程](https://felixjiashengfu.github.io/metal-industry-atlas/#P290)
- [P291 · 工装、定位与夹紧](https://felixjiashengfu.github.io/metal-industry-atlas/#P291)
- [P293 · 试产、首件与控制计划](https://felixjiashengfu.github.io/metal-industry-atlas/#P293)
- [P295 · 批次隔离、返工与偏差放行](https://felixjiashengfu.github.io/metal-industry-atlas/#P295)
