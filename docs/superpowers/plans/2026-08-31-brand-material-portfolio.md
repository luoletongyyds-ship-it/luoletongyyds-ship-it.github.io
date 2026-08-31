# 品牌广告优质素材分析作品集 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在个人作品集首页增加“品牌广告优质素材分析”入口，并交付一个可交互、脱敏、只读的素材分析控制台 Demo。

**Architecture:** 复用首页现有作品集卡片结构，在 GeeLark 卡片后增加第二张卡片；新建 `portfolio/brand-material/` 三文件静态应用。Demo 使用 hash 路由渲染总览、报告、素材库和洞察页面，筛选与详情面板全部由浏览器本地状态驱动。

**Tech Stack:** HTML5、CSS3、原生 JavaScript、GitHub Pages 静态托管。

---

### Task 1: 更新首页作品集入口

**Files:**
- Modify: `index.html:374-380` 导航链接
- Modify: `index.html:421-454` 作品集区

- [ ] **Step 1: 增加导航锚点**

在现有导航中将 `AI 项目` 前增加：

```html
<a href="#portfolio-case">作品集</a>
```

- [ ] **Step 2: 在 GeeLark 后追加素材分析卡片**

沿用 `.proj-card`、`.portfolio-link`、`.proj-flow` 和 `.portfolio-preview`，新增链接到：

```html
<a class="portfolio-link" href="portfolio/brand-material/index.html#overview" aria-label="进入品牌广告优质素材分析作品集 Demo">
```

卡片内容固定为脱敏业务描述、`PAIN/SOLUTION/IMPACT` 三栏、`images/img29.jpg` 预览图、技术栈和“进入素材分析 Demo”动作。

- [ ] **Step 3: 运行 HTML 结构检查**

Run: `Select-String -Path index.html -Pattern 'portfolio/brand-material|作品集|品牌广告优质素材分析'`

Expected: 同时找到导航入口、新卡片链接和项目标题，且 GeeLark 卡片仍位于新卡片之前。

### Task 2: 创建 Demo 外壳和视觉系统

**Files:**
- Create: `portfolio/brand-material/index.html`
- Create: `portfolio/brand-material/styles.css`

- [ ] **Step 1: 创建可访问的 Demo 外壳**

`index.html` 包含侧栏、顶部标题、状态标识、移动端菜单按钮、`#pageRoot` 渲染容器、`#modalRoot` 详情容器，并链接 `styles.css` 与 `app.js`。侧栏导航固定为 `overview`、`reports`、`library`、`insights`，所有链接使用 `data-route`。

- [ ] **Step 2: 添加控制台样式**

`styles.css` 定义深色侧栏、浅灰工作区、白色面板、蓝色主色、状态标签、指标卡、数据表、柱状趋势、流程节点、筛选控件、详情弹层和移动端断点。主内容使用 `minmax(0, 1fr)` 与横向滚动表格，确保窄屏不产生页面级横向溢出。

- [ ] **Step 3: 增加无脚本降级**

在 `#pageRoot` 内加入说明性 `noscript`，明确 Demo 需要 JavaScript 才能切换页面；所有敏感字段只出现演示值或掩码。

### Task 3: 实现本地数据和页面路由

**Files:**
- Create: `portfolio/brand-material/app.js`

- [ ] **Step 1: 定义演示数据**

创建 `ROUTES`、`state`、`MATERIALS`、`REPORTS` 和 `PIPELINE` 常量。素材数据字段包含 `name`、`product`、`language`、`objective`、`type`、`views`、`ctr`、`cpi`、`shareRate`、`rank`、`hook`、`structure`、`productPlacement` 和 `cta`，全部使用脱敏名称和演示数值。

- [ ] **Step 2: 实现 hash 路由和公共渲染函数**

实现 `getRoute()`、`navigate(route)`、`escapeHtml(value)`、`pageHead()`、`metric()`、`status()` 和 `renderApp()`。`hashchange` 时重新渲染，并同步当前导航项与标题。

- [ ] **Step 3: 实现总览页面**

`renderOverview()` 输出四项指标、传播/点击/安装目标切换、示例趋势条、重点素材表和“查看详情”按钮。目标切换更新 `state.objective` 后重新渲染。

- [ ] **Step 4: 实现周报/月报页面**

`renderReports()` 提供 `周报`/`月报` 与周期按钮。页面输出周期摘要、三类目标指标、重点素材、低效素材和“结论仅适用于当前分析池”的提示。

- [ ] **Step 5: 实现素材库和详情弹层**

`renderLibrary()` 根据产品线、语言、目标和类型过滤 `MATERIALS`，表格行按钮通过 `data-material` 打开详情。详情弹层展示四个内容分析维度、指标、同池排名和脱敏说明，Escape 或关闭按钮可退出。

- [ ] **Step 6: 实现洞察与工作流页面**

`renderInsights()` 输出六节点流程：数据同步、统一筛选、链接匹配、视频抽帧、18 维度 AI 分析、周报/月报；同时展示目标—指标映射和内容分析维度列表。

- [ ] **Step 7: 实现交互事件委托**

使用 `document.addEventListener('click', ...)` 处理 `data-route`、`data-objective`、`data-report-type`、`data-period`、`data-material`、`data-close-modal` 和移动端菜单；所有按钮仅修改本地状态或显示提示，不发起网络请求。

### Task 4: 本地验证与收尾

**Files:**
- Modify: `index.html`
- Modify: `portfolio/brand-material/index.html`
- Modify: `portfolio/brand-material/styles.css`
- Modify: `portfolio/brand-material/app.js`

- [ ] **Step 1: 检查敏感内容与外部请求**

Run: `rg -n "api|webhook|token|secret|password|客户|账号|tiktok.com|youtube.com|http" index.html portfolio/brand-material`

Expected: 不出现真实接口、凭证、客户信息或视频地址；仅保留必要的本地相对路径和静态说明。

- [ ] **Step 2: 启动静态服务器**

Run: `python -m http.server 4173`

Expected: 服务监听 `http://127.0.0.1:4173/`，首页和 `portfolio/brand-material/index.html#overview` 均可打开。

- [ ] **Step 3: 冒烟检查页面交互**

使用浏览器检查首页卡片位置、Demo 四个导航页面、目标/报告切换、素材筛选、详情弹层、Escape 关闭和移动端菜单。

Expected: 页面无空白渲染、无控制台错误、页面级横向不溢出，链接可以返回首页。

- [ ] **Step 4: 检查 Git 差异并提交**

Run:

```powershell
git diff --check
git status --short
git add index.html portfolio/brand-material docs/superpowers/plans/2026-08-31-brand-material-portfolio.md
git commit -m "feat: add brand material portfolio demo"
```

Expected: 只提交本次作品集入口、Demo 和实现计划。
