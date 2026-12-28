# Space-Game · AI Space Defender（星际防线：能量超载）

> 基于纯原生 HTML5 Canvas 开发的 AI 驱动 2D 太空射击游戏，包含动态难度（DDA）设计、双模式玩法、局外成长系统、摄像头手势物理交互与回归测试套件。

<p align="center">
  <a href="https://tushan07.github.io/Space-Game/"><strong>🎮 在线试玩</strong></a> ｜
  <a href="https://tushan07.github.io/Space-Game/test-runner.html"><strong>✅ 在线回归测试</strong></a> ｜
  <a href="https://github.com/Tushan07/Space-Game/releases"><strong>📦 Release 版本</strong></a>
</p>

---

## 📌 项目简介

本项目是一个纯原生 HTML5 Canvas 射击游戏，不引入第三方重型框架。当前版本包含：

- **双模式玩法**：无尽模式（极速射爆）+ 闯关模式（三关剧情战役：阿尔法-岩石星、贝塔-赤焰星、伽马-深寒星）。
- **局外成长系统**：星币掉落、火力升级（Lv.1 单发 / Lv.2 双发 / Lv.3 三向散射，最高 Lv.3）、本地存档、重置存档。
- **战斗与反馈**：自动射击、追踪陨石、连击倍率、能量核心、全屏超载 Nova、护盾/能量道具、粒子与屏幕震动、结算复盘文本。
- **DDA 动态难度设计**：通过 PR #2 合入 DDA 设计/集成指南；`AGENTS.md` 约束不得破坏核心碰撞检测与既有回归测试。
- **物理世界手势输入**：基于 MediaPipe Hands 摄像头识别，手掌左右移动驱动飞船，拇指与食指捏合在满能量时释放超载；手势面板默认折叠、可拖拽、三档缩放，并保留鼠标/触摸/键盘回退。
- **回归测试套件**：`test.js` 保护核心碰撞逻辑；`test-runner.html` 支持在线一键执行并展示两项断言结果。

---

## 🚀 快速开始与在线验收

> 已废弃旧版“复制 `test.js` 到 F12 控制台”的方式；统一改为打开 `test-runner.html` 一键执行。

### 推荐：在线直接打开（手机/机房电脑均可，支持摄像头手势）

- **在线游戏**：https://tushan07.github.io/Space-Game/
- **在线回归测试**：https://tushan07.github.io/Space-Game/test-runner.html
- **发布版本**：https://github.com/Tushan07/Space-Game/releases

在线测试预期结果：页面显示两项 **✅ 通过**
- `测试1（正常碰撞）：✅ 通过`
- `测试2（边界擦肩）：✅ 通过`

### 本地运行（可选，基础键盘/触摸可双击打开）

- 基础体验：可直接双击 `index.html` 用键盘/触摸玩（摄像头手势需要 `localhost` 或 HTTPS 环境）。
- 标准本地服务（推荐）：终端执行 `python -m http.server 8000`，然后打开 `http://localhost:8000/index.html`；测试打开 `http://localhost:8000/test-runner.html`。

> 在线地址为 HTTPS，可直接调用摄像头；本地如遇摄像头权限问题，请使用 `localhost` 或在线地址。

---

## 🎮 操作说明

| 操作 | 说明 |
|---|---|
| 移动飞船 | 鼠标/触摸横向拖动；键盘 `←` / `→`；摄像头手掌左右移动 |
| 射击 | 自动射击，随火力等级变化 |
| 释放全屏超载 | 能量满 100 后点击屏幕、按 `Space`，或手势捏合 |
| 护盾/能量道具 | 击毁陨石概率掉落；金色护盾抵挡一次碰撞，橙色道具增加能量 |
| 重置存档 | 主菜单点击“重置存档”，确认后星币、最高分清零，火力回到 Lv.1 |
| 手势面板 | 右下角悬浮条：启用手势、`+ / –` 折叠展开、`⤢` 切换大小、拖动顶部移动 |
| 终局Boss | 闯关第3关击杀满50后出现；顶部显示三阶段Boss血条，Nova可对其造成核心伤害 |

---

## 🛡️ 三不原则（Out-of-Scope）

1. 不引入第三方重型框架。
2. 不开发联机对战功能。
3. 不加入复杂的 3D 渲染模型（Issue #1 已明确拒绝）。

---

## 🧭 版本演进

| 版本 | 主要内容 |
|---|---|
| **v1.0.0** | 基础双模式、星币与火力升级、碰撞回归测试、MIT License、Release 封包 |
| **v1.2.0** | 摄像头手势联动修复、手势面板折叠/拖拽/缩放、护盾/能量道具启用、连击/进度/拾取飘字、在线测试页与证据包 |
| **v1.3.0** | 主菜单“重置存档”（星币/最高分归零、火力回 Lv.1）；火力上限锁定 Lv.3，防止无限升级导致射击间隔异常 |
| **v1.4.0** | 闯关第3关新增终局Boss“深寒核心母舰”：三阶段弹幕/追踪/狂暴，Nova可造成28点伤害，击败奖励150星币并通关；核心碰撞与回归基线不变 |

