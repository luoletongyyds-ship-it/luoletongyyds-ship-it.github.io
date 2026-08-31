const ROUTES = {
  overview: "素材分析总览",
  reports: "周报 / 月报",
  library: "素材库",
  insights: "洞察与流程"
};

const state = {
  objective: "传播",
  reportType: "周报",
  period: "2026-08-24 至 2026-08-31",
  product: "全部产品线",
  language: "全部语言",
  objectiveFilter: "全部目标",
  type: "全部类型",
  mobileNavOpen: false
};

const MATERIALS = [
  {
    id: "M-021", name: "晨间效率实验 · A", product: "视频工具线", language: "英语",
    objective: "传播", type: "Videoviews传播Top类", views: "128.4K", ctr: "1.86%",
    cpi: "-", shareRate: "4.92%", engagement: "8.41%", rank: "1 / 18",
    hook: "先展示结果，再用三步过程补足可信度。",
    structure: "结果前置 → 快速演示 → 场景补充 → 轻量 CTA。",
    productPlacement: "第 2 个镜头出现产品界面，承接前面的效率承诺。",
    cta: "以“试试这个流程”作为低压力行动引导。"
  },
  {
    id: "M-034", name: "旅行片段转场 · B", product: "视频工具线", language: "西班牙语",
    objective: "点击", type: "Traffic承接型素材", views: "84.7K", ctr: "3.74%",
    cpi: "-", shareRate: "2.10%", engagement: "5.36%", rank: "2 / 12",
    hook: "用前后对比制造明确的点击理由。",
    structure: "痛点画面 → 前后对比 → 功能解释 → CTA。",
    productPlacement: "对比完成后立即出现功能入口，产品信息没有被叙事稀释。",
    cta: "结尾保留明确的“查看完整模板”动作。"
  },
  {
    id: "M-047", name: "三步修复流程 · C", product: "工具效率线", language: "英语",
    objective: "安装", type: "Install素材", views: "61.2K", ctr: "2.08%",
    cpi: "$1.42", shareRate: "1.64%", engagement: "4.29%", rank: "1 / 9",
    hook: "直接提出常见问题，并承诺在短时间内完成处理。",
    structure: "问题识别 → 三步修复 → 结果确认 → 下载 CTA。",
    productPlacement: "第 1 步就使用产品功能，形成“看懂即能用”的对应关系。",
    cta: "明确给出下载理由，并补充适用设备场景。"
  },
  {
    id: "M-052", name: "评论区问题实测 · D", product: "移动工具线", language: "葡萄牙语",
    objective: "互动", type: "Videoviews互动Top类", views: "46.8K", ctr: "1.27%",
    cpi: "-", shareRate: "2.88%", engagement: "11.63%", rank: "1 / 21",
    hook: "从真实问题切入，让用户迅速代入。",
    structure: "评论问题 → 真人回应 → 屏幕实测 → 追问式结尾。",
    productPlacement: "功能演示与用户问题一一对应，弱化硬广感。",
    cta: "用“你还遇到过什么情况”引导评论补充。"
  },
  {
    id: "M-063", name: "桌面整理前后 · E", product: "效率工具线", language: "德语",
    objective: "涨粉", type: "Videoviews粉丝Top类", views: "39.5K", ctr: "1.09%",
    cpi: "-", shareRate: "2.46%", engagement: "6.18%", rank: "3 / 16",
    hook: "用强烈的视觉变化建立观看期待。",
    structure: "混乱状态 → 清理过程 → 完成展示 → 系列化结尾。",
    productPlacement: "产品作为过程工具出现，不打断内容节奏。",
    cta: "结尾留下下一期主题，强化关注动机。"
  },
  {
    id: "M-071", name: "功能堆叠演示 · F", product: "视频工具线", language: "英语",
    objective: "低效", type: "低效素材类", views: "22.1K", ctr: "0.38%",
    cpi: "$4.86", shareRate: "0.41%", engagement: "1.92%", rank: "15 / 18",
    hook: "开头信息密度过高，没有建立单一观看期待。",
    structure: "连续功能罗列 → 缺少场景 → CTA 出现过晚。",
    productPlacement: "产品界面持续出现，但没有和用户问题建立关系。",
    cta: "CTA 只强调“了解更多”，行动理由不足。"
  }
];

