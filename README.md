# DeckForge：一条命令，把 JSON 变成一套 PPT

DeckForge 输入 `topic / brief / audience`，输出一套 **27 页、16:9、叙事连贯**的 `.pptx`。PowerPoint、Keynote 与 LibreOffice Impress 均可打开。生成不依赖在线服务，默认 LLM 成本为 **$0**。

## 快速开始

要求 Node.js 18+。

```bash
npm install
node src/cli.js --input examples/python.json --output python.pptx --mode balanced --planner auto
```

也可直接从 stdin 输入，满足“单条命令吃 JSON 吐 PPTX”：

```bash
echo '{"topic":"Python 入门 30 分钟","brief":"帮零基础的人理解变量、循环、函数、列表和字典","audience":"编程零基础"}' | node src/cli.js --output out.pptx --mode beauty
```

模式：`beauty`（主题化封面、装饰图形、更大的标题层级）或 `balanced`（更克制、更快、更小的文件）。`--planner auto` 在存在 `OPENAI_API_KEY` 时用一次 LLM 调用规划整套叙事，否则自动回退到本地规划器。也可显式选择 `local` 或 `llm`。

```bash
export OPENAI_API_KEY='...'
export DECKFORGE_MODEL='gpt-4.1-mini'       # 可选
export OPENAI_BASE_URL='https://api.openai.com/v1' # 可选，兼容端点
node src/cli.js --input examples/coffee.json --output coffee.pptx --mode beauty --planner llm
```

## 输入约束

```json
{
  "topic": "主题",
  "brief": "简介（≤500 字）",
  "audience": "目标受众"
}
```

三个字段都必须是非空字符串。CLI 会拒绝超长 brief、未知模式和无效 JSON，并返回非零退出码。

## 生成全部 demo

```bash
npm run demo
```

产物在 `demos/beauty/`、`demos/balanced/`，实测记录写入 `demos/metrics.json`。运行测试：

```bash
npm test
```

## 目录

```text
src/         内容库、叙事规划、主题系统、PPTX 渲染、CLI
scripts/     demo 批量生成与冒烟测试
examples/    公开开发集 JSON
demos/       10 套 PPTX 与实测数据
DESIGN.md    架构、设计决策、成本时延、AI 协作复盘
```

## API key

默认引擎无需 API key。LLM 规划器采用单次结构化调用生成整套内容，再经过严格 schema 校验；渲染层不接收自由代码。这样既控制 token 成本，也避免逐页调用造成的叙事漂移。
