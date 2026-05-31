# 待办与已知问题

记录这个项目当前还不完整、需要后续(尤其是接后端时)处理的事项。

---

## 🚫 假功能(模板演示性占位,实际不工作)

### 发布页 `pages/release/`

`release()` 和 `saveDraft()` 只是 `wx.reLaunch` 跳回首页,**不调任何接口、不保存任何数据**。

**表单读取也是空的** —— UI 控件能输入,但 js 里没有任何 `onChange` 收值:
- `t-textarea` 描述框(`pages/release/index.wxml:9`)— 输入了但没读
- `t-check-tag` 标签(`pages/release/index.wxml:14`)— 选中了但没读
- `t-cell` 位置(`pages/release/index.wxml:19`)— 点击只弹个 toast,没真获取位置
- `t-upload` 图片(`pages/release/index.wxml:5`)— 临时存在 `originFiles` state,页面退出就没了

**接后端时需要做的**:
1. 给 textarea 加 `bind:change` 把描述存到 data
2. 给 check-tag 加 `bind:change` 收集选中的标签
3. 给 cell 接微信定位 API `wx.getLocation`
4. `release()` 函数里调:
   - `POST /api/upload` 把每张图片传到云存储,拿到永久 URL
   - `POST /api/release` 提交 `{images, desc, tags, location}` 数据
5. 首页 `/home/cards` 接口要返回真实发布列表(按时间倒序),包括用户刚发的内容

### 个人信息编辑页 `pages/my/info-edit/`

只读不存。"保存"按钮在代码里**没有对应的接口调用**,需新增 `POST /api/savePersonalInfo`。

### 聊天 `pages/chat/`

完全是 mock 模拟:
- `mock/chat.js` 里硬编码 5 个联系人
- WebSocket 用 `MockSocketTask` 假实现,`send()` 后 3 秒固定回复 "收到/好的/知道了/👌OK"
- 接真后端时:服务端要起 WebSocket 服务(参考 CloudBase HTTP 云函数监听 9000 端口),前端把 `mock/chat.js` 换成真 `wx.connectSocket`

---

## 🐛 已知 bug(不影响主流程,但要修)

### 1. 消息页跳转聊天页 query 拼错

文件:`pages/message/index.js:90`

```js
wx.navigateTo({ url: `/pages/chat/index?userId${userId}` })
```

少了 `=`,应该是 `?userId=${userId}`。当前不影响功能(因为聊天页数据靠 eventChannel 推),但 url 不规范。

### 2. config 字段名不一致

- `config/index.js` 用 `useMock`(没人用)
- `config.js`(根目录)用 `isMock`(实际生效的)

后续如果用 `config/index.js` 那个会踩坑。建议**删掉 `config/index.js`,只保留根目录的 `config.js`**。

### 3. 聊天页 socket 空指针隐患

`pages/message/index.js:5` 和 `pages/chat/index.js:3` 在文件顶部就 `const { socket } = app.globalData`,但 `app.js` 的 `connect()` 是异步的(mock 中 `delay(1000)` 才触发 `onopen`)。冷启动直接进消息页可能 `socket` 还是 null,调用 `socket.onMessage(...)` 报错。

修法:把 `const { socket }` 改成在每个用到的地方 `getApp().globalData.socket`,并加 null 判断或 `nextTick`。

---

## 🔌 接后端清单(从 mock 反推)

### 已有 mock 路径(对接时直接对应)

| 方法 | 路径 | 用途 | 调用点 |
|------|------|------|--------|
| GET | `/home/swipers` | 首页轮播 | `pages/home/index.js` |
| GET | `/home/cards` | 首页卡片(信息流) | `pages/home/index.js` |
| GET | `/login/getSendMessage` | 发送验证码短信 | `pages/login/login.js` |
| GET | `/login/postCodeVerify` | 验证码登录 | `pages/loginCode/loginCode.js` |
| POST | `/login/postPasswordLogin` | 密码登录 | `pages/login/login.js` |
| GET | `/api/genPersonalInfo` | 个人资料 | `pages/my/index.js`、`pages/my/info-edit/index.js` |
| GET | `/api/getServiceList` | 我的页服务宫格 | `pages/my/index.js` |
| GET | `/api/searchHistory` | 搜索历史 | `pages/search/index.js` |
| GET | `/api/searchPopular` | 热门搜索 | `pages/search/index.js` |
| GET | `/dataCenter/member` | 数据中心 - 概览 | `pages/dataCenter/index.js` |
| GET | `/dataCenter/interaction` | 数据中心 - 互动 | `pages/dataCenter/index.js` |
| GET | `/dataCenter/complete-rate` | 数据中心 - 完播率 | `pages/dataCenter/index.js` |
| GET | `/dataCenter/area` | 数据中心 - 地区 | `pages/dataCenter/index.js` |

### 需要新增的接口(代码里有功能但无 mock/无后端)

- `POST /api/savePersonalInfo` — 保存个人资料
- `POST /api/upload` — 图片上传(发布页/相册墙都要用)
- `POST /api/release` — 发布动态
- `POST /api/saveDraft` — 存草稿
- (建议)`POST /api/search` — 执行搜索
- (建议)`DELETE /api/searchHistory` — 删除搜索历史
- WebSocket — 聊天实时通信

### 接后端时要改前端的 4 处

1. `config.js` 填 `baseUrl`,关 `isMock`
2. `api/request.js:25` 的 `if (res.code === 200)` 判断 —— 真后端响应是 `{statusCode, data}`,要改成判 `res.statusCode` 或 `res.data.code`
3. `app.js` 的 `import Mock` 和 `Mock()` 调用直接删掉
4. 微信公众平台 → 开发设置 → 服务器域名,加 request / socket / uploadFile 三个域名

---

## 📦 已经做过的工程优化

(2026-05-31 启动超时修复)
- `app.json` 加 `lazyCodeLoading: requiredComponents`
- `app.js` 用 `setTimeout(0)` 异步注册 mock(避免 305KB 的 `mock/mock.js` 阻塞启动)
- `project.config.json` 确认 `es6: true` / `enhance: true`

---

## 🎨 已确认的实际需求改动

(2026-05-31)
- 首页 tabs 从 2 个(推荐/我的关注)改为 3 个(模特/摄影师/关注),默认进入「模特」tab
  - `pages/home/index.wxml`、`pages/home/index.js`
  - 数据层目前三个 tab 共用同一份 mock,接后端时按 `category` 区分
