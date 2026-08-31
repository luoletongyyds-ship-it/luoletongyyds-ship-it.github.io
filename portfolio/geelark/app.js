const ROUTES = {
  overview: "多账号总览",
  queue: "队列与并发",
  accounts: "账号管理",
  account: "账号详情",
  setup: "首次配置向导",
  logs: "运行日志",
  settings: "个人设置",
  diagnostics: "诊断与安全"
};

const SETUP_STEPS = [
  "GeeLark 激活",
  "个人 LLM",
  "个人钉钉机器人",
  "批量添加账号",
  "账号人设",
  "检查并启用"
];

const state = {
  selectedAccount: "工具研究号",
  setupStep: 0,
  logAccount: "全部账号",
  logState: "全部状态",
  accountFilter: "全部",
  mobileNavOpen: false,
  lastFocus: null
};

const ACCOUNTS = [
  {
    name: "工具研究号", initial: "工", environment: "环境 ···· 7A2C", persona: "团队默认人设",
    nurturing: "启用", comment: "启用", post: "启用", currentState: "运行中 · 养号",
    nextRun: "今天 16:20", latestResult: "养号阶段完成", category: "运行中",
    postTime: "21:00", timezone: "Asia/Shanghai", facts: "已检测 · 3 个事实条目",
    latestPost: "暂无本日发帖", verification: "最近一次验证：通过", detected: "2026-08-31 13:12"
  },
  {
    name: "数码观察号", initial: "数", environment: "环境 ···· B91F", persona: "个人人设",
    nurturing: "启用", comment: "启用", post: "停用", currentState: "排队中 · 评论",
    nextRun: "今天 18:00", latestResult: "等待运行槽位", category: "排队中",
    postTime: "未启用", timezone: "Asia/Shanghai", facts: "不适用",
    latestPost: "发帖工作流已停用", verification: "无待验证记录", detected: "2026-08-30 19:44"
  },
  {
    name: "职场经验号", initial: "职", environment: "环境 ···· 04D8", persona: "团队默认人设",
    nurturing: "暂停", comment: "暂停", post: "启用", currentState: "已暂停",
    nextRun: "明天 09:10", latestResult: "人工暂停", category: "已暂停",
    postTime: "21:00", timezone: "Asia/Shanghai", facts: "已检测 · 5 个事实条目",
    latestPost: "等待人工解除安全状态", verification: "Kill switch：需处理", detected: "2026-08-29 11:08"
  }
];

const QUEUE_JOBS = [
  { account: "工具研究号", workflow: "养号 + 评论", stage: "浏览阶段", state: "running", elapsed: "18 分钟", progress: 63 },
  { account: "数码观察号", workflow: "评论", stage: "等待运行槽位", state: "queued", elapsed: "等待 06 分钟", progress: 0 },
  { account: "职场经验号", workflow: "发帖", stage: "Kill switch 检查", state: "blocked", elapsed: "人工处理", progress: 0 }
];

const LOGS = [
  { time: "2026-08-31 15:42:10", account: "工具研究号", workflow: "养号", stage: "browsing", result: "success", detail: "浏览阶段完成，未提交内容", environment: "···· 7A2C" },
  { time: "2026-08-31 15:21:04", account: "数码观察号", workflow: "评论", stage: "queue", result: "busy", detail: "运行槽位已满，保持排队", environment: "···· B91F" },
  { time: "2026-08-31 14:58:44", account: "职场经验号", workflow: "发帖", stage: "guard", result: "kill_switch", detail: "等待人工检查", environment: "···· 04D8" }
];

const DEMO_ACTIONS = new Set([
  "refresh", "add-account", "run-once", "pause", "resume", "open-persona", "open-logs",
  "test-llm", "test-dingtalk", "export-diagnostics", "show-terminal-result"
]);

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function getRoute() {
  const route = location.hash.slice(1);
  return Object.prototype.hasOwnProperty.call(ROUTES, route) ? route : "overview";
}

