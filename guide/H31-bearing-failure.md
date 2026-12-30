# H31 | 现场与安全 | 轴承早期剥落 · 追查装配伤、污染与电蚀 | Tracing early bearing spalling to mounting damage, contamination or electrical erosion

这是一则模拟教学案例，假设变频驱动风机的电机刚换轴承就出现异响，用拆机前后的证据判断何处先损伤、何处只是后续剥落。

## 先保住轴承在机器里的位置

检修班接到报警，驱动端振动上升，润滑脂颜色变深。近期既更换了轴承，又检修过变频驱动系统。装配班怀疑新轴承钢材有问题，电气班则提出轴电流的可能。两条线索都值得保留。滚道剥落可以从表面压痕边缘发展，也可能由次表层疲劳裂纹向外扩展。[[R003]] [[D64]] [[SKF]]

先保存报警前后的转速、负载、温度、振动原始波形和补脂时间。将驱动端与非驱动端在相近工况下对照，确认传感器方向、固定方式及最近是否更换测点。包络谱出现与外圈缺陷相符的重复冲击，有助于定位受损零件，无法据此分辨压伤、颗粒和电蚀。不要为补采数据强行重启故障机。[[Q53]]

按现场程序由授权人员隔离并验证电源、转动惯量和可能使风机倒转的外部气流等危险能量。拆前标出轴承座顶部、外圈钟向、轴端朝向及预计载荷区，记录内圈与轴的配合位置。拆卸力应施加在需要克服配合阻力的套圈上，并记录拆卸过程中新增的痕迹。[[LOCK]] [[P195]]

## 润滑脂和套圈分开留样

清洗前分别拍摄密封唇、轴承座入口、滚道和保持架。用独立洁净工具分取入口处旧脂、滚道附近旧脂和同批未用脂，标记取样点并留空白样。内外圈、滚动体和密封件分别封存。混在同一盒里的亮屑很难再追到原来的接触面。[[Q54]] [[FAIL]]

| 候选起点 | 优先寻找的证据 | 容易误判的地方 |
| --- | --- | --- |
| 安装冲击或静载压伤 | 与滚动体间距对应的塑性凹痕、压装工装接触面及受力路径 | 停机微振也会留下等间距印迹，要再看原磨纹是否磨失及有无氧化磨屑 |
| 硬颗粒进入滚道 | 不规则分散小坑、局部隆边、坑边微裂纹和入口处同类异物 | 剥落后产生的钢屑也会被再次碾压，晚期油脂中的铁屑无法说明谁先发生 |
| 电流通过轴承 | 滚道与滚动体上成群微小熔蚀坑，局部重凝固痕迹，可能伴随灰暗波纹 | 单凭变频器、黑脂或搓板纹均不足以确诊，还要核查电流通路 |
| 次表层疲劳 | 尚未剥开的区域中有从表下向外扩展的裂纹，可能邻近夹杂 | 最大剥落坑常已丢失起点，发现夹杂也需确认它与裂源的位置关系 |

## 用尚未剥落的部位判断先后

假设外圈承载区已有一大片剥落，旁边仍有多个尺寸不一的孤立小坑。沿滚动方向选取一处带细裂纹的小坑和远端对照区，经批准截取后做轮廓、金相和扫描电镜检查。若裂纹从压痕隆边向内延伸，而对照区保留连续磨纹，先发生压痕、再发生表面疲劳的解释更有依据。[[Q06]] [[Q12]] [[Q15]]

再假设密封唇有缺口，入口旧脂和压痕中的颗粒均含硅、铝、氧，新脂与空白样未见同类颗粒。可优先追查外部粉尘进入和检修清洁过程。元素相似不能锁定唯一来源，还应比较现场粉尘、磨料及工具残留，确认密封损伤是否早于拆卸。[[Q54]] [[TRIB]]

若多个较完整区域均未见熔蚀坑，电蚀的证据较弱。由电气人员复核已有轴电压或轴承电流记录、接地及绝缘配置，查明近期改动。若另见熔蚀坑，则应保留并发损伤的结论，分别处理污染通道和异常电流路径。[[SKF]]

## 隔离哪些设备，怎样恢复运行

故障轴承退出使用，检查配合面、轴肩、密封和清洁工具。优先筛查共用加脂器、同次检修或同样密封布置的设备。若证据转向装配冲击，追查共用压装工装的机组。若指向次表层冶金异常，再按轴承批号追溯未装件与同批在用件。[[Q01]] [[P295]]

更换前核实轴与座孔尺寸、圆度、配合和安装后游隙，确认润滑剂相容性及加注记录。按批准方案恢复防护并试运，记录相同测点、转速和负载下的温升与振动基线，约定复查周期和异常停机条件。后续若颗粒仍增加或冲击再次增强，应重新调查污染路径及载荷分布。[[Q04]] [[P201]] [[Q53]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [R003 · 滚动轴承与套圈](https://felixjiashengfu.github.io/metal-industry-atlas/#R003)
- [D64 · 轴承滚道剥落与假性压痕](https://felixjiashengfu.github.io/metal-industry-atlas/#D64)
- [SKF · Bearing damage analysis · ISO 15243](https://evolution.skf.com/bearing-damage-analysis-iso-15243-is-here-to-help-you/)
- [Q53 · 动平衡与振动诊断](https://felixjiashengfu.github.io/metal-industry-atlas/#Q53)
- [LOCK · Control of hazardous energy](https://www.osha.gov/control-hazardous-energy)
- [P195 · 压入与过盈装配](https://felixjiashengfu.github.io/metal-industry-atlas/#P195)
- [Q54 · 颗粒清洁度与残留物](https://felixjiashengfu.github.io/metal-industry-atlas/#Q54)
- [FAIL · ASM Handbook 11 · Failure Analysis and Prevention](https://dl.asminternational.org/handbooks/edited-volume/139/Failure-Analysis-and-Prevention)
- [Q06 · 表面粗糙度与纹理](https://felixjiashengfu.github.io/metal-industry-atlas/#Q06)
- [Q12 · 金相与晶粒度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q12)
- [Q15 · 扫描电镜与微区能谱](https://felixjiashengfu.github.io/metal-industry-atlas/#Q15)
- [TRIB · ASM Handbook 18 · Friction, Lubrication, and Wear Technology](https://dl.asminternational.org/handbooks/edited-volume/50/Friction-Lubrication-and-Wear-Technology)
- [Q01 · 材证、标识与批次核对](https://felixjiashengfu.github.io/metal-industry-atlas/#Q01)
- [P295 · 批次隔离、返工与偏差放行](https://felixjiashengfu.github.io/metal-industry-atlas/#P295)
- [Q04 · 圆度、圆柱度与跳动](https://felixjiashengfu.github.io/metal-industry-atlas/#Q04)
- [P201 · 装配找正与动平衡](https://felixjiashengfu.github.io/metal-industry-atlas/#P201)
