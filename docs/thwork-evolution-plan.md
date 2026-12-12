# ThWork OS 项目进度分析与可持续进化计划

> 生成日期：2026-12-11 · 当前版本：v0.5.64-thwork.3

---

## 一、当前项目状态

### 代码规模
| 指标 | 数值 |
|---|---|
| 源文件（不含测试） | 2,644 个 |
| 源代码行数 | ~104 万行 |
| 测试文件 | 1,926 个 |
| 测试代码行数 | ~41 万行 |
| 测试/源码比 | ~40%（优秀） |
| i18n 中文 key | **5,732** 个（16 个片段文件） |
| npm 依赖 | 62 个生产 + 26 个开发 |
| Electron 模块 | 1,517 个文件 |
| Renderer 模块 | 748 个文件 |
| 共享类型 | 203 个文件 |

### 已完成的差异化特性
- ✅ 完整中文本地化（5,700+ keys，覆盖所有用户可见页面）
- ✅ ThWork OS 品牌化（logo、UI 文本、托盘菜单、更新器）
- ✅ 411 个内置 API 连接器（agent-public-apis，JSON 打包 235KB）
- ✅ 定时任务系统（每日 01:00 自动同步上游 + 构建 + 发布）
- ✅ 多平台构建（Win x64 397MB + Linux x64 349MB）
- ✅ 任务控制中心（Mission Control：Board/Feed/Ops/Intelligence 多标签）
- ✅ 记忆系统（知识/来源/健康/审阅/编年史，本地嵌入向量）
- ✅ 多渠道网关（WhatsApp/Discord/Teams/飞书/企业微信/Signal/Telegram/Twilio）
- ✅ 计划任务 + 工作流编排（双代理 Worker/Reviewer）
- ✅ 个人应用构建器（Calm → Build）
- ✅ MCP 服务器管理 + Floo 托管注册表

### 上游同步状态
- 最新同步：upstream v0.5.64（含 Proof Lab、Floo MCP、AtlasCloud LLM、Baileys 安全更新）
- 活跃上游分支：`release-0.5.64`、`proof-lab`、`ci-playwright-ubuntu`、`model-dialog-small-screen`
- 依赖机器人活跃：dependabot 定期推送 langium/mermaid 等安全更新

---

## 二、竞品对比（2026-12 实时数据）

### 直接竞品

| 项目 | Stars | 技术栈 | 核心定位 |
|---|---|---|---|
| **OpenClaw** | ~396k | TS + Rust, pnpm monorepo | 全功能 AI Agent 平台 |
| **Zed** | ~97k | Rust | AI 原生 IDE |
| **OpenHands** | ~95k | TS/Python | Agent 开发平台 |
| **LobeHub** | ~87k | Next.js/TS | Super-Agents + 知识图谱 |
| **Cline** | ~72k | TS | 多形态 Agent（SDK/IDE/CLI/桌面） |
| **AnythingLLM** | ~69k | Electron+Next.js | 本地 RAG + Agent |
| **Cherry Studio** | ~54k | Electron 45 + pnpm monorepo | 多模型对话 + 插件生态 |
| **Codewhale** | ~41k | Rust | 多 Agent 舰队 + OS 沙箱 |
| **Paseo** | ~28k | TS | 多 Agent 编排（桌面+**移动端**） |
| **agent-orchestrator** | ~16k | — | 桌面 + **iOS/Android** |
| **cc-haha** | ~16k | Electron | WeChat/飞书/钉钉/Telegram 远程 |
| **Orkas** | ~7.4k | — | 16 个专家 Agent + 定时自动化 |

### ThWork OS 独有优势（竞品没有的）

1. **最完整的中文本地化**：5,700+ i18n keys，绝大多数竞品 en-first 或部分翻译
2. **任务控制中心 + 计划任务一体**：唯一将 Mission Control 看板和 Cron 调度器合并在同一个桌面应用的
3. **411 个内置 API 连接器**：竞品大多让用户自行安装 MCP 服务器，ThWork 直接打包
4. **多渠道聊天网关**：内置 WhatsApp/Teams/飞书/企业微信等，竞品大多没有
5. **成熟的 CI 体系**：13 个 GitHub Actions workflow（含 nightly-hardening、多 OS 安装器冒烟测试）