function navigate(route) {
  if (!ROUTES[route]) return;
  if (getRoute() === route) {
    renderApp();
    return;
  }
  location.hash = route;
}

function accountByName(name) {
  return ACCOUNTS.find(account => account.name === name) || ACCOUNTS[0];
}

function statusClass(result) {
  return {
    success: "success",
    busy: "warning",
    kill_switch: "danger",
    queued: "info",
    running: "info",
    blocked: "danger"
  }[result] || "";
}

function statusLabel(result) {
  return {
    success: "成功",
    busy: "busy · 排队",
    kill_switch: "Kill switch",
    queued: "排队中",
    running: "运行中",
    blocked: "需处理"
  }[result] || result;
}

function status(text, kind = "") {
  return `<span class="status ${kind}">${escapeHtml(text)}</span>`;
}

function pill(value) {
  const kind = value === "启用" ? "on" : "off";
  return `<span class="pill ${kind}">${escapeHtml(value)}</span>`;
}

function metric(label, value, meta, accent = "") {
  return `<div class="panel metric"><div class="metric-label">${escapeHtml(label)}</div><div class="metric-value ${accent}">${escapeHtml(value)}</div><div class="metric-meta">${escapeHtml(meta)}</div></div>`;
}

function pageHead(title, description, actions = "") {
  return `<div class="page-head"><div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div><div class="page-actions">${actions}</div></div>`;
}

