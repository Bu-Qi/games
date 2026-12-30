# 铁骑长风 · Windriders

[手机试玩](https://bu-qi.github.io/games/windriders/)

原创单机 3D 骑战小游戏。横屏视野更宽，竖屏也可操作。战功、解锁进度、试炼纪录和设置保存在当前浏览器中。进入网页后，轻触战马可开启配乐，左右拖动可旋转查看骑手。

## 骑战

| 手机 | 键盘 | 效果 |
| --- | --- | --- |
| 左侧摇杆 | WASD 或方向键 | 上推前进，左右转向，下拉倒退 |
| 挥砍 | 空格 | 长按连击。松开摇杆时会追击最近敌人 |
| 射箭 | F | 瞄准最近敌人，消耗的箭矢自动补充 |
| 冲锋 | 左 Shift | 加速撞击沿途敌人，冲锋期间免伤 |
| 军旗 | Q | 切换随行与突击 |
| 暂停 | Esc | 调节配乐、音效和画质 |

在白狼渡熟悉骑射，到苍云关应对分散弓手，最后在落日原击败重骑统领。三战全胜后开放百骑试炼。每场结算的战功可在军营用于强化偃月刀、明光甲和赤羽卫。

## 运行

使用支持 WebGL 2 和 Web Audio 的现代浏览器。仓库目录下运行 `python3 -m http.server 8000`，访问 `http://localhost:8000/windriders/`。页面直接加载同目录的静态资源，无需构建、服务器 API 或第三方 CDN。

## 内容与许可

模型、动态披风、战场与动画由游戏代码生成。战斗音乐和营地音乐为本游戏生成的原创器乐，使用 Sound 制作并剪辑。马蹄和交锋音效由 Web Audio 合成。

- Three.js r170 随附 MIT 许可，见 [THREE-LICENSE.txt](THREE-LICENSE.txt)。
- Ma Shan Zheng 字体子集随附 SIL Open Font License 1.1，见 [MA-LICENSE.txt](MA-LICENSE.txt)。