const REPORTS = {
  周报: {
    periods: ["2026-08-24 至 2026-08-31", "2026-08-17 至 2026-08-24", "2026-08-10 至 2026-08-17"],
    title: "本周素材表现更集中在“结果前置 + 快速验证”",
    summary: "本周期共进入分析池 86 条素材，其中 18 条进入重点观察。英语市场的传播类素材在开头 3 秒内给出结果预览时，分享与有效互动更稳定。",
    cards: [
      ["传播", "4.92%", "Top Share Rate"],
      ["点击", "3.74%", "Top CTR"],
      ["安装", "$1.42", "Top 综合 CPI"]
    ],
    highlights: ["结果先行的短流程演示表现更稳", "西语 Traffic 素材需要更清楚的落地承接", "低效样本集中在功能堆叠与 CTA 延后"],
    low: "低效素材主要集中在“先讲功能、后讲用户问题”的结构，建议下周期将内容拆成单一场景验证。"
  },
  月报: {
    periods: ["2026-08-01 至 2026-08-31", "2026-07-01 至 2026-07-31", "2026-06-01 至 2026-06-30"],
    title: "月度复盘显示：同一机制需要在不同目标下重新设计",
    summary: "本月共沉淀 312 条可回查素材记录。传播类案例更依赖前后变化和评论参与，安装类案例则需要更早完成产品价值解释与下载理由承接。",
    cards: [
      ["传播", "3.18%", "池内平均 Share Rate"],
      ["点击", "1.96%", "池内平均 CTR"],
      ["安装", "$2.37", "池内平均 综合 CPI"]
    ],
    highlights: ["同类分析池让跨语言比较更谨慎", "产品植入越早不代表一定更好，关键是与问题同步出现", "优质与低效案例需要成对复盘"],
    low: "月度低效样本中，最常见问题是内容承诺、产品功能和 CTA 三者没有形成同一条行动链路。"
  }
};

const PIPELINE = [
  ["01", "数据同步", "从数据源导入周期内的投放表现与素材标识。"],
  ["02", "统一筛选", "按平台、语言、产品线和周期清洗样本。"],
  ["03", "链接匹配", "为每条素材保留可回查的脱敏唯一标识。"],
  ["04", "视频抽帧", "将重点素材转成可供模型读取的关键画面。"],
  ["05", "18 维度分析", "拆解 Hook、结构、动机、植入、CTA 等内容机制。"],
  ["06", "报告输出", "生成周报、月报、素材库和业务洞察。"]
];

const DIMENSIONS = ["时长", "Hook 机制", "创意卖点", "用户动机", "内容结构", "叙事节奏", "产品植入", "场景", "人物关系", "字幕信息", "音频使用", "画面风格", "CTA 类型", "CTA 时机", "品牌露出", "受众线索", "风险提示", "复用建议"];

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
  if (getRoute() === route) renderApp();
  else location.hash = route;
}

function metric(label, value, meta, accent = "") {
  return `<div class="panel metric"><div class="metric-label">${escapeHtml(label)}</div><div class="metric-value ${accent}">${escapeHtml(value)}</div><div class="metric-meta">${escapeHtml(meta)}</div></div>`;
}

function pageHead(title, description, actions = "") {
  return `<div class="page-head"><div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div><div class="page-actions">${actions}</div></div>`;
}

function status(text, kind = "") {
  return `<span class="status ${kind}">${escapeHtml(text)}</span>`;
}

function selectOptions(values, selected) {
  return values.map(value => `<option value="${escapeHtml(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(value)}</option>`).join("");
}

function objectiveData() {
  return {
    传播: { total: "86", focus: "18", primary: "4.92%", label: "最高 Share Rate", average: "3.18%", accent: "传播池" },
    点击: { total: "54", focus: "12", primary: "3.74%", label: "最高 CTR", average: "1.96%", accent: "Traffic 池" },
    安装: { total: "38", focus: "9", primary: "$1.42", label: "最低综合 CPI", average: "$2.37", accent: "Install 池" }
  }[state.objective];
}

