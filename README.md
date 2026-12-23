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
- 标准本地服务（推荐）：
```bash
python -m http.server 8000
