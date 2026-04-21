# 🐕 My Dog - 144Hz 小游戏

一个基于 HTML5 Canvas 和 JavaScript 开发的 144Hz 高性能横版过关游戏。

## 📚 教程来源

本项目根据以下平台的教程复现学习：

- **B站视频**：[My Dog 144Hz 游戏开发教程](https://www.bilibili.com/video/BV1qG4y1v7R9/?spm_id_from=333.999.0.0&vd_source=a448ed91793bc51a38a7000bb883b6c9)

- **YouTube 视频**：[My Dog 144Hz Game Development Tutorial](https://www.youtube.com/watch?v=GFO_txvwK_c)

## 🎮 游戏特性

- ⚡ 144Hz 高刷新率支持
- 🎨 多层视差背景效果
- 🐕 可爱的狗狗角色动画
- 👾 多种敌人类型（飞行、地面、攀爬）
- 💥 粒子系统和碰撞特效
- 🏆 分数统计系统
- 📱 响应式布局设计

## 🎯 游戏操作

| 按键 | 功能 |
|------|------|
| ⬆️ 上箭头 | 跳跃 |
| ⬇️ 下箭头 | 下蹲 / 俯冲攻击（空中） |
| ⬅️ 左箭头 | 向左移动 |
| ➡️ 右箭头 | 向右移动 |
| Enter | 滚动攻击 / 火焰攻击 |
| D 键 | 开启/关闭调试模式 |
| 空格键 | 游戏结束后重新开始 |

## 🚀 运行方式

1. 克隆项目到本地
2. 使用任意 HTTP 服务器运行（如 Live Server、Python http.server 等）
3. 在浏览器中打开 `09/index.html`

```bash
# Python 方式启动
cd 09
python -m http.server 8000
# 访问 http://localhost:8000
```

## 📁 项目结构

```
my-dog-144hz/
├── 09/
│   ├── index.html          # 主页面
│   ├── main.js             # 游戏主逻辑
│   ├── player.js           # 玩家角色
│   ├── playerStates.js     # 角色状态机
│   ├── enemies.js          # 敌人类
│   ├── background.js       # 背景系统
│   ├── particles.js        # 粒子系统
│   ├── collisionAnimation.js  # 碰撞特效
│   ├── floatingMessages.js    # 浮动文字
│   ├── input.js            # 输入处理
│   ├── UI.js               # 用户界面
│   ├── style.css           # 样式文件
│   └── 09/                 # 游戏资源图片
└── README.md
```

## 🛠️ 技术栈

- HTML5 Canvas
- JavaScript (ES6+)
- CSS3
- 无外部依赖，纯原生实现

## 📝 学习心得

通过复现这个教程，我学习了：

- Canvas 游戏开发基础
- 状态机模式的应用
- 面向对象编程思想
- 游戏循环和帧率控制
- 碰撞检测算法
- 粒子系统实现

## 📄 License

MIT License

---

> 💡 如果你觉得这个项目对你有帮助，欢迎 Star！
