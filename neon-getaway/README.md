# 霓虹夜逃 · Neon Getaway

[打开手机试玩版](https://bu-qi.github.io/games/neon-getaway/?v=4)

原创虚构海滨城市的单人 3D 动作游戏。手机横屏、竖屏和桌面浏览器均可操作。含风格化格斗、车辆犯罪和警车追捕。面向成年玩家，可选的夜店剧情包含恋爱对白、接吻和性健康话题。可在暂停菜单关闭血迹与击倒特写。

## 角色近景

[直接查看林越、薇拉和西港拳手](https://bu-qi.github.io/games/neon-getaway/?v=4#cast)。轻点两侧的箭头切换人物，右上角切换正脸、侧脸和全身。支持 WebGL 的设备可左右拖动模型，兼容模式显示同款角色的预渲染图。下图左侧为 V3，右侧为 V4，在相同光照与镜头下渲染。

![林越和薇拉的两版模型](compare.webp?v=4)

## 玩法

* 开始游戏进入「落日取货」。穿过金色光圈取走账本，甩掉警车后去车行。共五份委托，最终一份有两个结局。
* 左侧转向，右侧油门和刹车。长按刹车倒车。车速低于 28 km/h 后可以下车。走近停下的车辆即可换乘。空白区域拖动镜头。
* 点击小地图设置路线。右上角的手机可以联系车行、召车、接任务、进入街头擂台，或进入夜店支线。血条耗尽或遭警方持续围堵将扣除一部分游戏货币。
* 夜店可从标题画面单独进入。可选两首曲子，光环重合时点击爱心。亲密桥段支持暂停、减速、停止与跳过。收集六种相处回忆，查看次日消息。科普手记可选读。
* 桌面可用 WASD、方向键、鼠标拖动、F 上下车、空格出拳或踩拍、Q 氮气、E 互动、M 地图、P 手机、Esc 暂停。步行时按 Q、R 可以转镜头。

## 运行

建议使用支持 WebGL 的现代浏览器。设备禁用 WebGL 时自动采用俯视兼容模式，任务和控制保持一致，夜店舞蹈和露台动画采用本作 3D 场景预渲染的无声视频，音乐和控制独立运行。源文件和依赖在同一目录中，开发时在本目录运行 `python3 -m http.server 8080`，访问 `http://localhost:8080/`。读取进度不需要登录。货币、改装、已完成委托、收集和剧情分支通过本机 localStorage 保存，不跨设备同步。重新加载页面不会保留途中位置。

场景与人物采用程序化几何、骨骼动画和着色器，路灯、树木等小型道具仅用于装饰。动作、追捕与车损按街机规则简化。角色的面部纹理、过场插画和两首配乐为本作生成。Three.js r160 的 MIT 许可在 THREE-LICENSE.txt。

## 夜间手记参考

- [RAINN 对同意和身体反应的说明](https://rainn.org/share-the-facts/consent-101-respect-boundaries-and-building-trust)
- [NHS 对阴道干涩的说明](https://www.nhs.uk/symptoms/vaginal-dryness/)
- [NHS 对阴道痉挛的说明](https://www.nhs.uk/conditions/vaginismus/)
- [世界卫生组织关于安全套的资料](https://www.who.int/zh/news-room/fact-sheets/detail/condoms)
- [世界卫生组织关于性传播感染的资料](https://www.who.int/zh/news-room/fact-sheets/detail/sexually-transmitted-infections-%28stis%29)
