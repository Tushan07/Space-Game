# 期末提交索引（AI与人工核验用）

- 仓库：https://github.com/Tushan07/Space-Game
- 终期封包：Release v1.0.0（`1839cd0`）
- 增量版本：v1.1.0（物理世界输入 + 证据归档）
- v1.2.0：手势移动修复、捏合满能量超载、护盾/能量道具掉落。
- 在线验收：https://tushan07.github.io/Space-Game/
- 回归测试：https://tushan07.github.io/Space-Game/test-runner.html

## 微实验与证据映射

| 微实验/要求 | 真实证据位置 | 核验方式 |
|---|---|---|
| 环境与测试文件 | `test.js`（`dcf82e9`）、`AGENTS.md` | 打开文件；运行 `test-runner.html` |
| 范围控制 | Issue #1 `【拒绝】加入 3D 渲染效果`（已关闭） | 打开 https://github.com/Tushan07/Space-Game/issues/1 |
| 受控恢复 | `evidence/git-restore-proof.txt` | 查看恢复命令真实输出 |
| 协作与分支 | PR #2 `feat: add DDA algorithm design plan`（已合并） | 打开 https://github.com/Tushan07/Space-Game/pull/2 |
| 回归测试防弹 | `test.js`、`test-runner.html`、`evidence/test-output.txt` | 打开测试页或查看输出文本 |
| 终期封包 | Release v1.0.0（`1839cd0`）+ MIT License | 打开 Releases 页面 |
| 协作微实验/5阶段证据链 | `COLLABORATION_LOG.md`、`BRANCH_DECISION.md` | 对照Issue/PR/commit核验 |
| 需求与边界 | `REQUIREMENTS.md`、`AGENTS.md` | 检查三不原则与验收标准 |
| 工程复盘 | `RETROSPECTIVE.md` | 核对是否对应真实记录 |
| 物理世界输入 | `gesture-input.js`、`index.html`、`evidence/gesture-demo.png` | 静态检查模块与键盘回退；本地摄像头实测 |

## 已核验真实数据

- 回归测试提交：`dcf82e9`
- DDA方案提交：`183c0e8`
- PR #2合并提交：`0416e49`
- Release v1.0.0：`1839cd0`
- 3D拒绝记录：Issue #1
- 受控恢复记录：见 `evidence/git-restore-proof.txt`