function renderOverview() {
  const data = objectiveData();
  const rows = MATERIALS.filter(item => item.objective === state.objective || (state.objective === "传播" && item.objective === "低效")).slice(0, 5);
  const chart = state.objective === "传播"
    ? [["周一", 72], ["周二", 54], ["周三", 81], ["周四", 68], ["周五", 93], ["周六", 76], ["周日", 88]]
    : state.objective === "点击"
      ? [["周一", 48], ["周二", 66], ["周三", 58], ["周四", 79], ["周五", 71], ["周六", 64], ["周日", 83]]
      : [["周一", 61], ["周二", 52], ["周三", 74], ["周四", 69], ["周五", 86], ["周六", 78], ["周日", 91]];

  return `
    ${pageHead("素材分析总览", "在同类分析池中查看投放目标、素材表现和可回查的内容证据。",
      '<button class="btn" data-demo-action="refresh">↻ 刷新演示状态</button><button class="btn btn-primary" data-route="library">进入素材库 →</button>')}
    <div class="metric-grid">
      ${metric("周期素材", data.total, "当前目标分析池")}
      ${metric("重点观察", data.focus, "进入 Top / Bottom 样本", "metric-accent")}
      ${metric(data.label, data.primary, `当前目标 · ${data.accent}`, "metric-accent")}
      ${metric("池内参考值", data.average, "用于同类比较，不跨池比较")}
    </div>
    <div class="toolbar">
      <div class="goal-tabs" aria-label="投放目标">
        ${["传播", "点击", "安装"].map(item => `<button class="goal-tab ${state.objective === item ? "active" : ""}" data-objective="${item}">${item}</button>`).join("")}
      </div>
      <span class="muted" style="font-size:11px;">分析周期：${escapeHtml(state.period)} · 所有字段均为脱敏演示值</span>
    </div>
    <div class="section-grid">
      <div class="panel">
        <div class="panel-heading"><h3>${state.objective}目标趋势</h3><span>LAST 7 DAYS</span></div>
        <div class="panel-body">
          <div class="chart">${chart.map(([label, value]) => `<div class="chart-row"><span class="chart-label">${label}</span><div class="chart-track"><span style="width:${value}%"></span></div><strong>${value}</strong></div>`).join("")}</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-heading"><h3>本周期洞察</h3><span>SUMMARY</span></div>
        <div class="panel-body">
          <ul class="insight-list">
            <li>优质样本集中在结果前置、单一场景和快速验证。</li>
            <li>同池排名用于定位案例，不代表跨产品线绝对优劣。</li>
            <li>点击素材详情，可回看内容机制与指标证据。</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="panel" style="margin-top:18px;">
      <div class="panel-heading"><h3>重点素材样本</h3><span>${rows.length} RECORDS</span></div>
      <div class="data-wrap"><table class="data-table">
        <thead><tr><th>素材</th><th>产品线</th><th>语言</th><th>类型</th><th>核心指标</th><th>同池排名</th><th>操作</th></tr></thead>
        <tbody>${rows.map(item => `
          <tr>
            <td><button class="row-link" data-material="${item.id}">${escapeHtml(item.name)}</button></td>
            <td>${escapeHtml(item.product)}</td><td>${escapeHtml(item.language)}</td><td>${escapeHtml(item.type)}</td>
            <td>${escapeHtml(item.objective === "安装" ? item.cpi : item.objective === "点击" ? item.ctr : item.shareRate)}</td>
            <td>${status(item.rank, item.objective === "低效" ? "danger" : "success")}</td>
            <td><button class="btn btn-quiet" data-material="${item.id}">查看详情 →</button></td>
          </tr>`).join("")}</tbody>
      </table></div>
    </div>
  `;
}

