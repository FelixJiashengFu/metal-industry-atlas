# 金属工业图谱　Metal Atlas

**[打开交互图谱](https://felixjiashengfu.github.io/metal-industry-atlas/)**　·　[全链图谱与缺陷分诊](https://felixjiashengfu.github.io/metal-industry-atlas/#atlas)　·　[在线工程表单](https://felixjiashengfu.github.io/metal-industry-atlas/#forms)　·　[下载离线网页与空表](https://felixjiashengfu.github.io/metal-industry-atlas/Metal-Atlas-offline.zip)　·　[33 篇专题](guide/README.md)　·　[技术分册](handbook/README.md)　·　[采购与质量表单](templates/README.md)

<a href="https://github.com/FelixJiashengFu/metal-industry-atlas#start-of-content" title="打开仓库后，点击右上角的 Star"><img src=".github/star-zh.svg" width="182" height="36" alt="在 GitHub 点星 · metal-industry-atlas"></a>

<img align="right" width="350" src="docs/assets/train.webp" alt="原创斜齿轮、轴承和阶梯轴教学模型">

拿到一张零件图，先决定有什么材料和制造方法可选，再查各道工序会引入什么缺陷、怎样区分原因，以及交货时需要哪些证据。

例如，打开[斜齿轮](https://felixjiashengfu.github.io/metal-industry-atlas/#R001)，可以从[渗碳钢](https://felixjiashengfu.github.io/metal-industry-atlas/#M08)进入[渗碳淬火](https://felixjiashengfu.github.io/metal-industry-atlas/#P218)，再查[磨削烧伤](https://felixjiashengfu.github.io/metal-industry-atlas/#D29)与[成品硬化层测量](https://felixjiashengfu.github.io/metal-industry-atlas/#Q23)。在产品页同时选择这三个条件，还可以找到有类似要求的[其他产品](https://felixjiashengfu.github.io/metal-industry-atlas/#r?inm=M08&inp=P218&inq=Q23)。

资料核对基准为 **2026 年 12 月 29 日**。中文为主，保留英文工艺、缩写、牌号和标准编号。当前统计分别保留 2026 年月度进度、2025 年完整年度和估算标识。

<br clear="right">

## 按问题查

| 如果正在查 | 直接进入 | 收录 |
| --- | --- | ---: |
| 一件产品从什么原料开始，经过哪些设备与工序 | [产品路线](https://felixjiashengfu.github.io/metal-industry-atlas/#r) | 218 条 |
| 选什么合金和交货状态，如何比较牌号 | [材料与材料族](https://felixjiashengfu.github.io/metal-industry-atlas/#m) | 109 项 |
| 一道工序的原理、适用性、控制变量和缺陷 | [工艺库](https://felixjiashengfu.github.io/metal-industry-atlas/#p) | 342 项 |
| 某项试验如何取样、什么测不出来 | [检验方法](https://felixjiashengfu.github.io/metal-industry-atlas/#q) | 56 组 |
| 从裂纹、漏气、起泡、噪声或温升追查 | [缺陷与失效排查](https://felixjiashengfu.github.io/metal-industry-atlas/#d) | 82 条 |
| 查强度分档、电导率、成分或公称密度 | [带条件的材料数值](https://felixjiashengfu.github.io/metal-industry-atlas/#n) | 82 项 |
| 中国、ISO、北美及欧洲文件分别管什么 | [标准与认证](https://felixjiashengfu.github.io/metal-industry-atlas/#s) | 145 条 |
| 看具体公开报告、学会目录或供应商样本 | [出处索引](https://felixjiashengfu.github.io/metal-industry-atlas/#b) | 245 条 |

## 四条阅读路径

| 方向 | 从具体问题出发 |
| --- | --- |
| 产业研究 | [钢铁生产与成材口径](guide/H01-industry-2026.md) · [有色供给](guide/H02-nonferrous-supply.md) · [原料供应风险](guide/H06-supply-chain-risk.md) |
| 制造与选型 | [铝合金与状态](guide/H10-aluminium.md) · [铸造毛坯与泄漏](guide/H13-casting-design.md) · [齿轮层深与磨削](guide/H16-gear-grinding.md) · [增材鉴定](guide/H18-powder-qualification.md) |
| 工程采购 | [标准分工与方管估重](guide/H07-standards.md) · [镀锌测厚](guide/H08-galvanizing.md) · [批量成本](guide/H21-cost.md) · [中加项目技术审查](guide/H24-canada.md) |
| 检验与现场 | [尺寸与过程能力](guide/H22-process-capability.md) · [焊接管段 ITP](guide/H23-inspection-plan.md) · [现场风险](guide/H25-metalworking-safety.md) · [轴承失效取证](guide/H31-bearing-failure.md) |

## 实用功能

- 按 **Ctrl / ⌘ + K** 搜索（支持键盘上下选择与最近浏览），也可以输入多个词。用 [316L 与 2205 对比](https://felixjiashengfu.github.io/metal-industry-atlas/#compare?ids=M29,M30,M35)、[铝合金对比](https://felixjiashengfu.github.io/metal-industry-atlas/#compare?ids=M51,M52,M55)、[切割工艺对比](https://felixjiashengfu.github.io/metal-industry-atlas/#compare?ids=P132,P133,P135)或[焊接裂纹对比](https://felixjiashengfu.github.io/metal-industry-atlas/#compare?ids=D39,D40,D41)试用，支持仅看差异行及导出 Markdown / TSV。收藏与对比保存在浏览器本地。
- [全链图谱与决策台](https://felixjiashengfu.github.io/metal-industry-atlas/#atlas)汇总 8 阶段工艺路线密度图、覆盖全部 82 条缺陷的[现象分诊台](https://felixjiashengfu.github.io/metal-industry-atlas/#atlas?tab=triage)以及同量纲[材料数值对照](https://felixjiashengfu.github.io/metal-industry-atlas/#atlas?tab=props)。
- [在线工程表单](https://felixjiashengfu.github.io/metal-industry-atlas/#forms)内置 8 套标准空表，可从任意产品路线或缺陷一键预填 `ITP`、`routing`、`RFQ`、`handover` 与 `NCR`，并在本机直接编辑、勾选及导出 `.tsv` / `.md`。
- [14 个工程计算与图解工具](https://felixjiashengfu.github.io/metal-industry-atlas/#tools)覆盖截面估重、成本交点、成材率、折弯展开、孔轴配合、纯锌层换算、涂料用量、过程能力、车削换算，以及碳当量 `CE / Pcm`、不锈钢 `PREN`、焊接热输入、铣削参数与 `MRR`、热膨胀与温差配合，配有实时矢量 SVG 图解。输入值为教学示例，计算均在本地完成。
- 离线包解压后双击 `Metal-Atlas.html`，不需要安装软件或启动服务器。检索、关联、对比、计算、目录和模型均可离线使用。打开外部参考资料需要联网。
- 表格数据和定量字段说明见[数据字典](data/README.md)。网页与分册从同一数据生成，[构建、测试和维护方法](CONTRIBUTING.md)可复现。

## 范围与证据

覆盖从原料分选、冶炼精炼、制坯，经过铸锻轧、板管成形、连接、切削、热处理、表面工程、粉末冶金、增材，到装配、验证、修复、再利用的主要工业路线。包括批量生产、专用工艺和少量研究案例。数量按独立记录计，不能理解为行业总量或市场份额；未穷尽全球专利、企业配方、牌号和地区法规。

实测或统计数字给出来源及适用条件，算例另标假设。个别材料卡集中讨论同族牌号或替代候选，不能据此自动换料。路线只示意主要工序与可选分支，工序顺序及验收必须根据批准图样、合同、用途规范和工艺评定确定。涉及承压、承载、电气、高温、粉体或化学风险的工作须由具备资格的团队实施。

调研依据包含原始报告、公开目录、摘要和厂商技术资料。部分原文要求购买、登录、机构权限或特定网络，目录记录不代表已完整审阅付费标准。站内仅提供原创整理、检索线索和出处，不分发第三方受限原文。网站中的金属三维模型为原创教学示意，不作为加工图。

本库公开。请将客户图纸、价格、签名、证书与真实检验记录保存在获准的内部系统中。
