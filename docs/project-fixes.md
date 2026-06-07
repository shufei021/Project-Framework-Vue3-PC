# 项目修复说明

本文档记录本轮对 `vue-admin-template-next` 的检查、修复和完善结果，方便后续继续维护。

## 本轮修复内容

### 1. 修复 TagsView 刷新和缓存行为

原问题：

- 刷新某个标签页时，所有缓存页面都会一起失效
- 关闭标签页时，只从标签列表里移除，没有精确清理对应缓存
- 页面切换缓存方案需要兼顾表单等页面的本地状态保留体验

修复方案：

- 在 `src/stores/tags-view.ts` 中改为按路由路径维护刷新计数
- 在 `src/router/route-view.ts` 中为需要缓存的路由创建固定名称的包装组件
- 在 `src/components/CachedRouterView.vue` 中统一复用官方推荐的 `RouterView + KeepAlive` 渲染方式
- `KeepAlive` 使用 `include` 精确控制缓存保留名单，并覆盖多级嵌套路由

修复结果：

- 刷新当前标签只会重建当前页面
- 关闭标签、关闭其他、关闭左右、关闭全部都会同步清理缓存
- 页面在标签之间切换时可以保留本地状态，例如表单输入内容
- 当前实现遵循 Vue Router 官方的 `RouterView` 插槽 + `KeepAlive` 结构

### 2. 优化 Element Plus 引入方式

原问题：

- `src/main.ts` 使用 `app.use(ElementPlus)`
- 同时引入 `element-plus/dist/index.css`
- 构建主入口 JS 和 CSS 体积偏大

修复方案：

- 新增 `src/plugins/element-plus.ts`
- 仅注册项目实际使用到的组件、指令和样式
- `ElMessage` 的样式在 `src/api/request.ts` 中按需引入

修复结果：

- 避免整包注册
- 主入口体积明显降低
- 样式拆分更清晰

### 3. 优化构建拆包和日志

修复方案：

- 在 `vite.config.ts` 中增加手动拆包
- 将 `element-plus`、`vue` 生态和其他依赖拆分成独立 chunk
- 过滤 Rolldown 的 `INVALID_ANNOTATION` 和 `PLUGIN_TIMINGS` 噪音日志

当前构建输出示例：

- `index-BkdluO97.js`：约 `19.01 kB`
- `vue-vendor-DbMPFAhM.js`：约 `30.87 kB`
- `element-plus-CCJgcEp6.js`：约 `448.83 kB`
- `element-plus-DTKW8pAT.css`：约 `128.43 kB`

### 4. 清理页面残留样式

修复项：

- 删除 `src/views/dashboard/index.vue` 中写死的 `.page { height: 1200px; }`

修复结果：

- 避免页面出现无意义空白和额外滚动条

### 5. 同步文档

已更新：

- `README.md`
- `docs/project-fixes.md`

文档现已反映当前真实实现，包括：

- TagsView 的缓存策略
- Element Plus 的按需注册
- 构建拆包策略
- 常见构建日志说明

## 验证结果

已执行：

```bash
pnpm build
```

结果：

- `vue-tsc -b` 通过
- `vite build` 通过
- 当前构建可以成功生成 `dist/`

## 后续建议

### 可继续补充

- 增加 `lint` 脚本
- 增加基础交互测试
- 继续精简 `element-plus` 的使用面
- 根据业务需要引入接口 mock 或真实鉴权逻辑

### 注意事项

- 新增 Element Plus 组件时，记得同步更新 `src/plugins/element-plus.ts`
- 新增带缓存需求的页面时，建议继续通过 `src/router/route-view.ts` 创建具名路由包装组件，并保持路由路径稳定
- 如果后续升级 Vite、Rolldown 或 Element Plus，建议重新跑一遍构建体积对比
