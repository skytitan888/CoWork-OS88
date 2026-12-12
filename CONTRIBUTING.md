# 贡献指南

欢迎为 ThWork OS 做出贡献！

## 开发环境

```bash
# 1. 克隆仓库
git clone https://github.com/skytitan888/ThWorkOS.git
cd ThWorkOS

# 2. 安装依赖
npm install

# 3. 开发模式（热更新）
npm run dev

# 4. 构建
npm run build:electron
npm run build:react
npx electron-builder --win --x64 --publish never --dir --config.npmRebuild=false
```

## 代码规范

- **TypeScript strict 模式**：`noUnusedLocals` 开启，不允许隐式 any
- **测试**：每个新特性必须附带 Vitest 测试用例
- **i18n**：所有用户可见字符串必须通过 `t()` / `tr()` 函数，英文为 fallback
- **ThWork 品牌**：用户可见文本使用 "ThWork"，内部变量/环境变量保持 `COWORK_*` 前缀

## 提交规范

```
feat(memory): add knowledge graph filtering
fix(i18n): missing zh translation for settingsx.update.about
chore: bump version to 0.5.64-thwork.4
```

类型：`feat` / `fix` / `chore` / `docs` / `test` / `refactor` / `perf`

## 测试

```bash
# 全量测试
npx vitest run

# 类型检查
npx tsc -p tsconfig.json --noEmit

# 单个测试文件
npx vitest run src/renderer/i18n
```

全绿标准：tsc 0 errors + 410/410 renderer test files + i18n tests 通过。

## 上游同步

本项目基于 [CoWork OS](https://github.com/CoWork-OS/CoWork-OS) 构建。

```bash
# 拉取上游
git fetch upstream main --tags

# 合并（ThWork 优先策略）
git merge upstream/main --no-commit
# 手动解决冲突：保留 ThWork 品牌/i18n/连接器改动，接受上游新代码
git commit
```

合并后必须运行 `find-missing-zh-en.cjs` 检查是否有新增缺失 i18n key。

## 构建产物

- **不得**提交 >100MB 文件到 git（GitHub pre-receive hook 会拒绝）
- 构建产物放在 `release/` 目录，通过 GitHub Release 上传
- Linux 包必须用 `tar -czf`（真 gzip），不要用 `tar -c -f`
