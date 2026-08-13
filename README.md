# sui-components

原生微信小程序组件库：TypeScript + WXSS，CSS 变量主题化，41 个组件，附带 demo 小程序与 miniprogram-simulate 单元测试。

## 特性

- 🧩 **41 个组件**：基础 / 表单 / 反馈 / 导航 / 展示 / 业务复合 六大类
- 🎨 **CSS 变量主题化**：全部样式基于 `--sui-*` design tokens，一行代码换主题
- 📦 **零依赖**：原生小程序组件，可被 Taro / uni-app 项目编译引用
- ✅ **单测覆盖**：miniprogram-simulate 74 个用例，CI 无头运行
- 📱 **demo 小程序**：`examples/` 一键打开，全部组件可视化预览

## 组件清单（41）

| 分类 | 组件 |
|---|---|
| 基础 (9) | button · icon(46 个内置图标) · tag · badge · cell · divider · avatar · overlay · transition |
| 表单 (9) | input · textarea · switch · stepper · radio · checkbox · slider · rate · search |
| 反馈 (8) | toast · dialog · loading · skeleton · popup · action-sheet · notice-bar · progress |
| 导航 (5) | tabs · navbar · sticky · back-top · tabbar |
| 展示 (7) | empty · collapse(含 collapse-item) · swiper · grid · steps · timeline |
| 业务 (3) | price(金额) · countdown(倒计时) · goods-card(商品卡片) |

## 快速开始

### 1. 安装

```bash
npm install sui-components
```

### 2. 构建 npm

微信开发者工具 → 工具 → 构建 npm（生成 `miniprogram_npm/`）。

### 3. 引入

```json
// app.json
{
  "usingComponents": {
    "sui-button": "sui-components/button/index",
    "sui-icon": "sui-components/icon/index"
  }
}
```

### 4. 使用

```xml
<sui-button type="primary" round bind:click="onClick">主要按钮</sui-button>
<sui-icon name="home" size="48" color="#1677ff" />
```

### 5. 引入默认主题（可选）

```css
/* app.wxss */
@import "sui-components/styles/tokens.wxss";
```

## 主题定制

覆盖 CSS 变量即可换主题（在 `app.wxss` 的 `page` 选择器中）：

```css
page {
  --sui-color-primary: #07c160;   /* 主题色 */
  --sui-color-danger: #e64340;
  --sui-radius-md: 12rpx;         /* 圆角 */
  --sui-font-size-md: 30rpx;      /* 字号 */
}
```

组件内部始终使用 `var(--sui-*, 兜底值)`，不引入 tokens 也能工作，覆盖变量即可全局生效。

## 本地开发

```bash
npm install          # 安装依赖
npm run build        # tsc 编译 + 静态文件拷贝 → dist/
npm test             # 构建 + miniprogram-simulate 单测（41 套件 74 用例）
npm publish          # 发布 npm（prepublishOnly 自动构建+测试）
```

### demo 小程序

先构建组件产物（demo 引用 `examples/lib/sui-components/`，由构建脚本从 dist 同步，微信开发者工具不允许 `usingComponents` 引用项目外的路径）：

```bash
npm run build
```

然后用微信开发者工具直接打开 `examples/` 目录（游客模式即可），全部 41 个组件可视化预览。修改组件源码后重新 `npm run build` 再刷新工具即可。

### 目录结构

```
sui-components/
├── src/            # 组件源码（TS + WXML/WXSS/JSON 四件套）
│   ├── styles/     # design tokens（CSS 变量）
│   ├── button/     # 每个组件一个目录
│   └── ...
├── scripts/build.js  # 构建脚本
├── tests/          # miniprogram-simulate 单测（每组件一个文件）
├── examples/       # demo 小程序
└── dist/           # 构建产物（npm 发布内容）
```

## 组件用法

每个组件支持丰富属性/事件，见 `examples/pages/` 下的示例或组件源码注释。核心组件速览：

- **button**：`type`(default/primary/success/warning/danger)、`plain`、`round`、`block`、`loading`、`open-type`（微信开放能力）
- **icon**：46 个内置图标（`home`/`user`/`cart`/`star-filled`/`loading` 等），`size`/`color`/`spin`
- **toast/dialog/popup/action-sheet**：`show` 控制，事件驱动关闭
- **tabs**：`tabs` 数组 + `active` 受控，`bind:change`
- **price**：金额单位**分**，自动转元，支持千分位/划线价
- **countdown**：`timestamp`(ms) 倒计时，`bind:finish`
- **goods-card**：`goods` 对象驱动，横/纵布局，`bind:cart`

## License

MIT
