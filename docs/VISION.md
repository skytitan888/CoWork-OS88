# ThWork OS 愿景

> **租模型，拥有其余一切。**
> 自由、开源的 AI 多提供商智能体框架，面向编码、知识工作、文档与自动化。

## 我们相信什么

1. **数据属于你** — 你的记忆、文档、会话、工作区数据全部本地存储，不上传到任何第三方服务器。
2. **模型是你的选择** — OpenAI、Anthropic、Google、Mistral、本地 Ollama、任意 OpenAI 兼容端点…… 自由切换，不锁定。
3. **智能体为你工作，不替你决策** — 审批、确认、撤销始终在你手中。
4. **开源即可审计** — MIT 许可，无订阅、无遥测后门、无数据暗箱。

## 目标用户

- 需要同时管理多个 LLM 提供商的**开发者**
- 希望用 AI 辅助文档、表格、演示文稿、知识管理的**知识工作者**
- 需要自动化重复任务、多渠道消息桥接的**团队**
- 对数据主权和隐私有严格要求的**企业和个人**

## 核心能力（当前已实现）

| 能力 | 说明 |
|---|---|
| 多模型对话 | 60+ 提供商，支持流式、工具调用、视觉、语音 |
| 任务控制中心 | 看板 / Feed / 运维 / 智能 多标签，双代理工作流 |
| 记忆系统 | 知识图谱、来源追踪、健康检查、编年史、本地嵌入向量 |
| 定时任务 | Cron 调度、工作流编排、上游自动同步 |
| 多渠道网关 | WhatsApp / Teams / Discord / 飞书 / 企业微信 / Signal / Telegram |
| 411 个 API 连接器 | 内置 agent-public-apis 目录，无需额外安装 |
| MCP 服务器管理 | 本地 + 远程 + 托管（Floo） |
| 个人应用构建 | Calm → Build 工作流 |
| 完整中文本地化 | 5,700+ i18n keys |
| 多平台 | Windows x64 / Linux x64（macOS 待支持） |

## 路线图（按季度）

### Q1（2027-01 ~ 03）：地基 + 信任
- 本地离线语音（sherpa-onnx ASR + whisper.cpp TTS）
- 构建产物瘦身至 300MB 以下
- e2e 测试体系（Playwright）
- 公开 Milestones 和中文文档

### Q2（2027-04 ~ 06）：移动端 + 多 Agent
- PWA 移动端伴侣（任务查看、审批、推送）
- 嵌入式 Claude Code / Codex 子进程运行时
- git-worktree 隔离并行执行

### Q3（2027-07 ~ 09）：插件生态 + 性能
- 外部插件安装器（GitHub / npm 源 + 签名验证）
- 技能市场 UI
- 首屏 < 2s、内存 < 500MB

### Q4（2027-10 ~ 12）：社区 + 企业
- ThWork OS 1.0 正式发布
- 企业 SSO（OIDC/SAML）、审计日志、策略引擎
- 贡献者计划

## 与上游的关系

ThWork OS 基于 [CoWork OS](https://github.com/CoWork-OS/CoWork-OS)（MIT 许可）构建。

- **上游合入策略**：保留 ThWork 品牌/i18n/连接器改动，接受上游新代码和新特性
- **自动同步**：每日 01:00 定时任务拉取上游、合并、构建、发布
- **版本策略**：`0.5.XX-thwork.N`（上游基础版本 + thwork 标识 + 发布序号），1.0 后改为独立版本号

## 技术栈

- **运行时**：Node.js + Electron
- **前端**：React 18 + TypeScript (strict) + Vite
- **后端**：Electron 主进程（1,500+ 模块）
- **测试**：Vitest（2,932 个测试用例，410 个文件）
- **i18n**：自定义 `useI18n()` hook，5,700+ 中文 key
- **CI/CD**：GitHub Actions（13 个 workflow，含 nightly-hardening）
- **打包**：electron-builder（Win x64 / Linux x64）

## 许可

MIT — 免费使用、修改、分发，不附带任何订阅或许可费。
