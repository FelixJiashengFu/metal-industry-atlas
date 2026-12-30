# H04 | 产业研究 | 低排放钢与氢基直接还原 · 怎么核查真实减排 | Low-emissions steel and hydrogen-based DRI

一座可以用氢的竖炉可能仍以天然气运行，采购时要追到这批钢的实际还原气、电力来源和每吨合格产品的排放。

## 先看项目走到哪一步

国际能源署等机构《The Breakthrough Agenda Report 2026》钢铁章第 44 页估计，截至 2025 年底，全球已公布的近零排放钢及有能力转向近零排放钢的规划产能合计约 1.15 亿吨。预计从投产之初便完全符合近零排放要求的项目不到已公布项目数的 10%。前一个数按吨位计，后一个按项目数计，不能相乘推算近期供货。[[IEAS]]

同年世界钢协统计全球直接还原铁（DRI）产量为 1.53 亿吨，印度为 5,890 万吨。这个数字包括不同还原剂和能源路线，且统计的是铁。不能据此推算氢基钢出货量。[[WS26]] [[P012]]

| 工艺路径 | 成熟度如何理解 | 核查重点 |
| --- | --- | --- |
| 高炉与氧气转炉 | 大规模在用，节能和提高废钢比有设备边界 | 焦煤与喷吹燃料、铁水比、煤气利用、外购焦炭 |
| 废钢电弧炉 | 已商业化，原料和电网决定主要差别 | 废钢来源、残余铜锡、原生铁料比例、电耗 |
| 天然气直接还原加电炉 | 已有商业生产，可逐步改变还原气 | 实际氢气比例、天然气上游、还原铁金属化率 |
| 氢基直接还原加电炉 | 商业规模项目开始出现，实际用氢需逐厂确认 | 氢的制取方式、用电时段、备用燃料和稳定产量 |
| 碳捕集利用与封存 | 分清捕集装置投运与全厂减排 | 覆盖哪些排口、捕集能耗、运输及最终去向 |
| 铁矿电解 | 中试和示范仍是重要环节 | 连续运行、产品纯度、耗电、放大后的合格产量 |

路线判断依据见 [[IEAS]] [[GREEN]] [[RAW]]。若项目在改造中，将公告、最终投资决定、开工、热试、首批交货、连续稳定生产分别记日期。只有已验证的产线、规格和可交货量才能用于排产。

## 氢和电在流程的什么位置

以赤铁矿完全还原的理想反应为例，Fe₂O₃ + 3H₂ → 2Fe + 3H₂O。由摩尔质量可得，每吨纯铁的理论净耗氢约为 1,000 × 6.048 ÷ 111.69 = 54.15 千克。这是化学计量下限的示例。竖炉循环气流量、补充的新氢量、每吨直接还原铁的用氢量和每吨粗钢的用氢量应各自计量。

球团带入的脉石、残余氧化铁、入炉温度和废钢比例会改变后续熔化与造渣需求。检查球团检验单、直接还原铁金属化率、炉批配料和电炉电表，才能把还原段和熔炼段接起来。[[P006]] [[P016]] [[R154]]

## 算例 · 电力来源能改变多少

下列为教学假设。每吨合格粗钢分摊电解氢 60 千克，每千克氢耗电 52 千瓦时，另计电炉及辅助用电 500 千瓦时。合计用电 3,620 千瓦时。只改变电力排放因子，其他条件固定。

| 情景 | 电力因子，千克 CO₂e 每千瓦时 | 制氢电力排放 | 其余电力排放 | 合计，千克 CO₂e 每吨粗钢 |
| --- | --- | --- | --- | --- |
| 甲 | 0.05 | 156 | 25 | 181 |
| 乙 | 0.55 | 1,716 | 275 | 1,991 |

两种情景的电力项相差 1,810 千克 CO₂e。若氢由外购且已采用含制氢用电的上游足迹，就用采购氢量乘该因子，不能再把制氢用电算一次。矿山、球团、石灰、电极、合金、运输及直接燃料排放仍须另核。

## 接受一份减排声明前

要求供应商列出基准与交货产品的工厂、时间段、产品形态、系统边界、分配规则以及电力凭证的覆盖量和注销记录。先按同一方法比较，再单列地区电网因子下的敏感性结果。每吨粗钢和每吨镀锌成品卷之间还差轧制收得率、热处理与镀层。[[R016]] [[I14067]] [[LCA]]

世界钢协 2026 年版中列出的 2.18 吨 CO₂e 和 1.92 吨 CO₂ 每吨粗钢，均在 2024 年可持续发展指标下，气体范围也不同。两数之差不能当成某家工厂的年度减排量。[[WS26]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [IEAS · The Breakthrough Agenda Report 2026](https://www.iea.org/files/db5f570c-e35a-4535-8358-ca8f79b1400f/BreakthroughAgendaReport2026.pdf)
- [WS26 · World Steel in Figures 2026](https://worldsteel.org/data/world-steel-in-figures/world-steel-in-figures-2026/)
- [P012 · 直接还原与热压块](https://felixjiashengfu.github.io/metal-industry-atlas/#P012)
- [GREEN · Breakthrough technologies](https://worldsteel.org/climate-action/breakthrough-technologies/)
- [RAW · Raw materials](https://worldsteel.org/about-steel/raw-materials/)
- [P006 · 造球与焙烧](https://felixjiashengfu.github.io/metal-industry-atlas/#P006)
- [P016 · 电弧炉炼钢](https://felixjiashengfu.github.io/metal-industry-atlas/#P016)
- [R154 · 直接还原铁与电炉钢方坯](https://felixjiashengfu.github.io/metal-industry-atlas/#R154)
- [R016 · 热镀锌卷、镀铝锌类及彩涂板](https://felixjiashengfu.github.io/metal-industry-atlas/#R016)
- [I14067 · 产品碳足迹量化](https://www.iso.org/standard/71206.html)
- [LCA · Criteria for Product Category Rules](https://www.epa.gov/system/files/documents/2024-08/final-pcr-criteria_8-7-24_508.pdf)
