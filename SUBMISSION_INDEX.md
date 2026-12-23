# 期末提交索引（人工与AI核验用）

- 仓库：https://github.com/Tushan07/Space-Game
- 在线游戏：https://tushan07.github.io/Space-Game/
- 在线回归测试：https://tushan07.github.io/Space-Game/test-runner.html
- 终期封包：Release v1.0.0（1839cd0）、v1.2.0

## 课程要求与证据映射

| 要求/微实验 | 证据位置 | 核验方式 |
|---|---|---|
| 目标、边界与三不原则 | REQUIREMENTS.md、AGENTS.md、Issue #1、evidence/issue-1-reject-3d.png.JPG | 打开文件；查看 Issue #1 的拒绝理由与截图 |
| 5阶段人机协同证据链 | COLLABORATION_LOG.md | 对照 Issue #1、PR #2、commit、测试记录 |
| 原子提交与受控恢复 | evidence/git-restore-proof.txt | 查看恢复记录文本 |
| 双方案/分支取舍 | BRANCH_DECISION.md、PR #2、Issue #1、evidence/pr-2-dda-merged.png.JPG | 对比 DDA、3D 与手势方案取舍 |
| 系统契约与交接约束 | AGENTS.md、README.md | 检查输入层不得改碰撞逻辑、保留回退 |
| 范围控制与回归测试 | Issue #1、test.js、test-runner.html、evidence/test-runner-pass.png.jpg | 打开在线测试页或查看截图 |
| 阶段交付与复现 | Release v1.0.0、v1.2.0、README.md | 按 README 在线打开或下载 ZIP |
| 工程复盘 | RETROSPECTIVE.md | 核对是否对应真实 Issue/PR/commit |
| 终期工程封包 | .gitignore、MIT License、Release、交付索引 | 检查仓库整洁与可下载版本 |
| 物理世界输入 | gesture-input.js、index.html、evidence/gesture-demo.png.jpg | 在线打开游戏点击“启用手势”实测；查看截图 |

## 已核验真实数据

- 回归测试提交：dcf82e9
- DDA 方案提交：183c0e8
- PR #2 合并提交：0416e49
- Release v1.0.0：1839cd0
- 3D 拒绝记录：Issue #1
- DDA 合并记录：PR #2

## 证据文件清单

- evidence/gesture-demo.png.jpg
- evidence/test-runner-pass.png.jpg
- evidence/issue-1-reject-3d.png.JPG
- evidence/pr-2-dda-merged.png.JPG
- evidence/git-restore-proof.txt