function renderReports() {
  const report = REPORTS[state.reportType];
  return `
    ${pageHead("周报 / 月报", "先看周期规律，再进入重点素材和低效样本，避免用单条素材替代整体判断。",
      '<button class="btn" data-demo-action="refresh">↻ 刷新报告</button><button class="btn btn-primary" data-route="library">查找素材 →</button>')}
    <div class="toolbar">
      <div class="segmented">${["周报", "月报"].map(type => `<button class="segment ${state.reportType === type ? "active" : ""}" data-report-type="${type}">${type}</button>`).join("")}</div>
      <div class="segmented">${report.periods.map(period => `<button class="segment ${state.period === period ? "active" : ""}" data-period="${period}">${period.slice(5)}</button>`).join("")}</div>
    </div>
    <div class="report-summary">
      <div class="panel panel-body">
        ${status("当前报告 · 脱敏演示", "info")}
        <h2 style="margin:14px 0 0;font-size:20px;letter-spacing:-.03em;">${escapeHtml(report.title)}</h2>
        <p style="margin:10px 0 0;color:var(--ink-soft);font-size:13px;line-height:1.8;">${escapeHtml(report.summary)}</p>
        <div class="tag-row">${report.highlights.map(item => `<span class="tag">${escapeHtml(item)}</span>`).join("")}</div>
      </div>
      <div class="panel panel-body">
        <div class="panel-heading" style="padding:0 0 13px;border:0;"><h3>阅读路径</h3><span>REPORT FLOW</span></div>
        <ul class="insight-list">
          <li>先确认报告类型与分析周期。</li>
          <li>再看目标拆解和同池趋势。</li>
          <li>最后回到素材详情验证机制。</li>
        </ul>
      </div>
    </div>
    <div class="report-grid" style="margin-top:18px;">
      ${report.cards.map(([label, value, meta]) => `<div class="panel report-card"><div class="report-label">${label.toUpperCase()}</div><h3>${label}目标</h3><div class="report-value">${value}<small>${meta}</small></div></div>`).join("")}
    </div>
    <div class="section-grid" style="margin-top:18px;">
      <div class="panel">
        <div class="panel-heading"><h3>重点结论</h3><span>HIGHLIGHTS</span></div>
        <div class="panel-body"><ul class="insight-list">${report.highlights.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
      </div>
      <div class="notice" style="align-self:start;margin:0;"><span class="notice-icon">!</span><div><strong>低效素材也要一起看</strong>${escapeHtml(report.low)}</div></div>
    </div>
  `;
}

function renderLibrary() {
  const filtered = MATERIALS.filter(item =>
    (state.product === "全部产品线" || item.product === state.product) &&
    (state.language === "全部语言" || item.language === state.language) &&
    (state.objectiveFilter === "全部目标" || item.objective === state.objectiveFilter) &&
    (state.type === "全部类型" || item.type === state.type)
  );
  const products = ["全部产品线", ...new Set(MATERIALS.map(item => item.product))];
  const languages = ["全部语言", ...new Set(MATERIALS.map(item => item.language))];
  const objectives = ["全部目标", ...new Set(MATERIALS.map(item => item.objective))];
  const types = ["全部类型", ...new Set(MATERIALS.map(item => item.type))];

  return `
    ${pageHead("素材库", "按业务任务检索可复盘案例；指标、排名和内容分析均为脱敏演示。",
      '<button class="btn" data-demo-action="reset-filters">清空筛选</button><button class="btn btn-primary" data-route="reports">查看报告 →</button>')}
    <div class="panel panel-body" style="margin-bottom:18px;">
      <div class="filters-grid">
        <div class="field"><label for="productFilter">产品线</label><select id="productFilter" data-filter="product">${selectOptions(products, state.product)}</select></div>
        <div class="field"><label for="languageFilter">语言</label><select id="languageFilter" data-filter="language">${selectOptions(languages, state.language)}</select></div>
        <div class="field"><label for="objectiveFilter">投放目标</label><select id="objectiveFilter" data-filter="objectiveFilter">${selectOptions(objectives, state.objectiveFilter)}</select></div>
        <div class="field"><label for="typeFilter">素材类型</label><select id="typeFilter" data-filter="type">${selectOptions(types, state.type)}</select></div>
      </div>
    </div>
    <div class="toolbar"><span class="muted" style="font-size:11px;">当前结果 ${filtered.length} 条 · 可按目标进入对应分析池</span><span class="mono">READ ONLY / MASKED DATA</span></div>
    <div class="panel data-wrap"><table class="data-table">
      <thead><tr><th>素材</th><th>产品线</th><th>语言</th><th>投放目标</th><th>素材类型</th><th>Views</th><th>CTR</th><th>综合 CPI</th><th>操作</th></tr></thead>
      <tbody>${filtered.length ? filtered.map(item => `
        <tr>
          <td><button class="row-link" data-material="${item.id}">${escapeHtml(item.name)}</button><div class="muted mono">${item.id}</div></td>
          <td>${escapeHtml(item.product)}</td><td>${escapeHtml(item.language)}</td>
          <td>${status(item.objective, item.objective === "低效" ? "danger" : item.objective === "安装" ? "warning" : "info")}</td>
          <td>${escapeHtml(item.type)}</td><td>${escapeHtml(item.views)}</td><td>${escapeHtml(item.ctr)}</td><td>${escapeHtml(item.cpi)}</td>
          <td><button class="btn btn-quiet" data-material="${item.id}">打开详情 →</button></td>
        </tr>`).join("") : '<tr><td colspan="9"><div class="empty-state"><span class="empty-icon">0</span><h2>没有匹配样本</h2><p>调整筛选条件后再试。</p></div></td></tr>'}</tbody>
    </table></div>
  `;
}