function renderOverview() {
  const rows = ACCOUNTS.map(account => `
    <tr>
      <td><button class="row-link" data-account="${escapeHtml(account.name)}">${escapeHtml(account.name)}</button></td>
      <td class="mono">${escapeHtml(account.environment)}</td>
      <td>${escapeHtml(account.persona)}</td>
      <td>${pill(account.nurturing)}</td>
      <td>${pill(account.comment)}</td>
      <td>${pill(account.post)}</td>
      <td>${status(account.currentState, account.category === "运行中" ? "info" : account.category === "排队中" ? "warning" : "")}</td>
      <td>${escapeHtml(account.nextRun)}</td>
      <td>${escapeHtml(account.latestResult)}</td>
    </tr>
  `).join("");

  return `
    ${pageHead("多账号总览", "统一查看账号状态、工作流开关、下次运行时间和最近终态。",
      '<button class="btn" data-demo-action="refresh">↻ 刷新状态</button><button class="btn" data-demo-action="add-account">＋ 添加账号</button><button class="btn btn-primary" data-demo-action="run-once">▶ 安全运行一次</button>')}
    <div class="metric-grid">
      ${metric("账号总数", "3", "全部为演示账号")}
      ${metric("运行槽位", "1 / 2", "1 个空闲槽位", "metric-accent")}
      ${metric("排队任务", "1", "按到期时间排序")}
      ${metric("安全状态", "2 / 3", "1 个账号需要处理", "metric-accent")}
    </div>
    <div class="toolbar"><div class="muted" style="font-size:11px;">最近刷新：2026-08-31 15:48 · 环境标识已脱敏</div><div class="filters"><button class="btn btn-quiet" data-route="queue">查看队列 →</button><button class="btn btn-quiet" data-route="diagnostics">打开诊断 →</button></div></div>
    <div class="panel data-wrap">
      <table class="data-table">
        <thead><tr><th>账号</th><th>环境</th><th>人设</th><th>养号</th><th>评论</th><th>发帖</th><th>当前状态</th><th>下次运行</th><th>最近结果</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderQueue() {
  return `
    ${pageHead("队列与并发", "全局最多同时运行 2 个不同 GeeLark 环境，排队不属于失败或重试。", '<button class="btn" data-demo-action="refresh">↻ 刷新队列</button><button class="btn" data-demo-action="show-terminal-result">查看运行终态</button>')}
    <div class="section-grid">
      <div class="panel">
        <div class="panel-heading"><h3>运行槽位</h3><span>MAX CONCURRENCY 02</span></div>
        <div class="slot"><div class="slot-index">SLOT 01</div><div><strong>工具研究号 · 养号 + 评论</strong><small>浏览阶段 · 已运行 18 分钟</small><div class="progress"><span style="width:63%"></span></div></div>${status("运行中", "info")}</div>
        <div class="slot"><div class="slot-index">SLOT 02</div><div><strong>空闲</strong><small>下一个排队任务预计 06 分钟后进入</small><div class="progress success"><span style="width:0%"></span></div></div>${status("可用", "success")}</div>
      </div>
      <div class="panel">
        <div class="panel-heading"><h3>调度规则</h3><span>SAFE DISPATCH</span></div>
        <div class="panel-body">
          <dl class="key-value"><dt>排序方式</dt><dd>到期时间 + 账号公平性</dd></dl>
          <dl class="key-value"><dt>养号评论</dt><dd>四小时周期，成功后衔接评论</dd></dl>
          <dl class="key-value"><dt>发帖</dt><dd>每日独立时间，不抢占运行槽位</dd></dl>
          <dl class="key-value"><dt>失败策略</dt><dd>busy / unknown 不自动重试</dd></dl>
        </div>
      </div>
    </div>
    <div class="panel" style="margin-top:18px;">
      <div class="panel-heading"><h3>任务队列</h3><span>3 RECORDS</span></div>
      <div class="data-wrap"><table class="data-table"><thead><tr><th>账号</th><th>工作流</th><th>阶段</th><th>状态</th><th>等待 / 用时</th><th>操作</th></tr></thead><tbody>
        ${QUEUE_JOBS.map(job => `<tr><td class="account-name">${escapeHtml(job.account)}</td><td>${escapeHtml(job.workflow)}</td><td>${escapeHtml(job.stage)}</td><td>${status(statusLabel(job.state), statusClass(job.state))}</td><td>${escapeHtml(job.elapsed)}</td><td><button class="btn btn-quiet" data-demo-action="show-terminal-result">查看终态</button></td></tr>`).join("")}
      </tbody></table></div>
    </div>
    <div class="notice" style="margin-top:18px;"><span class="notice-icon">!</span><div><strong>安全终态不会触发自动补跑</strong>busy、unknown、通知失败和 Kill switch 都需要人工查看，不会通过重复创建任务来解决。</div></div>
  `;
}

function renderAccounts() {
  const categories = ["全部", "运行中", "排队中", "已暂停"];
  const filtered = state.accountFilter === "全部" ? ACCOUNTS : ACCOUNTS.filter(account => account.category === state.accountFilter);
  return `
    ${pageHead("账号管理", "账号资料、启用状态和运行入口按账号隔离。", '<button class="btn btn-primary" data-demo-action="add-account">＋ 添加或导入账号</button>')}
    <div class="toolbar"><div class="filters">${categories.map(category => `<button class="btn ${state.accountFilter === category ? "btn-primary" : ""}" data-account-filter="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join("")}</div><span class="muted" style="font-size:11px;">${filtered.length} 个账号</span></div>
    <div class="panel data-wrap"><table class="data-table"><thead><tr><th>账号</th><th>环境</th><th>账号人设</th><th>当前状态</th><th>工作流</th><th>资料</th><th>操作</th></tr></thead><tbody>
      ${filtered.map(account => `<tr><td><button class="row-link" data-account="${escapeHtml(account.name)}">${escapeHtml(account.name)}</button></td><td class="mono">${escapeHtml(account.environment)}</td><td>${escapeHtml(account.persona)}</td><td>${status(account.currentState, account.category === "运行中" ? "info" : account.category === "排队中" ? "warning" : "")}</td><td>${pill(account.nurturing)} ${pill(account.comment)} ${pill(account.post)}</td><td>${escapeHtml(account.facts)}</td><td><button class="btn btn-quiet" data-account="${escapeHtml(account.name)}">查看详情 →</button></td></tr>`).join("")}
    </tbody></table></div>
  `;
}

function renderAccountDetail() {
  const account = accountByName(state.selectedAccount);
  return `
    ${pageHead("账号详情", "查看单个账号的资料来源、工作流状态和最近运行结果。", '<button class="btn" data-route="accounts">← 返回账号列表</button><button class="btn btn-primary" data-demo-action="run-once">▶ 安全运行一次</button>')}
    <div class="detail-layout">
      <div class="stack">
        <div class="panel panel-body">
          <div class="profile-hero"><div class="profile-avatar">${escapeHtml(account.initial)}</div><div><h2>${escapeHtml(account.name)}</h2><p>${escapeHtml(account.environment)} · ${escapeHtml(account.persona)}</p></div></div>
          <div class="toggle-list">
            <div class="toggle-row"><span>养号工作流</span><button class="toggle ${account.nurturing === "启用" ? "on" : ""}" data-demo-action="refresh" aria-label="养号工作流状态"></button></div>
            <div class="toggle-row"><span>评论工作流</span><button class="toggle ${account.comment === "启用" ? "on" : ""}" data-demo-action="refresh" aria-label="评论工作流状态"></button></div>
            <div class="toggle-row"><span>发帖工作流</span><button class="toggle ${account.post === "启用" ? "on" : ""}" data-demo-action="refresh" aria-label="发帖工作流状态"></button></div>
          </div>
          <div class="page-actions" style="margin-top:18px;"><button class="btn" data-demo-action="${account.category === "已暂停" ? "resume" : "pause"}">${account.category === "已暂停" ? "恢复账号" : "暂停账号"}</button><button class="btn" data-demo-action="open-persona">打开资料文件夹</button><button class="btn" data-demo-action="open-logs">查看脱敏日志</button></div>
        </div>
        <div class="panel">
          <div class="panel-heading"><h3>调度与资料</h3><span>PROFILE ISOLATION</span></div>
          <div class="panel-body">
            <dl class="key-value"><dt>发帖时间</dt><dd>${escapeHtml(account.postTime)}</dd></dl>
            <dl class="key-value"><dt>时区</dt><dd>${escapeHtml(account.timezone)}</dd></dl>
            <dl class="key-value"><dt>人设来源</dt><dd>${escapeHtml(account.persona)}</dd></dl>
            <dl class="key-value"><dt>最近检测</dt><dd>${escapeHtml(account.detected)}</dd></dl>
            <dl class="key-value"><dt>事实素材</dt><dd>${escapeHtml(account.facts)}</dd></dl>
          </div>
        </div>
      </div>
      <div class="stack">
        <div class="panel">
          <div class="panel-heading"><h3>最近一次养号 + 评论</h3><span>WORKFLOW RESULT</span></div>
          <div class="panel-body"><div class="stack-sm">${status(account.latestResult, account.category === "运行中" ? "success" : account.category === "排队中" ? "warning" : "danger")}<p style="margin:0;color:var(--ink-soft);font-size:12px;">本次任务只展示预设终态，不会连接 GeeLark 或提交 Reddit 内容。</p><dl class="key-value"><dt>下次运行</dt><dd>${escapeHtml(account.nextRun)}</dd></dl></div></div>
        </div>
        <div class="panel">
          <div class="panel-heading"><h3>发帖与验证</h3><span>POST SAFETY</span></div>
          <div class="panel-body"><dl class="key-value"><dt>最近发帖</dt><dd>${escapeHtml(account.latestPost)}</dd></dl><dl class="key-value"><dt>验证状态</dt><dd>${escapeHtml(account.verification)}</dd></dl><div class="notice" style="margin-top:16px;"><span class="notice-icon">!</span><div><strong>事实库优先于人设</strong>人设只描述定位和表达边界，不授权 AI 编造经历或测试结果。</div></div></div>
        </div>
      </div>
    </div>
  `;
}

function setupStepContent() {
  const contents = [
    `<div class="form-grid"><div class="field full"><label>GeeLark 激活文件</label><input value="team.activation · 演示文件" readonly></div><div class="field"><label>激活密码</label><input class="input-mask" value="••••••••••••" readonly></div><div class="field"><label>当前状态</label><input value="已激活 · 当前用户 DPAPI" readonly></div></div>`,
    `<div class="form-grid"><div class="field full"><label>BaseURL</label><input value="已配置 · 地址已遮罩" readonly></div><div class="field"><label>API Key</label><input class="input-mask" value="sk-demo••••••••" readonly></div><div class="field"><label>默认模型</label><input value="gpt-demo" readonly></div></div><div class="notice" style="margin-top:18px;"><span class="notice-icon">i</span><div><strong>最小化连接测试</strong>只验证配置是否可用，不生成 Reddit 帖子或评论。</div></div>`,
    `<div class="form-grid"><div class="field full"><label>机器人 Webhook</label><input class="input-mask" value="地址已遮罩 · 仅演示状态" readonly></div><div class="field"><label>加签 Secret</label><input class="input-mask" value="••••••••••••" readonly></div><div class="field"><label>测试状态</label><input value="已发送演示消息" readonly></div></div>`,
    `<div class="toolbar"><span class="muted" style="font-size:11px;">多账号导入模板.xlsx · 演示校验结果</span><button class="btn" data-demo-action="add-account">选择 Excel</button></div><div class="panel data-wrap"><table class="data-table" style="min-width:560px;"><thead><tr><th>行</th><th>字段</th><th>状态</th></tr></thead><tbody><tr><td>2</td><td>GeeLark 环境 ID</td><td>${status("格式正确", "success")}</td></tr><tr><td>3</td><td>发帖事实文档</td><td>${status("需处理", "warning")}</td></tr></tbody></table></div>`,
    `<div class="check-list"><div class="check-item"><span>团队默认人设</span><span class="ok">✓ 可读取</span></div><div class="check-item"><span>工具研究号 · 个人人设</span><span class="ok">✓ 已检测</span></div><div class="check-item"><span>数码观察号 · 个人人设</span><span class="needs">! 需重新检测</span></div><div class="check-item"><span>发帖事实素材</span><span class="ok">✓ 按账号隔离</span></div></div>`,
    `<div class="check-list"><div class="check-item"><span>GeeLark 连接</span><span class="ok">✓ 就绪</span></div><div class="check-item"><span>个人 LLM</span><span class="ok">✓ 就绪</span></div><div class="check-item"><span>个人钉钉机器人</span><span class="ok">✓ 就绪</span></div><div class="check-item"><span>账号资料</span><span class="ok">✓ 2 个就绪</span></div><div class="check-item"><span>后台调度</span><span class="needs">演示中未注册</span></div></div>`
  ];
  return contents[state.setupStep];
}

function renderSetup() {
  return `
    ${pageHead("首次配置向导", "完整展示控制中心首次启动时的配置路径，所有字段均为只读演示。")}
    <div class="panel wizard">
      <div class="wizard-steps">${SETUP_STEPS.map((step, index) => `<button class="wizard-step ${index === state.setupStep ? "active" : ""}" data-setup-step="${index}"><span class="step-number">${index + 1}</span><span>${escapeHtml(step)}</span></button>`).join("")}</div>
      <div class="wizard-content"><div class="wizard-main"><h2>${escapeHtml(SETUP_STEPS[state.setupStep])}</h2><p>第 ${state.setupStep + 1} 步，共 ${SETUP_STEPS.length} 步 · 演示数据不会写入本机。</p>${setupStepContent()}</div><div class="wizard-footer"><button class="btn" data-setup-prev ${state.setupStep === 0 ? "disabled" : ""}>← 上一步</button><div class="right">${state.setupStep === SETUP_STEPS.length - 1 ? '<button class="btn btn-primary" data-demo-action="setup-finish">完成演示</button>' : '<button class="btn btn-primary" data-setup-next>下一步 →</button>'}</div></div></div>
    </div>
  `;
}

function renderLogs() {
  const filtered = LOGS.filter(log => (state.logAccount === "全部账号" || log.account === state.logAccount) && (state.logState === "全部状态" || statusLabel(log.result) === state.logState));
  return `
    ${pageHead("运行日志", "只展示脱敏结构化日志，方便定位阶段、终态和资源阻塞。", '<button class="btn" data-demo-action="refresh">↻ 刷新日志</button>')}
    <div class="toolbar"><div class="log-filters"><select class="select-filter" id="logAccountFilter"><option>全部账号</option>${ACCOUNTS.map(account => `<option ${state.logAccount === account.name ? "selected" : ""}>${escapeHtml(account.name)}</option>`).join("")}</select><select class="select-filter" id="logStateFilter"><option>全部状态</option><option ${state.logState === "成功" ? "selected" : ""}>成功</option><option ${state.logState === "busy · 排队" ? "selected" : ""}>busy · 排队</option><option ${state.logState === "Kill switch" ? "selected" : ""}>Kill switch</option></select></div><span class="muted" style="font-size:11px;">${filtered.length} 条记录 · 不含完整内容或凭据</span></div>
    <div class="panel data-wrap"><table class="data-table"><thead><tr><th>时间</th><th>账号</th><th>环境</th><th>工作流</th><th>阶段</th><th>终态</th><th>诊断</th></tr></thead><tbody>${filtered.map(log => `<tr><td class="mono">${escapeHtml(log.time)}</td><td class="account-name">${escapeHtml(log.account)}</td><td class="mono">${escapeHtml(log.environment)}</td><td>${escapeHtml(log.workflow)}</td><td class="mono">${escapeHtml(log.stage)}</td><td>${status(statusLabel(log.result), statusClass(log.result))}</td><td>${escapeHtml(log.detail)}</td></tr>`).join("")}</tbody></table></div>
    <div class="notice" style="margin-top:18px;"><span class="notice-icon">i</span><div><strong>日志脱敏规则</strong>不记录 Token、API Key、Webhook、完整人设、事实文档、帖子正文、评论正文或本机绝对路径。</div></div>
  `;
}

function renderSettings() {
  return `
    ${pageHead("个人设置", "展示同事在本机配置的连接状态、调度默认值和凭据遮罩。")}
    <div class="setting-grid">
      <div class="panel setting-block"><h3>连接配置</h3><div class="field"><label>GeeLark 激活</label><div class="masked-value"><span>已激活 · 当前用户 DPAPI</span>${status("就绪", "success")}</div></div><div class="field"><label>LLM API Key</label><div class="masked-value"><span>sk-demo••••••••</span><span class="muted">已遮罩</span></div></div><div class="field"><label>钉钉 Webhook</label><div class="masked-value"><span>地址已遮罩 · 仅演示状态</span><span class="muted">已遮罩</span></div></div><div class="page-actions" style="margin-top:16px;"><button class="btn" data-demo-action="test-llm">测试 LLM</button><button class="btn" data-demo-action="test-dingtalk">发送测试消息</button></div></div>
      <div class="panel setting-block"><h3>运行默认值</h3><div class="field"><label>默认最大并发</label><input value="2 个不同环境" readonly></div><div class="field"><label>时区</label><input value="Asia/Shanghai" readonly></div><div class="field"><label>养号评论周期</label><input value="每 4 小时到期一次" readonly></div><div class="field"><label>发帖调度</label><input value="按账号每日独立时间" readonly></div><div class="notice" style="margin-top:16px;"><span class="notice-icon">i</span><div>此页面的保存和测试按钮仅演示界面反馈，不会保存凭据或发送请求。</div></div></div>
    </div>
  `;
}

function renderDiagnostics() {
  return `
    ${pageHead("诊断与安全", "用结构化状态说明版本、运行锁、调度器和安全终态。", '<button class="btn" data-demo-action="export-diagnostics">导出诊断包</button>')}
    <div class="diagnostic-grid">
      <div class="panel diagnostic-item"><div class="diag-label">DEMO VERSION</div><strong>Portfolio 1.0</strong><small>只读网页演示</small></div>
      <div class="panel diagnostic-item"><div class="diag-label">BASE SNAPSHOT</div><strong>${status("校验通过", "success")}</strong><small>流程快照未被修改</small></div>
      <div class="panel diagnostic-item"><div class="diag-label">HEALTH CHECK</div><strong>全部可查看</strong><small>2026-08-31 15:46</small></div>
      <div class="panel diagnostic-item"><div class="diag-label">ENVIRONMENT LOCK</div><strong>${status("1 个运行中", "info")}</strong><small>同环境互斥</small></div>
      <div class="panel diagnostic-item"><div class="diag-label">SCHEDULER</div><strong>已配置 · 演示</strong><small>实际网站不注册任务</small></div>
      <div class="panel diagnostic-item"><div class="diag-label">CREDENTIALS</div><strong>${status("未展示", "success")}</strong><small>仅保留遮罩状态</small></div>
    </div>
    <div class="section-grid" style="margin-top:18px;">
      <div class="panel"><div class="panel-heading"><h3>安全边界</h3><span>PROTECTION</span></div><div class="panel-body"><div class="check-list"><div class="check-item"><span>真实 GeeLark / Reddit 接口</span><span class="ok">未连接</span></div><div class="check-item"><span>真实 LLM / 钉钉请求</span><span class="ok">未连接</span></div><div class="check-item"><span>凭据进入源码或 DOM</span><span class="ok">未包含</span></div><div class="check-item"><span>前端按钮产生业务副作用</span><span class="ok">不会</span></div></div></div></div>
      <div class="panel"><div class="panel-heading"><h3>Kill switch</h3><span>MANUAL REVIEW</span></div><div class="panel-body"><div class="notice"><span class="notice-icon">!</span><div><strong>职场经验号 · 需人工处理</strong>安全状态不会被 Demo 按钮清除，也不会触发自动重试。</div></div><p style="margin:16px 0 0;color:var(--ink-soft);font-size:11px;">诊断包仅包含版本、脱敏状态、清单和所选账号日志。</p></div></div>
    </div>
  `;
}

function renderPage() {
  const route = getRoute();
  const pages = { overview: renderOverview, queue: renderQueue, accounts: renderAccounts, account: renderAccountDetail, setup: renderSetup, logs: renderLogs, settings: renderSettings, diagnostics: renderDiagnostics };
  return pages[route]();
}

function renderApp() {
  const route = getRoute();
  $("#pageTitle").textContent = ROUTES[route];
  $("#pageRoot").innerHTML = renderPage();
  $$("#primaryNav [data-route]").forEach(link => link.classList.toggle("active", link.dataset.route === route || (route === "account" && link.dataset.route === "accounts")));
  $("#sidebar").classList.toggle("open", state.mobileNavOpen);
  bindPageControls();
}

function showDemoToast(message, tone = "") {
  const toast = document.createElement("div");
  toast.className = `toast ${tone}`;
  toast.textContent = message;
  $("#toastRegion").append(toast);
  setTimeout(() => toast.remove(), 3200);
}

function openDemoModal(title, bodyHtml, actionsHtml = "") {
  state.lastFocus = document.activeElement;
  $("#modalRoot").innerHTML = `<div class="modal-backdrop" data-modal-backdrop><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-head"><h2 id="modalTitle">${escapeHtml(title)}</h2><button class="icon-button" type="button" data-modal-close aria-label="关闭">×</button></div><div class="modal-body">${bodyHtml}</div><div class="modal-actions">${actionsHtml}<button class="btn" data-modal-close>关闭</button></div></div></div>`;
  $("[data-modal-close]").focus();
}

function closeDemoModal() {
  $("#modalRoot").innerHTML = "";
  if (state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
  state.lastFocus = null;
}

function handleDemoAction(action) {
  if (!DEMO_ACTIONS.has(action) && action !== "setup-finish") return;
  const account = accountByName(state.selectedAccount);
  const messages = {
    refresh: ["演示刷新完成：数据未连接后端", "success"],
    "add-account": ["已打开演示导入面板：不会读取本地文件", ""],
    pause: [`${account.name} 已暂停（演示状态）`, "warning"],
    resume: [`${account.name} 已恢复（演示状态）`, "success"],
    "open-persona": ["演示打开资料目录：真实文件不会被访问", ""],
    "open-logs": ["已切换到脱敏日志演示", ""],
    "test-llm": ["LLM 连接测试通过（演示结果）", "success"],
    "test-dingtalk": ["钉钉测试消息已模拟发送（演示结果）", "success"],
    "export-diagnostics": ["演示导出完成：未创建或上传真实文件", "success"]
  };
  if (action === "run-once") {
    openDemoModal("确认只执行一次", `<p>当前选择：<strong>${escapeHtml(account.name)}</strong></p><p>这是静态作品集演示，不会创建 GeeLark 任务、启动云手机或提交 Reddit 内容。</p>`, '<button class="btn btn-primary" data-demo-action="show-terminal-result">查看演示终态</button>');
    return;
  }
  if (action === "show-terminal-result") {
    openDemoModal("演示运行终态", `<div class="stack-sm">${status("safe_demo_complete", "success")}<p>本次只展示安全终态。真实项目会保留任务 ID、阶段、通知状态和阻塞原因。</p><dl class="key-value"><dt>任务类型</dt><dd>养号 + 评论 · 只读演示</dd></dl><dl class="key-value"><dt>业务副作用</dt><dd>无</dd></dl></div>`);
    return;
  }
  if (action === "setup-finish") {
    showDemoToast("演示完成，未注册任何后台任务", "success");
    navigate("overview");
    return;
  }
  const [message, tone] = messages[action] || ["演示操作已完成", ""];
  showDemoToast(message, tone);
}

function bindPageControls() {
  $$("#pageRoot [data-account-filter]").forEach(button => button.addEventListener("click", () => {
    state.accountFilter = button.dataset.accountFilter;
    renderApp();
  }));
  $$("#pageRoot [data-setup-step]").forEach(button => button.addEventListener("click", () => {
    state.setupStep = Number(button.dataset.setupStep);
    renderApp();
  }));
  const previous = $("[data-setup-prev]");
  if (previous) previous.addEventListener("click", () => { if (state.setupStep > 0) { state.setupStep -= 1; renderApp(); } });
  const next = $("[data-setup-next]");
  if (next) next.addEventListener("click", () => { if (state.setupStep < SETUP_STEPS.length - 1) { state.setupStep += 1; renderApp(); } });
  const accountFilter = $("#logAccountFilter");
  if (accountFilter) accountFilter.addEventListener("change", event => { state.logAccount = event.target.value; renderApp(); });
  const logState = $("#logStateFilter");
  if (logState) logState.addEventListener("change", event => { state.logState = event.target.value; renderApp(); });
}

document.addEventListener("click", event => {
  const routeLink = event.target.closest("[data-route]");
  if (routeLink) {
    event.preventDefault();
    navigate(routeLink.dataset.route);
    state.mobileNavOpen = false;
    return;
  }
  const accountLink = event.target.closest("[data-account]");
  if (accountLink) {
    state.selectedAccount = accountLink.dataset.account;
    navigate("account");
    return;
  }
  const action = event.target.closest("[data-demo-action]");
  if (action) {
    handleDemoAction(action.dataset.demoAction);
    return;
  }
  const close = event.target.closest("[data-modal-close]");
  if (close) {
    closeDemoModal();
    return;
  }
  if (event.target.matches("[data-modal-backdrop]")) closeDemoModal();
});

$("#mobileMenuButton").addEventListener("click", () => {
  state.mobileNavOpen = !state.mobileNavOpen;
  $("#sidebar").classList.toggle("open", state.mobileNavOpen);
});

window.addEventListener("hashchange", renderApp);
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("#modalRoot").innerHTML) closeDemoModal();
});

renderApp();
