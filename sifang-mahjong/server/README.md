# 四方雀馆 · 独立 HTTPS 后端

这是现有牌桌 Worker 的独立 Linux HTTP 服务适配器，仍复用同一套麻将规则和房间 API，适用于 Node.js 20+ 与 Python 3（标准库 SQLite）。不依赖任何 npm 包或第三方游戏数据服务。

## 运行

从仓库 `sifang-mahjong` 目录启动：

```sh
SF_HOST=127.0.0.1 SF_PORT=19671 SF_DATABASE=/var/lib/sifang-mahjong/rooms.sqlite node server/server.mjs
```

默认只监听回环地址。使用独立、配置有效证书的 HTTPS 反向代理对外发布 **仅 /api/room**，保持原有其他应用和防火墙规则不变。验证之后，才可更新 QkPay 已签名清单的 `api_host`。不要使用证书警告跳过、静态网页冒充 API、客户端自建牌局或绕开 QkPay 的权限校验。

## 自检

```sh
curl -fsS http://127.0.0.1:19671/api/room
SF_TEST_HTTP=http://127.0.0.1:19671/api/room node server/full-round.test.mjs
```

该测试创建测试房，四个独立座位凭证分别加入并出牌，四川、东北、经典三种模式各完整打完一局，验证隐藏手牌、四人状态同步、结算一致及下一局积分保留，然后退出测试房。生产使用独立 SQLite 文件；旧托管服务的房间不会自动迁移。闲置房 24 小时失效并按小时清理。游戏服务日志仅打印请求方式、路径和状态，不打印玩家凭证、手牌和请求正文。
