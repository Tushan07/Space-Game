# AI协作规范

- 不引入第三方重型框架。
- 统一变量命名，保持与现有代码一致。
- 禁止AI擅自修改核心碰撞检测逻辑（checkCollision 与 test.js 回归基线）。
- 引入DDA引擎时确保不影响既有碰撞与回归测试逻辑。
- 任何超出当前边界的新增能力（如3D、联机、物理输入扩展）必须先开 Issue 评审；未通过不得直接改核心逻辑。
- 物理输入扩展（摄像头/体感/硬件）必须作为独立输入层模块接入，不得修改碰撞检测和游戏主循环核心逻辑，且必须保留键盘/鼠标/触摸回退。

## 运行与测试
- 在线游戏：https://tushan07.github.io/Space-Game/
- 在线回归测试：https://tushan07.github.io/Space-Game/test-runner.html
- 本地运行：在仓库根目录执行 python -m http.server 8000，打开 http://localhost:8000/index.html
- 手势输入：页面右下角悬浮条“启用手势”；摄像头失败时键盘/触摸回退仍可用

## 关键文件
- index.html：游戏主页面与核心玩法
- gesture-input.js：摄像头手势输入层，只输出手势状态/键盘事件，不改碰撞逻辑
- test.js：核心碰撞回归测试
- test-runner.html：一键运行回归测试页面
- COLLABORATION_LOG.md：5阶段人机协同证据链