### 竞品有但 ThWork OS 缺失的（按影响力排序）

| # | 缺失能力 | 代表项目 | 影响 |
|---|---|---|---|
| 1 | **移动端伴侣 App**（iOS/Android） | Paseo, agent-orchestrator, cc-haha | 远程查看/审批任务、移动推送 |
| 2 | **本地免 Key 语音**（离线 ASR+TTS） | Cherry Studio (sherpa-onnx + MLX) | 当前 VoiceService 依赖 ElevenLabs + Whisper（付费云 API） |
| 3 | **嵌入式外部 Agent 运行时** | Cherry Studio, emdash, cc-haha | 在 App 内跑 Claude Code / Codex 子进程，git-worktree 隔离 |
| 4 | **插件/技能市场生态** | OpenClaw skills, Cherry plugins/*, skills-manager | 当前仅有 in-tree 插件，无第三方分发 |
| 5 | **公共路线图 / 里程碑** | Cherry v2.x, LobeHub 10 milestones, OpenClaw VISION.md | 当前 1 star / 0 fork / 0 milestone，信任信号弱 |

---

## 三、技术架构短板

### 3.1 语音服务云依赖
- `VoiceService.ts` 硬编码 ElevenLabs API 和 OpenAI Whisper 端点
- 无离线/本地 fallback，无 MLX/sherpa-onnx 本地推理路径
- 用户必须有付费 API key 才能用语音功能

### 3.2 移动端空白
- 网关层已有 WhatsApp/Teams/飞书/企业微信等通道，但无原生移动 App
- 用户离开电脑后无法查看/审批任务
- cc-haha（16k stars）已证明 WeChat/飞书远程场景有真实需求

### 3.3 外部 Agent 运行时缺失
- 不能像 Cherry Studio 那样在 App 内启动 Claude Code / Codex 子进程
- 没有 git-worktree 隔离并行执行
- 多 Agent 舰队（Codewhale 41k）是趋势，ThWork 停留在单 Agent

### 3.4 插件分发生态
- 当前 `connectors/*/package.json` 有 20 个 in-tree MCP 连接器
- 无外部插件安装/签名/沙箱机制
- 无技能市场（OpenClaw 的 "skills" 已有 396k 生态）

### 3.5 构建产物体积
- Win x64 397MB / Linux x64 349MB
- 对比 Cherry Studio 同类 Electron 应用，体积偏大
- 主要贡献：node-pty (conpty)、pdf.worker.js (2.2MB)、elk-worker.js (1.6MB)、411 API JSON (235KB)
- 无按需加载/懒加载优化

### 3.6 测试盲区
- 2 个上游 electron 平台测试在 Windows 上失败（POSIX 路径假设）
- 无 e2e 测试（Playwright）— 上游有 `ci-playwright-ubuntu` 分支但尚未合入
- 无视觉回归测试

### 3.7 单仓库可见度
- 1 star / 0 fork / 0 open milestone
- 无 CONTRIBUTING.md、无 issue 模板、无中文 README
- 作为 fork 项目缺乏独立身份标识

---

## 四、可持续进化计划（4 个季度）

### Q1（2027-01 ~ 2027-03）：地基加固 + 信任建设

**主题：让 ThWork OS 成为一个"可信、可用、可贡献"的独立项目**

| 周 | 任务 | 验收标准 |
|---|---|---|
| 1-2 | 中文 README + CONTRIBUTING.md + 项目愿景文档（VISION.md） | GitHub 页面可直接理解项目定位 |
| 3-4 | 创建 10 个公开 milestone（对应下方季度目标） | GitHub Milestones 页面可用 |
| 5-6 | 语音服务本地化：集成 sherpa-onnx (ASR) + whisper.cpp 或 Piper (TTS) 作为离线 fallback | 无 API key 时语音可用 |
| 7-8 | 构建产物瘦身：代码分割 + 按需加载 pdf.worker/elk-worker + 评估 411 API 分页加载 | Win 包 < 300MB |
| 9-10 | 合并上游 `ci-playwright-ubuntu` + 启用 e2e CI | GitHub Actions 绿色 |
| 11-12 | 修复 2 个 Windows 平台测试（POSIX 路径假设） | 全平台 tsc + vitest 全绿 |

**Q1 目标：项目从"个人 fork"进化为"有社区面貌的独立项目"**

### Q2（2027-04 ~ 2027-06）：移动端 + 多 Agent

**主题：从桌面单点扩展为"桌面+移动"双端，并引入外部 Agent 运行时**

| 周 | 任务 | 验收标准 |
|---|---|---|
| 1-4 | 移动端 PWA 伴侣（基于 renderer-web 已有基础）：任务查看、审批、推送通知 | PWA 可安装到手机 |
| 5-8 | 原生移动 App 骨架（Expo + React Native）：远程任务监控 + 审批 | iOS/Android 可运行 |
| 9-12 | 嵌入式 Agent 运行时：在 Electron 主进程启动 Claude Code / Codex CLI 子进程，git-worktree 隔离 | 可在 App 内并行跑 2 个 Agent |

**Q2 目标：用户离开电脑后仍能管理任务；支持多 Agent 并行**

### Q3（2027-07 ~ 2027-09）：插件生态 + 性能

**主题：开放插件市场，优化核心性能**

| 周 | 任务 | 验收标准 |
|---|---|---|
| 1-4 | 插件安装器：从 GitHub / npm 安装外部 MCP 服务器 + 签名验证 | `ThWork install plugin <repo>` |
| 5-8 | 技能市场 UI：浏览/搜索/安装 in-tree + 外部技能包 | 类似 OpenClaw skills 但桌面原生 |
| 9-12 | 性能优化：Renderer 首屏 < 2s、内存 < 500MB、冷启动 < 5s | Lighthouse + Electron benchmark |

**Q3 目标：从"功能齐全的单体"进化为"可扩展的插件平台"**

### Q4（2027-10 ~ 2027-12）：社区 + 企业

**主题：建立社区贡献管道 + 企业版差异化**

| 周 | 任务 | 验收标准 |
|---|---|---|
| 1-4 | 首次公开 Release 1.0（含 4 个季度的全部改进） | 下载量 > 1000 |
| 5-8 | 企业功能：SSO (OIDC)、审计日志、策略引擎、数据驻留选项 | 可通过 SAML 登录 |
| 9-12 | 贡献者计划：2 个外部贡献者 + 1 个翻译 PR 合入 | 社区自运转 |

**Q4 目标：ThWork OS 1.0 正式发布，具备企业级可用性**

---

## 五、每季度的不变量（Guardrails）

以下约束在所有季度中持续生效：

1. **ThWork 品牌优先**：上游合入时保留 ThWork 品牌/i18n 改动，不接受 CoWork 覆盖
2. **100MB 红线**：任何 >100MB 文件不得进入 git，构建产物走 GitHub Release
3. **版本策略**：`0.5.XX-thwork.N`（上游基础版本 + thwork 标识 + 发布序号），1.0 后改为 `1.0.X`
4. **代理配置**：git proxy `localhost:29758` 在 repo-level `.git/config`，定时任务 prompt 含自动检测
5. **i18n 完整性**：每次上游合入后运行 `find-missing-zh-en.cjs`，确保无新增缺失 key
6. **全绿标准**：tsc 0 errors + 410/410 renderer test files + i18n tests 通过才能发布
7. **定时任务**：每日 01:00 自动同步上游 + 构建 + 发布（当前已配置）

---

## 六、立即可执行的下一步（本周）

| 优先级 | 任务 | 预计工时 |
|---|---|---|
| P0 | 创建 GitHub Milestones（对应 Q1 目标） | 2h |
| P0 | 中文 README + VISION.md 发布到仓库 | 4h |
| P1 | 评估 sherpa-onnx 在 Electron 中的集成路径（Rust N-API vs WASM） | 4h |
| P1 | 评估 renderer-web → PWA 的可行性和最小改动量 | 2h |
| P2 | 构建产物体积分析（webpack bundle analyzer + asar 内容审计） | 3h |
| P2 | 将 `find-missing-zh-en.cjs` 加入上游合入后的自动检查脚本 | 1h |

---

*文档结束*
