# ThWork OS

<p align="center">
  <img src="src/renderer/public/thwork-os-logo-main.svg" alt="ThWork OS" width="120">
</p>

<h3 align="center">开源 AI Agent 桌面应用 — 每个操作可见、可控、可审批。</h3>

<p align="center"><strong>模型你选，其余全在你手里。</strong></p>

<p align="center">
  <a href="https://github.com/skytitan888/ThWorkOS"><img src="https://img.shields.io/badge/GitHub-ThWorkOS-blue" alt="GitHub"></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/version-0.5.64-green" alt="Version">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS-lightgrey" alt="Platform">
</p>

---

ThWork OS 是一款基于 [CoWork-OS](https://github.com/CoWork-OS/CoWork-OS) 的开源 AI Agent 桌面应用（Electron + React + TypeScript），支持 macOS 和 Windows。它帮你做真实的工作：文件、文档、浏览器、收件箱、定时任务。

**核心特性：**
- 自带 API key（OpenAI、Anthropic、Gemini、OpenRouter）或本地模型（Ollama / LM Studio）
- 每一步操作实时可见，风险操作（发送、网络、凭证）必须审批
- 工作区、记忆、技能、历史全在本地
- 通过 WhatsApp、Telegram、Slack、Discord 等渠道远程交互
- 内置 150+ 自动化技能
- 多 Agent 协作、任务控制、实时语音
- **简体中文本地化**（内置 i18n，可在设置中切换）

## 安装

**Windows (64-bit)**：从 [GitHub Releases](https://github.com/skytitan888/ThWorkOS/releases) 下载 ZIP 包，解压后运行 `ThWorkOS.exe`。

**macOS (Apple Silicon)**：下载 DMG，拖到 Applications，首次打开在 系统设置 → 隐私与安全性 中允许。

**从源码运行：**

```bash
git clone https://github.com/skytitan888/ThWorkOS.git
cd ThWorkOS
npm install
npm run build
npx electron .
```

## 快速开始

1. **打开 ThWork OS**，首次启动会引导你选择 AI 模型提供商
2. **描述任务**，例如"帮我整理 ~/Downloads 里最近 10 份发票做成表格"
3. **观察并审批** — 时间线实时展示每一步，风险操作暂停等待你的确认

## 项目结构

```
src/
├── electron/       # 主进程（Electron）
├── renderer/       # 前端 UI（React + TypeScript）
│   ├── i18n/       # 国际化和中文本地化
│   └── components/ # UI 组件
├── shared/         # 共享类型和工具
└── host/           # 浏览器 host 服务
```

## 开发

```bash
# 类型检查
npx tsc -p tsconfig.json --noEmit

# 运行测试
npx vitest run src/renderer

# 代码检查
npx oxlint src -c .oxlintrc.json --tsconfig tsconfig.json

# 完整构建
npm run build:electron
npm run build:react

# 打包
npm run package:win:x64
```

## 上游同步

本项目基于 [CoWork-OS](https://github.com/CoWork-OS/CoWork-OS) 开发。上游更新通过 `git fetch upstream && git merge upstream/main` 合并，冲突解决时保留我们的 i18n 中文和 ThWork 品牌改动。
## 路线图

详细规划见 [docs/thwork-evolution-plan.md](docs/thwork-evolution-plan.md)，项目愿景见 [docs/VISION.md](docs/VISION.md)。

当前 GitHub Milestones：
- **Q1（2027-01~03）**：文档与信任建设 / 语音本地化 / 构建瘦身 / e2e 测试
- **Q2（2027-04~06）**：移动端伴侣 / 嵌入式 Agent 运行时
- **Q3（2027-07~09）**：插件市场 / 性能优化
- **Q4（2027-10~12）**：企业功能 / 社区与 1.0 发布

## 许可证

MIT License。基于 [CoWork-OS](https://github.com/CoWork-OS/CoWork-OS)（MIT）。
