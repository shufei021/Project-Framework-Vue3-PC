# Vue Admin Template Next

基于 Vue 3、TypeScript、Vite、Element Plus、Pinia 和 Vue Router 的后台管理模板。项目提供了常见后台布局、侧边栏菜单、顶部导航、TagsView 标签页、登录鉴权示例、Axios 请求封装和基础页面示例。

## 技术栈

- Vue 3.5
- TypeScript 6
- Vite 8
- Vue Router 4
- Pinia 3
- Element Plus 2
- Axios

## 功能

- 登录页和路由守卫
- 固定后台布局：侧边栏、顶部导航、TagsView、内容区
- 侧边栏折叠、移动端遮罩适配
- 根据路由配置自动生成菜单
- 支持多级嵌套路由菜单
- TagsView 标签页
  - 点击标签切换页面
  - 标签关闭
  - 标签横向溢出时使用 Element Plus Tabs 自带左右切换
  - 右键标签显示上下文菜单
  - 右侧网格按钮 hover 显示上下文菜单
  - 刷新当前标签页组件
  - 关闭其他、关闭左侧、关闭右侧、关闭全部
- Element Plus 图标封装
- Axios 请求实例和统一错误提示
- 基础示例页面：Dashboard、Table、Tree、Form、Nested、External Link、404

## 环境要求

建议使用：

- Node.js 20 或更高版本
- pnpm、npm、yarn 均可，项目当前包含 `pnpm-lock.yaml`

## 安装依赖

```bash
pnpm install
```

也可以使用 npm：

```bash
npm install
```

## 开发

```bash
pnpm dev
```

或：

```bash
npm run dev
```

默认开发服务端口为 `9528`，配置位置：

```ts
// vite.config.ts
server: {
  port: 9528,
  open: false,
}
```

访问地址：

```text
http://localhost:9528/
```

Windows PowerShell 如果遇到 `npm.ps1` 执行策略限制，可以使用：

```bash
npm.cmd run dev
```

## 构建

```bash
pnpm build
```

或：

```bash
npm run build
```

构建产物输出到 `dist/`。

## 预览构建产物

```bash
pnpm preview
```

或：

```bash
npm run preview
```

## 目录结构

```text
.
├─ public/                  静态资源
├─ src/
│  ├─ api/                  请求封装和接口示例
│  ├─ components/           通用组件
│  │  ├─ AppIcon/           菜单图标封装
│  │  └─ CachedRouterView.vue 路由缓存视图封装
│  ├─ layout/               后台主布局
│  │  ├─ components/
│  │  │  ├─ AppMain.vue     内容区和 RouterView
│  │  │  ├─ Navbar.vue      顶部导航
│  │  │  ├─ Sidebar.vue     左侧菜单
│  │  │  ├─ SidebarItem.vue 菜单项递归组件
│  │  │  └─ TagsView.vue    标签页和右键菜单
│  │  └─ index.vue          布局入口
│  ├─ plugins/              插件注册
│  │  └─ element-plus.ts    Element Plus 按需注册
│  ├─ router/               路由配置
│  │  ├─ index.ts           路由表
│  │  └─ route-view.ts      路由缓存包装工厂
│  ├─ stores/               Pinia 状态
│  │  ├─ app.ts             布局状态
│  │  ├─ tags-view.ts       TagsView 状态
│  │  └─ user.ts            用户登录状态
│  ├─ styles/               全局样式
│  ├─ utils/                工具函数
│  ├─ views/                页面
│  ├─ permission.ts         路由守卫
│  ├─ main.ts               应用入口
│  └─ App.vue
├─ index.html
├─ package.json
├─ tsconfig*.json
└─ vite.config.ts
```

## 路由和菜单

路由配置位于 `src/router/index.ts`。侧边栏菜单由 `constantRoutes` 自动生成。

常用 `meta` 字段：

```ts
meta: {
  title: 'Dashboard',      // 菜单和 TagsView 标题
  icon: 'dashboard',       // 菜单图标，对应 AppIcon 中的图标名称
  hidden: true,            // 是否在菜单中隐藏
  alwaysShow: true,        // 只有一个子路由时，是否仍显示父级菜单
  externalLink: 'https://example.com',
}
```

新增页面的一般步骤：

1. 在 `src/views/` 下新增页面组件。
2. 在 `src/router/index.ts` 中添加路由。
3. 配置 `meta.title` 和 `meta.icon`。
4. 如果需要隐藏菜单，设置 `meta.hidden = true`。
5. 如果页面需要参与 TagsView 缓存和“刷新当前页”，建议通过 `createRouteView(getRouteCacheName('/your-path'), '/your-path', () => import(...))` 注册路由组件。

## 图标

菜单图标由 `src/components/AppIcon/index.vue` 统一维护。

新增图标：

1. 从 `@element-plus/icons-vue` 引入图标组件。
2. 在 `icons` 映射中增加名称。
3. 在路由 `meta.icon` 中使用该名称。

## 登录和鉴权

登录页面位于 `src/views/login/index.vue`。

当前登录逻辑是模板示例：

