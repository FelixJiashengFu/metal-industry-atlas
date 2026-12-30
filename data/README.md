# 数据字典

原始数据为 UTF-8 TSV，第一行是字段，制表符分列，每个条目占一行。导入表格软件时将牌号、ID、标准版本和数值范围设为文本，保留小数精度与符号。每张表的 id 在整个图谱内唯一。**不要去掉字母或前导零。** P2 是资料编号，P002 才是工艺编号。

| 文件 | 关键字段 | 含义 |
| --- | --- | --- |
| routes-*.tsv | materials、path、tests、choice、control、risk、deliver | 候选材料、代表工序、推荐核查项目、选择理由、控制点、风险和交付证据 |
| materials-*.tsv | grades、stock、mechanism、use、risk、check | 牌号举例、交货形态、强化或功能机理、适用与限制 |
| process-*.tsv | principle、fit、variables、risk、check | 设备原理、适用场景、关键变量、常见问题和验证 |
| testing-*.tsv | principle、setup、blind、record | 试验原理、实施要点、盲区及应记录信息 |
| defects-*.tsv | symptom、causes、split、action、tests、applies | 表现、并列假设、鉴别证据、处置复查、方法与关联对象 |
| [properties.tsv](properties.tsv) | material、group、name、value、unit、condition、note | 数值字段含区间和组分，不要只提取首个数字；把状态、厚度、方向与来源一同保留 |
| [standards.tsv](standards.tsv) | code、region、group、since、use、caution、url | 标准与认证入口。中国标准含目录实施日；其他体系保留检索版次或机构入口 |
| [sources.tsv](sources.tsv) | org、title、kind、note、url | 出版者、检索名、证据种类、阅读重点与直接链接 |
| [专题](../guide/README.md) | H 编号、组别、中英文标题、摘要与正文 | 段内双括号 ID 对应文末链接，网页自动转为跳转 |

## 如何关联

- 空格分隔编号，按原顺序展开。R 产品的 path 是代表性工艺主线，可能重复某一步，也可能略去转运和前置处理。无箭头的 materials 和 tests 代表候选项与检验线索，不是顺序或必选集合。
- D 表的 applies 表示讨论的材料、产品或工艺。一个现象可有多个假设，不能凭关联直接定责。数值表的 material 用于导航，数值只适用于该行写明的牌号与条件。
- refs 键在另两张来源表中解析。制造方法的来源常用于支撑原理，选型、检验建议和交付边界包含编辑综合，不声称逐句来自同一文献。
- 用 [材料 M08、渗碳 P218、硬化层 Q23 联合筛选](https://felixjiashengfu.github.io/metal-industry-atlas/#r?inm=M08&inp=P218&inq=Q23)。结果是库中明确建立了这三种关联的路线；未列出不能推断不可用。
- 在每类卡片中可由英文缩写找资料，按领域区分重名符号。例如 HSS 可以表示高速钢或结构空心型材，EDM 与 ECM 分别借放电和电化学作用去料。

## 证据边界

统计口径明确单位、时间、覆盖对象、估计或预测。资料按主题而非可信度打分整理。厂商样本只能支持所列产品示例；目录与摘要适合核范围和再检索；公式例题用于复算；应用规范、批准图样与受控工艺才决定项目限值。链接失效时先用题名、标准号或 DOI 在原机构核对。
