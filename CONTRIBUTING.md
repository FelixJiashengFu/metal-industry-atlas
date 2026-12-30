# 构建与维护

## 使用现有内容

直接打开 [网页](https://felixjiashengfu.github.io/metal-industry-atlas/) 或下载 [离线包](https://felixjiashengfu.github.io/metal-industry-atlas/Metal-Atlas-offline.zip)。浏览器无需后端服务。仓库克隆后也可用本地浏览器打开 `docs/index.html`，请保留同目录的脚本、样式和图片。

## 改动来源与数据

1. 阅读 [数据字典](data/README.md)。每个新条目使用未占用、稳定的 ID。不要为调整显示顺序而重排旧 ID。各主题 TSV 可用表格软件编辑，按 UTF-8 和制表符保存，字段内不放制表符或换行。
2. 新增标准时，从所属机构的公开目录核对名称、编号、范围、实施日或具体版次；如有代替关系，把旧号写进 caution，明确历史文件的边界。参考资料记录主办方、文章或数据名、支持的结论及入口。厂商资料不能替代独立验证。
3. 新增工艺、材料或检验方法时，同时提供有工程根据的示例路线。若新技术暂时缺乏可核实应用，可写入专题，标注研究阶段。发生工艺替换时说明哪些是平行路径，以及复验条件。
4. 专题放在 `guide/Hnn-英文短名.md`，标题采用 `# Hnn | 组别 | 中文名 | English title`，空行后为一段摘要。正文允许二、三级标题、普通段落、列表、表格、短代码和粗体，块间空行。站内引用写成 `[[P236]]`。文末从 ATLAS-AUTO-LINKS 标记开始由工具维护。
5. 来源与标准各自的全文和图片按原权利人条件使用。不要向公开仓库提交原始客户图纸、未脱敏证书、内部工艺卡或未获准转载的全文。

## 从项目根目录运行

构建使用 Python 3.10 以上版本和标准库，生成中文分册、专题关联目录、站点数据、单文件网页和离线 ZIP。发布目录为 main 分支的 docs。日常更新沿用已有模型，无需重新渲染。

```console
python -X utf8 scripts/build.py
python -X utf8 scripts/build.py --check
python -X utf8 -m unittest discover -s tests
python -X utf8 scripts/build.py --check --offline Metal-Atlas.html
```

数据导入 API 为 `scripts.build.load()`，按 r、m、p、q、d、n、s、b、g 返回各表的字典列表。`validate(entries)` 验证全局 ID 和有向关联并返回编号索引。`--check` 额外核对生成文件与输入是否同步。站点程序中不含运行时构建依赖或第三方 CDN。

可选交互测试使用 Node.js 和已有的 Playwright Chromium 环境。若在本地使用自己的 Chromium，可用 MA_CHROME 指定其可执行文件。测试使用临时浏览器上下文，不读个人浏览历史。

```console
node tests/browser.cjs
node tests/browser.cjs Metal-Atlas.html
node tests/browser.cjs https://felixjiashengfu.github.io/metal-industry-atlas/
```

遇到数据版本变化时，核对 README 数量和测试用的算例及引用；检查文档页、表格窄屏、筛选条件交集、试算、直接链接与浏览器返回。网页的对比与收藏只写浏览器本地，离线模式下外部原文链接仍需网络。

## 金属模型

`scripts/studio.py` 使用 Blender 5.x 的 Cycles 渲染原创教学模型。螺旋轮齿按近似渐开线采样，齿根过渡、轴承沟道、间隙与安装等细节为展示简化。几何不能用来生产。可用以下命令在项目下生成透明 PNG，再等比例导出 WebP 到 `docs/assets`。原图目录由 ATLAS_RENDER 指定，采样和缩放可由 ATLAS_SAMPLES 与 ATLAS_SCALE 调整。

```console
blender -b --factory-startup -P scripts/studio.py -- train gear bearing beam tube coil sink bolt stock
```

在公开更新前请检查生成目录中有无误带私有数据和引用冲突。不要把单纯的 HTTP 成功当成原文可读证明；标准机构的公开目录也可能对自动请求返回访问限制。
