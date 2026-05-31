# 项目说明

本项目是微信小程序前端（TDesign 模板，模特/摄影师撮合类应用）。其腾讯云开发（CloudBase）后端在同级目录 `../tencent-miniapp-templete`，基于 `tcb-ff` 函数型框架（TypeScript）。

- 前端 `config.js` 的 `baseUrl` 指向云托管部署后的地址
- 待对接接口（`/api/upload`、`/api/release`、`/api/savePersonalInfo`、聊天 WebSocket 等）见 `TODO.md`，对应实现要去 `../tencent-miniapp-templete/src/` 新增/修改

# CloudBase Skills 路由规则

本项目已安装 CloudBase Skills（位于 `.claude/skills/cloudbase`，由 `npx skills add` 管理）。在写代码或调用 CloudBase API 前，**先识别场景，再读对应子 skill**：

| 场景关键词 | firstRead | thenRead |
|---|---|---|
| 小程序 + 云开发 / `wx.cloud` / OPENID / 小程序数据库 | `miniprogram-development` | `auth-wechat`, `no-sql-wx-mp-sdk` |
| 小程序登录/注册/认证 | `auth-tool` | `auth-wechat` |
| 小程序数据库（文档型） | `no-sql-wx-mp-sdk` | — |
| 页面 / 组件 / 样式 / 设计稿 | `ui-design` | `miniprogram-development` |
| 小程序内 AI 模型调用、流式输出 | `ai-model-wechat` | — |
| 需求/技术方案/任务拆分 | `spec-workflow` | — |

子 skill 路径：`.claude/skills/cloudbase/references/<skill-id>/`（例如 `references/miniprogram-development/`）。

# 强制约束

- **禁止**在本项目套用 Web SDK 路径（`auth-web`、`web-development`、`no-sql-web-sdk`）—— 本项目是小程序，走 `wx.cloud` 和 OPENID 模型
- **禁止**把后端逻辑写到本项目 —— 接口实现一律去 `../tencent-miniapp-templete/src/`
- UI 任务先输出设计规格（读 `ui-design`），再写 wxml/wxss
- 同一实现路径失败 2-3 次就停下来重新选 skill，不要硬试

# 通用规则

- 初始化 CloudBase 客户端时**必须显式指定 `EnvId`**，不要依赖 CLI 默认环境
