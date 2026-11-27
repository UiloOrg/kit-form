# @uilo/kit-form — 组件子项目规则

> 共用规则：`docs/agents/AGENTS.md`；前端共享规则：`docs/agents/frontend/`。
> 本文件只写本组件的定位、命令与差异，不复制通用规则。
> 独立克隆：`git clone --recurse-submodules <repo>`，规则以本仓 `docs/agents/` 为准。

## 定位

- 包名：`@uilo/kit-form`
- 组件：`UForm`，分类：`form`
- 职责：表单容器，统一字段布局与标签位置（上下 / 左右 / 行内）；通过 `FORM_CONTEXT_KEY` 向 `UFormField` 提供 `labelPosition`、`labelWidth`、`labelAlign`。
- 不承载校验、提交请求与数据模型；校验归业务或后续表单能力，提交由调用方处理。

## 命令

- 构建与校验：`pnpm build`、`pnpm typecheck`、`pnpm test`、`pnpm lint`、`pnpm lint:style`、`pnpm format:check`。
- 文档：`pnpm docs:gen`。全量门禁：`pnpm ci`；规则校验：`pnpm test:rules`。

## 独立开发

- 本包不依赖父仓：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint` 均可单独执行。
- 依赖从 `http://localhost:4873` 的 `@uilo` scope 安装；认证走 CI 的 `UILO_REGISTRY_TOKEN` 或用户级 `~/.npmrc`。

## 专属红线

- 一个包只导出一个 UI 组件；布局上下文必须通过 `@uilo/kit-config` 共享，不得反向依赖 `@uilo/kit-form-field`。
- 字段布局由容器注入、字段消费；`UFormField` 可单独使用（默认 top），不得要求必须包裹 `UForm`。
- 测试放 `tests/`，使用 Vitest Browser Mode，禁止 jsdom。

## 规则加载（必读）

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）。

<!-- RULES-INDEX:BEGIN -->

## 规则索引（必读，常驻）

- 新会话：先 `uilo-rules validate`，再 `uilo-rules index --check`；索引不一致时 `uilo-rules index --write`，再按本区块读取。
- 路径：`docs/agents/<id>.md`（id 即相对路径）；结束前 `uilo-rules ensure`。
- 独立克隆：`git clone --recurse-submodules`；规则以本仓 `docs/agents/` 为准。

### 始终必读

- core/代码规范 — 在写代码、配置 lint 或提交前检查时使用。
- core/架构与仓库 — 在改包结构、子仓边界或规则挂载方式时使用。
- core/规则体系 — 在新会话开始、规则冲突或修改规则时使用。

### 按改动面必读（命中后再读）

- core/函数拆分规范 — 在拆分函数/组件或评审实现结构时使用。
- core/版本与兼容 — 在改 API 版本、弃用或兼容策略时使用。
- frontend/前端样式规范 — 在写前端样式、组件或 UI 状态时使用。
- frontend/国际化 — 在改文案、i18n key 或语言包时使用。
- frontend/层级与z-index — 在新增浮层、弹窗或调整层级时使用。
- frontend/组件文档与示例 — 在改组件文档、示例或多语言时使用。
- frontend/组件规范 — 在新增或修改组件 API 与行为时使用。
- frontend/页面拆分规范 — 在新增页面或拆分页面组件时使用。
- frontend/骨架屏构建 — 在做骨架屏或改生成 CLI 时使用。
- testing/发布前必测 — 在发布前或改发布门禁场景时使用。
- testing/测试框架 — 在新增测试、选框架或配置测试环境时使用。
- testing/测试环境与纪律 — 在运行测试、E2E 或处理测试现场时使用。

<!-- RULES-INDEX:END -->
