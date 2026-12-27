# 人机协同证据日志（5阶段证据链）

## 决策1：拒绝加入3D渲染效果（Issue #1）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 评估是否引入3D渲染。接受标准：不得破坏核心回归测试稳定性，不得突破包体与性能边界。 | Issue #1 |
| 方案设计 | 收到“加入3D渲染效果”的提议。 | https://github.com/Tushan07/Space-Game/issues/1 |
| 人类审查 | 拒绝。理由：3D渲染引擎会导致包体积过大、性能下降，严重超出当前工程边界，优先保证核心回归测试稳定性。 | Issue #1 已关闭（Done），截图 evidence/issue-1-reject-3d.png.JPG |
| 差异测试 | 未合入3D代码，维持现有2D核心与回归测试基线。 | test.js（dcf82e9）两项测试通过 |
| 决策归档 | Issue #1 关闭，明确剔除3D范围。 | Issue #1 |

## 决策2：合入DDA动态难度设计（PR #2）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 新增AI动态难度设计说明，要求本地验证且不影响现有测试。 | https://github.com/Tushan07/Space-Game/pull/2 |
| 方案设计 | 在 feature/add-ai-dda 分支提交DDA引擎集成指南。 | commit 183c0e8 |
| 人类审查 | 审查确认仅新增设计与集成说明，不改碰撞检测核心逻辑，符合 AGENTS.md，准备合并。 | PR #2 评论，截图 evidence/pr-2-dda-merged.png.JPG |
| 差异测试 | 本地验证通过，不影响现有测试。 | test.js（dcf82e9）两项测试通过 |
| 决策归档 | 合入 main（0416e49），删除功能分支，发布 v1.0.0（1839cd0）。 | PR #2、Release v1.0.0 |

## 决策3：受控恢复被误删代码（A2）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 单文件误删/误改后，在不破坏历史提交的前提下安全恢复工作区。 | evidence/git-restore-proof.txt |
| 方案设计 | 使用 git restore --worktree 恢复单个文件，而不是硬重置全部提交。 | 终端命令记录 |
| 人类审查 | 确认只恢复目标文件，不影响其他已完成改动。 | git diff 恢复前后对比 |
| 差异测试 | 恢复后回归测试仍通过。 | test-runner.html 两项通过 |
| 决策归档 | 恢复成功并保留证据文本。 | evidence/git-restore-proof.txt |

## 决策4：摄像头手势物理输入与v1.2增量

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 不改核心碰撞逻辑，用摄像头手势驱动飞船并保留键盘/触摸回退；启用手势面板折叠缩放；启用已有护盾/能量道具。 | 增量 Issue、REQUIREMENTS.md |
| 方案设计 | 独立 gesture-input.js 用 MediaPipe Hands 输出连续X坐标与捏合状态；游戏读取 window.__gestureState；复用已有 powerups 与 player.shield。 | gesture-input.js、index.html |
| 人类审查 | 采纳独立输入层与已有道具架子；拒绝重写输入系统、拒绝把道具判断塞进核心碰撞公式、拒绝引入第三方框架。 | commit 历史、AGENTS.md |
| 差异测试 | test-runner.html 两项碰撞回归仍通过；在线验证手势移动、捏合满能量超载、护盾抵挡一次碰撞。 | evidence/test-runner-pass.png.jpg、evidence/gesture-demo.png.jpg |
| 决策归档 | 作为 v1.2.0 增量发布，核心碰撞逻辑未变。 | Release v1.2.0 |

## 决策5：增加重置存档并限制火力最高Lv.3（v1.3.0）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 解决升到Lv.3后无法回到Lv.1的问题，提供“重置存档”入口，并防止无限升级导致射击间隔异常。 | 增量 Issue |
| 方案设计 | 在 index.html 增加 resetProgress()，清空 localStorage 存档与局内状态；upgradeWeapon() 增加 Lv.3 上限。 | index.html |
| 人类审查 | 采纳“重置存档”按钮与本地存档重置；拒绝修改核心碰撞逻辑或引入新库。 | commit 历史 |
| 差异测试 | 重置后星币0、Lv.1、恢复单发；test-runner.html 两项碰撞回归仍通过。 | evidence/test-runner-pass.png.jpg |
| 决策归档 | 作为 v1.3.0 增量发布，核心碰撞逻辑未变。 | Release v1.3.0 |

## 决策6：v1.4.0 单机终局Boss战（第3关触发）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 在不改核心碰撞基线、不引入联机/3D的前提下，为闯关第3关增加终局Boss与三阶段战斗。 | 增量 Issue |
| 方案设计 | 独立Boss状态机接入现有主循环，复用现有距离判定与子弹/粒子系统；Boss投射物标记 `isBossProjectile` 以免干扰通关计数与掉落。 | `index.html` |
| 人类审查 | 采纳单机Boss增量；拒绝联机与3D（违反三不原则并威胁回归基线与静态部署）；拒绝修改 `checkCollision` 公式。 | 增量 Issue、`AGENTS.md` |
| 差异测试 | 第3关击杀满50触发Boss；三阶段切换、Nova扣28血、击败奖励150星币并通关；原有重置存档/火力Lv.3/手势/护盾正常；`test-runner.html` 两项通过。 | 在线验证、`evidence/test-runner-pass.png.jpg` |
| 决策归档 | 作为 v1.4.0 增量发布，核心碰撞逻辑与回归基线未变。 | Release v1.4.0 |


## 决策7：同伴盲测复现与反馈处理（A1/A6）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 让同伴不依赖口头解释，按README和在线地址独立完成试玩与回归复现。 | Issue #8 |
| 方案设计 | 提供在线游戏、在线测试页、仓库地址；同伴记录真实设备、浏览器、操作结果与建议。 | Issue #8 正文 |
| 人类审查 | 回复处理结论：复现结果归档；建议暂不改动核心结构，保持折叠/拖动/缩放与键盘触摸回退。 | Issue #8 评论 |
| 差异测试 | 同伴独立打开 test-runner.html 显示两项通过；记录在 Issue #8。 | Issue #8 |
| 决策归档 | 关闭 Issue #8，并写入 SUBMISSION_INDEX.md 与 README.md 证据表。 | Issue #8 |

## 决策8：3D方案双分支对比与拒绝归档（A3）

| 阶段 | 内容 | 可核验落点 |
|---|---|---|
| 意图声明 | 对3D渲染方案做分支试验，评估包体、性能与回归风险，再决定合并或拒绝。 | Issue #1、PROPOSAL_3D.md |
| 方案设计 | 新建 feature/plan-3d-rejected 分支，提交3D提议文档，并与 main 发起 PR 对比。 | 分支 feature/plan-3d-rejected |
| 人类审查 | 拒绝合并：3D超出三不原则边界，包体积/性能风险高，威胁核心碰撞与回归测试稳定。 | PR #7 评论、Issue #1 |
| 差异测试 | 3D分支不合并，main保持现有2D核心；test-runner.html 两项仍通过。 | test-runner.html |
| 决策归档 | 关闭 PR #7、保留分支与 PROPOSAL_3D.md 作为对比证据，更新 BRANCH_DECISION.md。 | PR #7、BRANCH_DECISION.md |
