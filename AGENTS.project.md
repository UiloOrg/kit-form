# @uilo/kit-form — 组件子项目规则

> 共用规则：`docs/agents/AGENTS.md`；本文件只写差异。

## 差异

- 不承载校验、提交请求与数据模型；校验归业务或后续表单能力，提交由调用方处理。
- 布局上下文必须通过 `@uilo/kit-config` 共享，不得反向依赖 `@uilo/kit-form-field`。
- 字段布局由容器注入、字段消费；`UFormField` 可单独使用（默认 top），不得要求必须包裹 `UForm`。