---

## 🧪 课程微实验与人机协同证据总表

| 课程要求 / 微实验 | 仓库证据位置 | 核验说明 |
|---|---|---|
| 目标、边界与三不原则 | `REQUIREMENTS.md`、`AGENTS.md`、Issue #1 | 查看验收标准、AI 约束与拒绝 3D 理由 |
| 5 阶段人机协同证据链 | `COLLABORATION_LOG.md` | 意图声明→方案设计→人类审查→差异测试→决策归档 |
| A1 运行、完成标准与首次交接 | `README.md`、`REQUIREMENTS.md`、`AGENTS.md` | 在线可运行、验收标准与交接说明 |
| A2 差异审查、提交与受控恢复 | `evidence/git-restore-proof.txt`、`test.js`、commit `dcf82e9` | 查看恢复记录与回归测试提交 |
| A3 两套方案/分支取舍 | `BRANCH_DECISION.md`、PR #2、Issue #1 | 对比 DDA、3D、手势方案取舍 |
| 微实验：范围控制（拒绝 3D） | Issue #1、`evidence/issue-1-reject-3d.png.JPG` | Issue 已关闭，拒绝理由与截图 |
| 微实验：分支协作（PR 合并） | PR #2、commit `183c0e8`、merge `0416e49`、`evidence/pr-2-dda-merged.png.JPG` | `feature/add-ai-dda` 合入 `main` |
| A4 系统契约与无损交接 | `AGENTS.md`、`gesture-input.js`、`README.md` | 输入层独立、不改碰撞逻辑、保留回退 |
| A5 范围控制、集成与回归测试 | `test.js`、`test-runner.html`、`evidence/test-runner-pass.png.jpg` | 在线一键跑回归，两项通过 |
| A6 阶段交付与开放协作 | Release v1.0.0 / v1.2.0 / v1.3.0、在线地址、README | 在线可复现，版本封包可下载 |
| A7 工程复盘 | `RETROSPECTIVE.md` | 对应真实 Issue/PR/commit |
| A8 终期工程封包 | `.gitignore`、MIT License、Releases、`SUBMISSION_INDEX.md` | 仓库整洁、版本可下载、证据索引齐全 |
| 物理世界手势输入 | `gesture-input.js`、`index.html`、`evidence/gesture-demo.png.jpg` | 在线启用手势实测；面板折叠缩放；键盘/触摸可回退 |
| v1.3.0 重置存档与火力上限 | `index.html`、`REQUIREMENTS.md`、`COLLABORATION_LOG.md` 决策5 | 重置后星币0/Lv.1；Lv.3 封顶 |
| v1.4.0 终局Boss战 | `index.html`、`REQUIREMENTS.md`、`COLLABORATION_LOG.md` 决策6 | 第3关满50触发；三阶段；Nova伤害；核心碰撞与回归测试不变 |
| A1/A6 同伴盲测复现 | Issue #8（同伴反馈） | 同伴真实设备试玩并复现两项回归测试，已回复处理并关闭 |
| A3 被拒绝分支对比 | feature/plan-3d-rejected、PR #7、PROPOSAL_3D.md | 3D方案分支试验后拒绝合并，保留分支与PR证据 |
| A4 无损交接验证 | `HANDOFF_VERIFICATION.md`、`AGENTS.md` | 仅凭文档5分钟接手运行与复现测试的检查清单 |

> **evidence 文件名说明**：由于手机压缩上传，部分图片实际保留为 `*.png.jpg` / `*.png.JPG` 双后缀，均能正常显示。文档路径已与仓库真实文件名完全一致。

---

## 📁 关键文件与交付物索引

- `index.html`：游戏主页面与核心玩法
- `gesture-input.js`：摄像头手势输入层（独立模块，不改碰撞逻辑，保留回退）
- `test.js`：核心碰撞回归测试
- `test-runner.html`：一键在线回归测试页
- `AGENTS.md`：AI 协作规范、边界约束与交接说明
- `REQUIREMENTS.md`：需求与各版本验收标准
- `COLLABORATION_LOG.md`：5 阶段人机协同证据链
- `BRANCH_DECISION.md`：方案与分支取舍
- `RETROSPECTIVE.md`：工程复盘
- `SUBMISSION_INDEX.md`：期末提交总索引
- `evidence/`：截图与受控恢复证据
- `HANDOFF_VERIFICATION.md`：A4 无损交接验证清单
- `PROPOSAL_3D.md`：A3 被拒绝3D方案提议（位于 feature/plan-3d-rejected 分支）

### `evidence/` 实际文件清单
- `evidence/gesture-demo.png.jpg`
- `evidence/test-runner-pass.png.jpg`
- `evidence/issue-1-reject-3d.png.JPG`
- `evidence/pr-2-dda-merged.png.JPG`
- `evidence/git-restore-proof.txt`

---

## 📜 许可证

本项目遵循 **MIT License**。

## 独立微实验记录仓库
- 仓库：https://github.com/Tushan07/human-ai-programming-labs
- 独立基线测试：https://tushan07.github.io/human-ai-programming-labs/baseline/test-runner.html