function renderInsights() {
  return `
    ${pageHead("洞察与流程", "将数据口径、视频证据和业务判断放到同一条可回查链路中。",
      '<button class="btn" data-demo-action="show-method">查看口径说明</button><button class="btn btn-primary" data-route="overview">返回总览 →</button>')}
    <div class="panel panel-body">
      <div class="panel-heading" style="padding:0 0 16px;border:0;"><h3>素材分析工作流</h3><span>END TO END</span></div>
      <div class="flow">${PIPELINE.map(([index, title, text]) => `<div class="flow-node"><div class="flow-index">${index}</div><strong>${title}</strong><p>${text}</p></div>`).join("")}</div>
    </div>
    <div class="section-grid" style="margin-top:18px;">
      <div class="panel">
        <div class="panel-heading"><h3>目标与指标映射</h3><span>DECISION FRAME</span></div>
        <div class="data-wrap"><table class="mapping-table"><thead><tr><th>投放目标</th><th>重点指标</th><th>要回答的问题</th></tr></thead><tbody>
          <tr><td>${status("传播", "info")}</td><td>Share Rate / Engagement-New Rate</td><td>用户是否愿意分享、参与和关注？</td></tr>
          <tr><td>${status("点击", "info")}</td><td>CTR</td><td>内容承诺是否推动下一步行动？</td></tr>
          <tr><td>${status("安装", "warning")}</td><td>综合 CPI</td><td>产品价值与下载理由是否足够清楚？</td></tr>
        </tbody></table></div>
      </div>
      <div class="panel">
        <div class="panel-heading"><h3>分析边界</h3><span>GUARDRAILS</span></div>
        <div class="panel-body"><ul class="insight-list">
          <li>排名只在产品线、语言和目标相近的分析池内成立。</li>
          <li>AI 负责整理、对齐和归纳，不替代业务最终判断。</li>
          <li>内容机制需要回到原视频和指标证据中验证。</li>
        </ul></div>
      </div>
    </div>
    <div class="panel" style="margin-top:18px;">
      <div class="panel-heading"><h3>18 个内容分析维度</h3><span>STRUCTURED REVIEW</span></div>
      <div class="panel-body"><div class="dimension-grid">${DIMENSIONS.map((item, index) => `<div class="dimension"><small>${String(index + 1).padStart(2, "0")}</small>${item}</div>`).join("")}</div></div>
    </div>
  `;
}

function renderApp() {
  const route = getRoute();
  const renderers = { overview: renderOverview, reports: renderReports, library: renderLibrary, insights: renderInsights };
  $("#pageTitle").textContent = ROUTES[route];
  $$("#primaryNav a").forEach(link => link.classList.toggle("active", link.dataset.route === route));
  $("#pageRoot").innerHTML = renderers[route]();
  $("#sidebar").classList.toggle("open", state.mobileNavOpen);
}

