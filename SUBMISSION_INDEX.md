# 期末提交索引（人工与AI核验用）

- 仓库：https://github.com/Tushan07/Space-Game
- 在线游戏：https://tushan07.github.io/Space-Game/
- 在线回归测试：https://tushan07.github.io/Space-Game/test-runner.html
- 终期封包：Release v1.0.0（1839cd0）、v1.2.0、v1.3.0、v1.4.0

## 课程要求与证据映射

| 要求/微实验 | 证据位置 | 核验方式 |
|---|---|---|
| 目标、边界与三不原则 | REQUIREMENTS.md、AGENTS.md、Issue #1、evidence/issue-1-reject-3d.png.JPG | 打开文件；查看 Issue #1 的拒绝理由与截图 |
| 5阶段人机协同证据链 | COLLABORATION_LOG.md | 对照 Issue、PR、commit、测试记录 |
| A1 运行、完成标准与首次交接 | README.md、REQUIREMENTS.md、Issue #8（同伴反馈）、HANDOFF_VERIFICATION.md | 在线可运行；同伴真实设备复现；文档自包含交接 |
| A2 差异审查、提交与受控恢复 | evidence/git-restore-proof.txt、test.js、commit dcf82e9 | 查看恢复记录文本与回归测试提交 |
| A3 两套方案/分支取舍 | BRANCH_DECISION.md、PR #2（合并）、PR #7（拒绝不合并）、Issue #1、PROPOSAL_3D.md | 对比 DDA、3D、手势、Boss 方案取舍；被拒分支保留 |
| A4 系统契约与无损交接 | AGENTS.md、HANDOFF_VERIFICATION.md、gesture-input.js、README.md | 输入层独立、不改碰撞逻辑、保留回退；5分钟接手验证 |
| A5 范围控制、集成与回归测试 | Issue #1、test.js、test-runner.html、evidence/test-runner-pass.png.jpg | 在线一键跑回归，两项通过 |
| A6 阶段交付与开放协作 | Release v1.0.0/v1.2.0/v1.3.0/v1.4.0、README.md、Issue #8（同伴反馈） | 版本可下载；同伴盲测反馈已回复关闭 |
| A7 工程复盘 | RETROSPECTIVE.md | 核对是否对应真实 Issue/PR/commit |
| A8 终期工程封包 | .gitignore、MIT License、Releases、SUBMISSION_INDEX.md | 仓库整洁、版本可下载、证据索引齐全 |
| 微实验：拒绝3D范围控制 | Issue #1、evidence/issue-1-reject-3d.png.JPG | Issue 已关闭，截图与理由一致 |
| 微实验：分支协作 | PR #2、commit 183c0e8、merge 0416e49、evidence/pr-2-dda-merged.png.JPG | feature/add-ai-dda 合入 main |
| 微实验：同伴盲测复现 | Issue #8（同伴反馈） | 同伴真实设备试玩并复现两项回归测试，已回复关闭 |
| 物理世界手势输入 | gesture-input.js、index.html、evidence/gesture-demo.png.jpg | 在线打开游戏点击“启用手势”实测；面板折叠缩放；键盘/触摸可回退 |
| v1.4.0 终局Boss战 | index.html、REQUIREMENTS.md、COLLABORATION_LOG.md 决策6 | 闯关第3关击杀满50触发；三阶段弹幕；Nova造成28点伤害；击败奖励150星币并通关 |

## 已核验真实数据

- 回归测试提交：dcf82e9
- DDA 方案提交：183c0e8
- PR #2 合并提交：0416e49
- Release v1.0.0：1839cd0
- 3D 拒绝记录：Issue #1
- 3D 分支拒绝 PR：PR #7
- 同伴盲测记录：Issue #8
- DDA 合并记录：PR #2

## 证据文件清单

- evidence/gesture-demo.png.jpg
- evidence/test-runner-pass.png.jpg
- evidence/issue-1-reject-3d.png.JPG
- evidence/pr-2-dda-merged.png.JPG
- evidence/git-restore-proof.txt

## 独立微实验记录仓库
- https://github.com/Tushan07/human-ai-programming-labs
- 在线基线测试：https://tushan07.github.io/human-ai-programming-labs/baseline/test-runner.html