- 默认账号输入框为 `admin`
- 默认密码输入框为 `111111`
- 登录后在 `localStorage` 中写入 token
- token 工具函数位于 `src/utils/auth.ts`
- 路由守卫位于 `src/permission.ts`

白名单目前包含：

```ts
const whiteList = ['/login']
```

未登录访问非白名单页面时，会跳转到 `/login` 并携带 `redirect` 参数。

## 请求封装

Axios 实例位于 `src/api/request.ts`。

默认配置：

```ts
baseURL: import.meta.env.VITE_APP_BASE_API || '/api'
timeout: 10000
```

请求拦截器会自动带上：

```http
Authorization: Bearer <token>
```

响应错误会使用 Element Plus 的 `ElMessage.error` 统一提示。

## TagsView

TagsView 位于 `src/layout/components/TagsView.vue`，状态位于 `src/stores/tags-view.ts`。

当前行为：

- 当前路由自动加入标签页
- `/dashboard` 标签固定存在且不可关闭
- 点击标签切换路由
- 点击关闭图标关闭标签
- 标签过多时使用 `el-tabs` 自带左右切换
- 右键标签显示菜单
- hover 最右侧网格按钮显示菜单
- 右侧网格按钮打开菜单时，刷新目标为当前高亮标签
- 刷新只会重新挂载当前标签页组件，不会让其他缓存页面一起失效
- 关闭标签、关闭其他、关闭左右和关闭全部时，会同步清理对应缓存

右键菜单项：

- 刷新
- 关闭其他
- 关闭左侧
- 关闭右侧
- 关闭全部

页面刷新实现位于 `src/layout/components/AppMain.vue`，当前策略：

- `src/router/route-view.ts` 为需要缓存的路由创建带固定 `name` 的包装组件
- `KeepAlive` 通过 `RouterView` 插槽直接缓存真实路由组件，这是 Vue Router 官方推荐的结构
- 页面实例的刷新 key 由路由路径对应的刷新计数驱动，因此刷新当前标签时只会重建当前页面
- `src/components/CachedRouterView.vue` 同时用于主内容区和多级嵌套路由，保证嵌套页面的缓存行为一致

## Element Plus 按需注册

项目当前没有全量 `app.use(ElementPlus)`，而是通过 `src/plugins/element-plus.ts` 注册实际使用到的组件和指令。

当前已注册的能力包括：

- 表单类：`ElForm`、`ElFormItem`、`ElInput`、`ElSelect`、`ElOption`、`ElSwitch`、`ElCheckbox`、`ElCheckboxGroup`
- 布局和导航类：`ElMenu`、`ElSubMenu`、`ElMenuItem`、`ElScrollbar`、`ElBreadcrumb`、`ElBreadcrumbItem`、`ElDropdown`
- 展示类：`ElAvatar`、`ElDescriptions`、`ElTable`、`ElTag`、`ElTree`、`ElTabs`
- 通用类：`ElButton`、`ElIcon`
- 指令和反馈：`v-loading`、`ElMessage`

新增 Element Plus 组件时，建议同步更新：

1. `src/plugins/element-plus.ts` 中的组件注册
2. 对应的 `style/css` 引入
3. 如有服务型组件，补对应样式导入

## 构建优化

当前构建配置位于 `vite.config.ts`，已包含：

- `element-plus`、`vue` 生态和其他依赖的手动拆包
- 对 Rolldown 上游 `INVALID_ANNOTATION`、`PLUGIN_TIMINGS` 噪音日志的过滤

当前一轮构建结果示例：

- `index` 业务入口 JS 约 `19.01 kB`
- `vue-vendor` 约 `30.87 kB`
- `element-plus` 约 `448.83 kB`
- `element-plus` 样式约 `128.43 kB`

相比整包注册前，主入口脚本和主样式体积已经明显下降。

## 样式

全局样式位于 `src/styles/index.css`。

主要样式范围：

- 基础页面和布局
- 侧边栏菜单
- Navbar
- TagsView
- TagsView 右键菜单
- 登录页
- 示例页面
- 响应式适配

## 可用脚本

```bash
pnpm dev      # 启动开发服务
pnpm build    # 类型检查并构建生产包
pnpm preview  # 预览生产构建
```

对应 npm：

```bash
npm run dev
npm run build
npm run preview
```

## 开发约定

- 路径别名 `@` 指向 `src`
- 页面标题优先使用路由 `meta.title`
- 菜单和 TagsView 标题都来自路由配置
- 布局相关状态放在 `stores/app.ts`
- 标签页相关状态放在 `stores/tags-view.ts`
- 用户登录状态放在 `stores/user.ts`
- 公共请求逻辑放在 `api/request.ts`
- 全局视觉样式统一维护在 `styles/index.css`

## 常见问题

### PowerShell 无法运行 npm

如果看到类似错误：

```text
无法加载文件 C:\Program Files\nodejs\npm.ps1，因为在此系统上禁止运行脚本
```

可以改用：

```bash
npm.cmd run dev
npm.cmd run build
```

### 构建日志里的 Rolldown PURE 注释提醒

当前项目已经在 `vite.config.ts` 中屏蔽了这类依赖噪音日志。若未来升级依赖后再次出现，通常属于上游依赖注释位置问题，不影响正常构建结果。