function showToast(message, kind = "") {
  const toast = document.createElement("div");
  toast.className = `toast ${kind}`;
  toast.textContent = message;
  $("#toastRegion").appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function openMaterial(id) {
  const item = MATERIALS.find(material => material.id === id);
  if (!item) return;
  $("#modalRoot").innerHTML = `
    <div class="modal-backdrop" data-close-modal>
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="modal-head">
          <div><h2 id="modalTitle">${escapeHtml(item.name)}</h2><p>${escapeHtml(item.id)} · ${escapeHtml(item.product)} · ${escapeHtml(item.language)} · 脱敏样本</p></div>
          <button class="modal-close" type="button" data-close-modal aria-label="关闭详情" title="关闭详情">×</button>
        </div>
        <div class="modal-body">
          <div class="modal-metrics">
            <div class="modal-metric"><span>Views</span><strong>${escapeHtml(item.views)}</strong></div>
            <div class="modal-metric"><span>CTR</span><strong>${escapeHtml(item.ctr)}</strong></div>
            <div class="modal-metric"><span>Share Rate</span><strong>${escapeHtml(item.shareRate)}</strong></div>
            <div class="modal-metric"><span>同池排名</span><strong>${escapeHtml(item.rank)}</strong></div>
          </div>
          <div class="analysis-grid">
            <div class="analysis-item"><strong>Hook 机制</strong><p>${escapeHtml(item.hook)}</p></div>
            <div class="analysis-item"><strong>内容结构</strong><p>${escapeHtml(item.structure)}</p></div>
            <div class="analysis-item"><strong>产品植入</strong><p>${escapeHtml(item.productPlacement)}</p></div>
            <div class="analysis-item"><strong>CTA 类型与时机</strong><p>${escapeHtml(item.cta)}</p></div>
          </div>
          <div class="notice" style="margin-top:16px;"><span class="notice-icon">i</span><div><strong>案例解读提示</strong>该排名只用于定位同类参考样本，不能跨产品线、语言或投放目标直接比较。</div></div>
        </div>
      </section>
    </div>
  `;
}

document.addEventListener("click", event => {
  const routeTarget = event.target.closest("[data-route]");
  if (routeTarget) {
    event.preventDefault();
    state.mobileNavOpen = false;
    navigate(routeTarget.dataset.route);
    return;
  }

  const objectiveTarget = event.target.closest("[data-objective]");
  if (objectiveTarget) {
    state.objective = objectiveTarget.dataset.objective;
    renderApp();
    return;
  }

  const reportTypeTarget = event.target.closest("[data-report-type]");
  if (reportTypeTarget) {
    state.reportType = reportTypeTarget.dataset.reportType;
    state.period = REPORTS[state.reportType].periods[0];
    renderApp();
    return;
  }

  const periodTarget = event.target.closest("[data-period]");
  if (periodTarget) {
    state.period = periodTarget.dataset.period;
    renderApp();
    return;
  }

  const materialTarget = event.target.closest("[data-material]");
  if (materialTarget) {
    openMaterial(materialTarget.dataset.material);
    return;
  }

  if (event.target.closest("[data-close-modal]")) {
    $("#modalRoot").innerHTML = "";
    return;
  }

  const action = event.target.closest("[data-demo-action]");
  if (action) {
    const name = action.dataset.demoAction;
    if (name === "refresh") showToast("演示状态已刷新，未连接业务后端。", "success");
    if (name === "reset-filters") {
      state.product = "全部产品线";
      state.language = "全部语言";
      state.objectiveFilter = "全部目标";
      state.type = "全部类型";
      renderApp();
    }
    if (name === "show-method") showToast("当前页面展示的是脱敏口径说明。", "success");
  }

  if (event.target.id === "mobileMenuButton") {
    state.mobileNavOpen = !state.mobileNavOpen;
    $("#sidebar").classList.toggle("open", state.mobileNavOpen);
  }
});

document.addEventListener("change", event => {
  const filter = event.target.closest("[data-filter]");
  if (!filter) return;
  state[filter.dataset.filter] = filter.value;
  renderApp();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    $("#modalRoot").innerHTML = "";
    state.mobileNavOpen = false;
    $("#sidebar").classList.remove("open");
  }
});

window.addEventListener("hashchange", () => {
  state.mobileNavOpen = false;
  renderApp();
});

renderApp();
