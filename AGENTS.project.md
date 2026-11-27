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
