/* ============================================================
   SAP S/4HANA Fiori Launchpad - SPA Application
   ============================================================ */

// ---- Router ----
const routes = {
  'login': renderLogin,
  'launchpad': renderLaunchpad,
  'fi-journal': renderFIJournal,
  'fi-reports': renderFIReports,
  'co-cost-center': renderCOCostCenter,
  'mm-purchase-order': renderMMPurchaseOrder,
  'mm-inventory': renderMMInventory,
  'sd-sales-order': renderSDSalesOrder,
  'pp-production': renderPPProduction,
  'hcm-employee': renderHCMEmployee,
  'manual': renderManual
};

let currentRoute = 'launchpad';

function navigate(route) {
  currentRoute = route;
  const fn = routes[route];
  if (fn) {
    document.getElementById('app').innerHTML = fn();
    bindEvents();
  }
}

function bindEvents() {
  // Delegate click for data-route links
  document.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.route);
    });
  });
}

// ---- Toast ----
function showToast(msg) {
  let toast = document.getElementById('sap-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'sap-toast';
    toast.className = 'sap-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ---- Shell Bar ----
function shellBar() {
  return `
  <div class="sap-shell">
    <div class="sap-shell-logo" data-route="launchpad">
      <div class="sap-logo-icon">SAP</div>
      <span class="sap-logo-text">S/4HANA Cloud</span>
    </div>
    <div class="sap-shell-search">
      <input type="text" placeholder="搜索应用..." />
      <span class="search-icon">&#128269;</span>
    </div>
    <div class="sap-shell-actions">
      <div class="sap-shell-action" title="通知">&#128276;<span class="badge">3</span></div>
      <div class="sap-shell-action" title="帮助">&#10067;</div>
      <div class="sap-shell-user">
        <div class="avatar">WL</div>
        <span class="username">Willy</span>
      </div>
    </div>
  </div>`;
}

// ============================================================
// LOGIN PAGE
// ============================================================
function renderLogin() {
  return `
  <div class="sap-login-page">
    <div class="sap-login-card">
      <div class="sap-login-logo">
        <div class="logo-icon">SAP</div>
        <h1>SAP S/4HANA Cloud</h1>
        <div class="subtitle">智能企业 ERP 系统</div>
      </div>
      <div class="sap-login-hint">
        &#128161; 演示系统 - 点击登录直接进入 Fiori Launchpad
      </div>
      <div class="sap-login-form">
        <input class="sap-input" type="text" placeholder="用户名" value="WILLY" readonly />
        <input class="sap-input" type="password" placeholder="密码" value="demo1234" />
        <button class="login-btn" onclick="navigate('launchpad')">登 录</button>
      </div>
      <div class="sap-login-footer">
        &copy; 2026 上海智造科技有限公司 - SAP S/4HANA Cloud 模拟系统
      </div>
    </div>
  </div>`;
}

// ============================================================
// FIORI LAUNCHPAD
// ============================================================
function renderLaunchpad() {
  const k = SAP_DATA.kpiData;
  return `
  ${shellBar()}
  <div class="sap-launchpad">
    <div class="sap-launchpad-header">
      <h1>主页</h1>
      <div class="sap-launchpad-toolbar">
        <button class="sap-btn sap-btn-ghost">&#128466; 编辑主页</button>
        <button class="sap-btn sap-btn-ghost">&#9881; 个性化</button>
        <button class="sap-btn sap-btn-primary" data-route="manual">&#128214; 操作手册</button>
      </div>
    </div>

    <!-- KPI Overview -->
    <div class="sap-tile-group">
      <div class="sap-tile-group-title">业务概览</div>
      <div class="sap-tile-grid">
        <div class="sap-tile sap-tile-dynamic" data-route="fi-reports">
          <div class="sap-tile-header">财务概览</div>
          <div class="sap-tile-content">
            <div class="kpi-value">865<span class="kpi-unit">万元</span></div>
            <div class="kpi-trend kpi-up">&#9650; +10.6% 同比上月</div>
            <div class="mini-chart">
              ${SAP_DATA.financialSummary.monthlyRevenue.map(m => `<div class="bar" style="height:${m.value/865*40}px"></div>`).join('')}
            </div>
          </div>
          <div class="sap-tile-footer">本月营收</div>
        </div>

        <div class="sap-tile sap-tile-dynamic" data-route="fi-journal">
          <div class="sap-tile-header">总账</div>
          <div class="sap-tile-content">
            <div class="kpi-value">${k.pendingJournalEntries}</div>
            <div class="kpi-trend kpi-warning">&#9888; 待处理凭证</div>
          </div>
          <div class="sap-tile-footer">日记账分录</div>
        </div>

        <div class="sap-tile sap-tile-dynamic" data-route="mm-purchase-order">
          <div class="sap-tile-header">采购</div>
          <div class="sap-tile-content">
            <div class="kpi-value">${k.pendingPurchaseOrders}</div>
            <div class="kpi-trend kpi-up">&#9650; 本周新增2单</div>
          </div>
          <div class="sap-tile-footer">待处理采购订单</div>
        </div>

        <div class="sap-tile sap-tile-dynamic" data-route="sd-sales-order">
          <div class="sap-tile-header">销售</div>
          <div class="sap-tile-content">
            <div class="kpi-value">${k.openSalesOrders}</div>
            <div class="kpi-trend kpi-up">&#9650; 待交付订单</div>
          </div>
          <div class="sap-tile-footer">销售订单</div>
        </div>
      </div>
    </div>

    <!-- Finance Apps -->
    <div class="sap-tile-group">
      <div class="sap-tile-group-title">
        财务会计 (FI)
        <span class="group-actions">4 个应用</span>
      </div>
      <div class="sap-tile-grid">
        <div class="sap-tile" data-route="fi-journal">
          <div class="sap-tile-header">财务会计</div>
          <div class="sap-tile-content">
            <div class="sap-tile-icon tile-fi white-icon">&#128221;</div>
            <div class="sap-tile-title">通用日记账分录</div>
            <div class="sap-tile-subtitle">创建和管理总账凭证</div>
          </div>
          <div class="sap-tile-footer">Fiori App ID: F0720</div>
        </div>
        <div class="sap-tile" data-route="fi-reports">
          <div class="sap-tile-header">财务会计</div>
          <div class="sap-tile-content">
            <div class="sap-tile-icon tile-fi white-icon">&#128202;</div>
            <div class="sap-tile-title">财务报表分析</div>
            <div class="sap-tile-subtitle">利润表 / 资产负债表 / 现金流量</div>
          </div>
          <div class="sap-tile-footer">Fiori App ID: F0768</div>
        </div>
      </div>
    </div>

    <!-- Controlling Apps -->
    <div class="sap-tile-group">
      <div class="sap-tile-group-title">
        管理会计 (CO)
        <span class="group-actions">2 个应用</span>
      </div>
      <div class="sap-tile-grid">
        <div class="sap-tile" data-route="co-cost-center">
          <div class="sap-tile-header">管理会计</div>
          <div class="sap-tile-content">
            <div class="sap-tile-icon tile-co white-icon">&#128176;</div>
            <div class="sap-tile-title">成本中心会计</div>
            <div class="sap-tile-subtitle">预算执行与差异分析</div>
          </div>
          <div class="sap-tile-footer">Fiori App ID: F0846</div>
        </div>
      </div>
    </div>

    <!-- MM Apps -->
    <div class="sap-tile-group">
      <div class="sap-tile-group-title">
        物料管理 (MM)
        <span class="group-actions">4 个应用</span>
      </div>
      <div class="sap-tile-grid">
        <div class="sap-tile" data-route="mm-purchase-order">
          <div class="sap-tile-header">物料管理</div>
          <div class="sap-tile-content">
            <div class="sap-tile-icon tile-mm white-icon">&#128722;</div>
            <div class="sap-tile-title">采购订单管理</div>
            <div class="sap-tile-subtitle">创建 / 审批 / 收货</div>
          </div>
          <div class="sap-tile-footer">Fiori App ID: F2203</div>
        </div>
        <div class="sap-tile" data-route="mm-inventory">
          <div class="sap-tile-header">物料管理</div>
          <div class="sap-tile-content">
            <div class="sap-tile-icon tile-mm white-icon">&#128230;</div>
            <div class="sap-tile-title">库存概览</div>
            <div class="sap-tile-subtitle">物料库存与批次管理</div>
          </div>
          <div class="sap-tile-footer">Fiori App ID: F2251</div>
        </div>
      </div>
    </div>

    <!-- SD Apps -->
    <div class="sap-tile-group">
      <div class="sap-tile-group-title">
        销售与分销 (SD)
        <span class="group-actions">2 个应用</span>
      </div>
      <div class="sap-tile-grid">
        <div class="sap-tile" data-route="sd-sales-order">
          <div class="sap-tile-header">销售与分销</div>
          <div class="sap-tile-content">
            <div class="sap-tile-icon tile-sd white-icon">&#128717;</div>
            <div class="sap-tile-title">销售订单管理</div>
            <div class="sap-tile-subtitle">订单 / 交付 / 开票</div>
          </div>
          <div class="sap-tile-footer">Fiori App ID: F1874</div>
        </div>
      </div>
    </div>

    <!-- PP Apps -->
    <div class="sap-tile-group">
      <div class="sap-tile-group-title">
        生产计划 (PP)
        <span class="group-actions">2 个应用</span>
      </div>
      <div class="sap-tile-grid">
        <div class="sap-tile" data-route="pp-production">
          <div class="sap-tile-header">生产计划</div>
          <div class="sap-tile-content">
            <div class="sap-tile-icon tile-pp white-icon">&#9881;</div>
            <div class="sap-tile-title">生产订单管理</div>
            <div class="sap-tile-subtitle">工单下达 / 进度跟踪 / 完工确认</div>
          </div>
          <div class="sap-tile-footer">Fiori App ID: F0581</div>
        </div>
      </div>
    </div>

    <!-- HCM Apps -->
    <div class="sap-tile-group">
      <div class="sap-tile-group-title">
        人力资源 (HCM)
        <span class="group-actions">2 个应用</span>
      </div>
      <div class="sap-tile-grid">
        <div class="sap-tile" data-route="hcm-employee">
          <div class="sap-tile-header">人力资源</div>
          <div class="sap-tile-content">
            <div class="sap-tile-icon tile-hcm white-icon">&#128100;</div>
            <div class="sap-tile-title">员工管理</div>
            <div class="sap-tile-subtitle">人员信息 / 组织结构</div>
          </div>
          <div class="sap-tile-footer">Fiori App ID: F4111</div>
        </div>
      </div>
    </div>

    <div style="padding: 0 40px 32px; font-size: 12px; color: var(--sapTextSecondary);">
      &copy; 2026 上海智造科技有限公司 | SAP S/4HANA Cloud 模拟系统 v1.0 | 客户端: 100 | 语言: ZH
    </div>
  </div>`;
}

// ============================================================
// APP WRAPPER
// ============================================================
function appShell(title, routeId, icon, iconClass, content) {
  return `
  ${shellBar()}
  <div class="sap-app-container">
    <div class="sap-app-header">
      <div class="sap-app-header-left">
        <button class="sap-app-back-btn" data-route="launchpad" title="返回主页">&#8592;</button>
        <div class="sap-tile-icon ${iconClass} white-icon" style="width:32px;height:32px;font-size:16px;">${icon}</div>
        <span class="sap-app-title">${title}</span>
      </div>
      <div class="sap-app-header-right">
        <button class="sap-btn sap-btn-sm" onclick="showToast('已导出为 Excel')">&#128190; 导出</button>
        <button class="sap-btn sap-btn-sm" onclick="showToast('已添加到收藏夹')">&#9734; 收藏</button>
      </div>
    </div>
    <div class="sap-app-content">
      ${content}
    </div>
  </div>`;
}

// ============================================================
// FI - 通用日记账分录
// ============================================================
function renderFIJournal() {
  const rows = SAP_DATA.journalEntries.map(j => `
    <tr onclick="showJournalDetail('${j.id}')">
      <td class="link-cell"><a href="javascript:void(0)">${j.id}</a></td>
      <td>${j.date}</td>
      <td>${j.docType}</td>
      <td>${j.company}</td>
      <td>${j.period}</td>
      <td class="text-right">${j.totalDebit.toLocaleString('zh-CN', {minimumFractionDigits:2})}</td>
      <td class="text-right">${j.totalCredit.toLocaleString('zh-CN', {minimumFractionDigits:2})}</td>
      <td><span class="sap-badge ${j.status === '已过账' ? 'sap-badge-success' : j.status === '草稿' ? 'sap-badge-warning' : 'sap-badge-neutral'}">${j.status}</span></td>
    </tr>
  `).join('');

  return appShell('通用日记账分录', 'fi-journal', '&#128221;', 'tile-fi', `
    <div class="sap-message-strip sap-message-strip-info">
      &#128161; 提示：点击凭证编号查看明细行。使用上方筛选器快速查找凭证。
    </div>

    <div class="sap-filter-bar">
      <div class="sap-form-item">
        <label>凭证编号</label>
        <input class="sap-input" placeholder="输入凭证编号" />
      </div>
      <div class="sap-form-item">
        <label>公司代码</label>
        <select class="sap-select"><option>1000 - 上海智造科技</option><option>2000 - 苏州工厂</option></select>
      </div>
      <div class="sap-form-item">
        <label>过账日期</label>
        <input class="sap-input" type="date" value="2026-07-01" />
      </div>
      <div class="sap-form-item">
        <label>至</label>
        <input class="sap-input" type="date" value="2026-07-31" />
      </div>
      <div class="sap-form-item">
        <label>状态</label>
        <select class="sap-select"><option>全部</option><option>已过账</option><option>草稿</option></select>
      </div>
      <div class="filter-actions">
        <button class="sap-btn sap-btn-primary" onclick="showToast('正在搜索...')">搜索</button>
        <button class="sap-btn">重置</button>
      </div>
    </div>

    <div class="sap-table-toolbar">
      <button class="sap-btn sap-btn-primary" onclick="showCreateJournalDialog()">&#43; 创建凭证</button>
      <button class="sap-btn" onclick="showToast('已选择凭证')">过账</button>
      <button class="sap-btn">批量审批</button>
      <span style="margin-left:auto; font-size:12px; color:var(--sapTextSecondary);">共 ${SAP_DATA.journalEntries.length} 条记录</span>
    </div>

    <div class="sap-table-wrapper">
      <table class="sap-table">
        <thead>
          <tr>
            <th>凭证编号</th>
            <th>过账日期</th>
            <th>凭证类型</th>
            <th>公司代码</th>
            <th>期间</th>
            <th class="text-right">借方合计</th>
            <th class="text-right">贷方合计</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>

    <div class="sap-dialog-overlay" id="journal-dialog">
      <div class="sap-dialog" style="min-width:720px;">
        <div class="sap-dialog-header">
          <h3 id="dialog-title">凭证明细</h3>
          <button class="sap-dialog-close" onclick="closeDialog('journal-dialog')">&times;</button>
        </div>
        <div class="sap-dialog-body" id="dialog-body"></div>
        <div class="sap-dialog-footer">
          <button class="sap-btn" onclick="closeDialog('journal-dialog')">关闭</button>
          <button class="sap-btn sap-btn-primary" onclick="showToast('凭证已打印'); closeDialog('journal-dialog');">打印凭证</button>
        </div>
      </div>
    </div>
  `);
}

function showJournalDetail(id) {
  const j = SAP_DATA.journalEntries.find(e => e.id === id);
  if (!j) return;
  const rows = j.postings.map(p => `
    <tr>
      <td>${p.account}</td>
      <td>${p.desc}</td>
      <td>${p.costCenter}</td>
      <td class="text-right">${p.debit > 0 ? p.debit.toLocaleString('zh-CN', {minimumFractionDigits:2}) : ''}</td>
      <td class="text-right">${p.credit > 0 ? p.credit.toLocaleString('zh-CN', {minimumFractionDigits:2}) : ''}</td>
    </tr>
  `).join('');
  document.getElementById('dialog-title').textContent = `凭证 ${j.id} - 明细`;
  document.getElementById('dialog-body').innerHTML = `
    <div class="sap-form-row" style="margin-bottom:16px;">
      <div class="sap-form-item"><label>过账日期</label><input class="sap-input readonly" value="${j.date}" readonly /></div>
      <div class="sap-form-item"><label>凭证类型</label><input class="sap-input readonly" value="${j.docType}" readonly /></div>
      <div class="sap-form-item"><label>公司代码</label><input class="sap-input readonly" value="${j.company}" readonly /></div>
      <div class="sap-form-item"><label>状态</label><input class="sap-input readonly" value="${j.status}" readonly /></div>
    </div>
    <div class="sap-table-wrapper">
      <table class="sap-table">
        <thead><tr><th>科目编号</th><th>科目描述</th><th>成本中心</th><th class="text-right">借方</th><th class="text-right">贷方</th></tr></thead>
        <tbody>${rows}
          <tr style="font-weight:600; background:var(--sapTableHeaderBackground);">
            <td colspan="3" class="text-right">合计</td>
            <td class="text-right">${j.totalDebit.toLocaleString('zh-CN', {minimumFractionDigits:2})}</td>
            <td class="text-right">${j.totalCredit.toLocaleString('zh-CN', {minimumFractionDigits:2})}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
  document.getElementById('journal-dialog').classList.add('active');
}

function showCreateJournalDialog() {
  document.getElementById('dialog-title').textContent = '创建总账凭证';
  document.getElementById('dialog-body').innerHTML = `
    <div class="sap-message-strip sap-message-strip-info">&#128161; 请填写凭证抬头和行项目，借贷必须平衡。</div>
    <div class="sap-form-row">
      <div class="sap-form-item"><label>过账日期 <span class="required">*</span></label><input class="sap-input" type="date" value="2026-07-29" /></div>
      <div class="sap-form-item"><label>凭证类型 <span class="required">*</span></label><select class="sap-select"><option>SA - 总账凭证</option><option>KA - 供应商凭证</option><option>DA - 客户凭证</option></select></div>
      <div class="sap-form-item"><label>公司代码 <span class="required">*</span></label><select class="sap-select"><option>1000 - 上海智造科技</option><option>2000 - 苏州工厂</option></select></div>
      <div class="sap-form-item"><label>参考</label><input class="sap-input" placeholder="参考号" /></div>
    </div>
    <div class="sap-form-item" style="margin-bottom:12px;"><label>凭证抬头文本</label><input class="sap-input" placeholder="简要描述" /></div>
    <div class="sap-table-wrapper" style="margin-top:8px;">
      <table class="sap-table">
        <thead><tr><th>序号</th><th>总账科目</th><th>成本中心</th><th class="text-right">借方(CNY)</th><th class="text-right">贷方(CNY)</th><th>行项目文本</th></tr></thead>
        <tbody>
          <tr><td>1</td><td><input class="sap-input sap-btn-sm" placeholder="科目编号" style="width:120px;" /></td><td><input class="sap-input sap-btn-sm" placeholder="成本中心" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm text-right" placeholder="0.00" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm text-right" placeholder="0.00" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm" placeholder="描述" style="width:150px;" /></td></tr>
          <tr><td>2</td><td><input class="sap-input sap-btn-sm" placeholder="科目编号" style="width:120px;" /></td><td><input class="sap-input sap-btn-sm" placeholder="成本中心" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm text-right" placeholder="0.00" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm text-right" placeholder="0.00" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm" placeholder="描述" style="width:150px;" /></td></tr>
          <tr><td>3</td><td><input class="sap-input sap-btn-sm" placeholder="科目编号" style="width:120px;" /></td><td><input class="sap-input sap-btn-sm" placeholder="成本中心" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm text-right" placeholder="0.00" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm text-right" placeholder="0.00" style="width:100px;" /></td><td><input class="sap-input sap-btn-sm" placeholder="描述" style="width:150px;" /></td></tr>
        </tbody>
      </table>
    </div>
    <div style="margin-top:8px; font-size:12px; color:var(--sapTextSecondary);">余额: <span style="color:var(--sapSuccess); font-weight:600;">0.00 CNY (已平衡)</span></div>
  `;
  document.getElementById('journal-dialog').classList.add('active');
}

// ============================================================
// FI - 财务报表分析
// ============================================================
function renderFIReports() {
  const f = SAP_DATA.financialSummary;
  const maxRevenue = Math.max(...f.monthlyRevenue.map(m => m.value));
  const maxExpense = Math.max(...f.monthlyExpense.map(m => m.value));
  const maxVal = Math.max(maxRevenue, maxExpense);

  function fmt(v) { return v.toLocaleString('zh-CN', {minimumFractionDigits:0}); }
  function pct(v) { return v >= 0 ? `+${v.toFixed(1)}%` : `${v.toFixed(1)}%`; }
  function trendClass(v) { return v >= 0 ? 'kpi-up' : 'kpi-down'; }
  function trendIcon(v) { return v >= 0 ? '&#9650;' : '&#9660;'; }

  return appShell('财务报表分析', 'fi-reports', '&#128202;', 'tile-fi', `
    <div class="kpi-grid">
      <div class="sap-kpi-card">
        <div class="kpi-label">本月营业收入</div>
        <div class="kpi-number">${fmt(f.revenue.current / 10000)}<span style="font-size:14px;color:var(--sapTextSecondary);"> 万元</span></div>
        <div class="kpi-delta ${trendClass(f.revenue.change)}">${trendIcon(f.revenue.change)} ${pct(f.revenue.change)} 同比</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">本月毛利</div>
        <div class="kpi-number">${fmt(f.grossProfit.current / 10000)}<span style="font-size:14px;color:var(--sapTextSecondary);"> 万元</span></div>
        <div class="kpi-delta ${trendClass(f.grossProfit.change)}">${trendIcon(f.grossProfit.change)} ${pct(f.grossProfit.change)} 同比</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">本月净利润</div>
        <div class="kpi-number">${fmt(f.netProfit.current / 10000)}<span style="font-size:14px;color:var(--sapTextSecondary);"> 万元</span></div>
        <div class="kpi-delta ${trendClass(f.netProfit.change)}">${trendIcon(f.netProfit.change)} ${pct(f.netProfit.change)} 同比</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">经营现金流</div>
        <div class="kpi-number">${fmt(f.cashFlow.current / 10000)}<span style="font-size:14px;color:var(--sapTextSecondary);"> 万元</span></div>
        <div class="kpi-delta ${trendClass(f.cashFlow.change)}">${trendIcon(f.cashFlow.change)} ${pct(f.cashFlow.change)} 同比</div>
      </div>
    </div>

    <div class="sap-object-page-section">
      <div class="sap-section-header">营收与支出趋势 (万元)</div>
      <div class="sap-section-content">
        <div style="display:flex; align-items:flex-end; gap:24px; height:200px; padding:12px 20px 28px; border-bottom:2px solid var(--sapBorderLight); position:relative;">
          ${f.monthlyRevenue.map((m, i) => `
            <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:4px;">
              <div style="display:flex; gap:4px; align-items:flex-end; height:160px;">
                <div style="width:24px; background:var(--sapPrimary); border-radius:3px 3px 0 0; height:${m.value/maxVal*160}px; position:relative;" title="营收 ${m.value}万">
                  <div style="position:absolute; top:-18px; left:50%; transform:translateX(-50%); font-size:10px; color:var(--sapPrimary); font-weight:600;">${m.value}</div>
                </div>
                <div style="width:24px; background:#ff8c42; border-radius:3px 3px 0 0; height:${f.monthlyExpense[i].value/maxVal*160}px;" title="支出 ${f.monthlyExpense[i].value}万"></div>
              </div>
              <div style="font-size:11px; color:var(--sapTextSecondary);">${m.month}</div>
            </div>
          `).join('')}
        </div>
        <div style="display:flex; gap:24px; margin-top:8px; font-size:12px;">
          <div style="display:flex; align-items:center; gap:4px;"><div style="width:12px;height:12px;background:var(--sapPrimary);border-radius:2px;"></div> 营业收入</div>
          <div style="display:flex; align-items:center; gap:4px;"><div style="width:12px;height:12px;background:#ff8c42;border-radius:2px;"></div> 营业支出</div>
        </div>
      </div>
    </div>

    <div class="sap-object-page-section">
      <div class="sap-section-header">利润表摘要 (2026年7月)</div>
      <div class="sap-section-content">
        <div class="sap-table-wrapper">
          <table class="sap-table">
            <thead><tr><th>项目</th><th class="text-right">本期金额 (元)</th><th class="text-right">上期金额 (元)</th><th class="text-right">同比变化</th></tr></thead>
            <tbody>
              <tr><td>一、营业收入</td><td class="text-right">${fmt(f.revenue.current)}</td><td class="text-right">${fmt(f.revenue.previous)}</td><td class="text-right ${trendClass(f.revenue.change)}">${pct(f.revenue.change)}</td></tr>
              <tr><td>　减：营业成本</td><td class="text-right">${fmt(f.costOfSales.current)}</td><td class="text-right">${fmt(f.costOfSales.previous)}</td><td class="text-right">${pct(f.costOfSales.change)}</td></tr>
              <tr style="font-weight:600; background:var(--sapHighlight);"><td>二、毛利润</td><td class="text-right">${fmt(f.grossProfit.current)}</td><td class="text-right">${fmt(f.grossProfit.previous)}</td><td class="text-right ${trendClass(f.grossProfit.change)}">${pct(f.grossProfit.change)}</td></tr>
              <tr><td>　减：管理费用 + 销售费用</td><td class="text-right">${fmt(f.operatingExpense.current)}</td><td class="text-right">${fmt(f.operatingExpense.previous)}</td><td class="text-right">${pct(f.operatingExpense.change)}</td></tr>
              <tr style="font-weight:600; background:var(--sapHighlight);"><td>三、净利润</td><td class="text-right">${fmt(f.netProfit.current)}</td><td class="text-right">${fmt(f.netProfit.previous)}</td><td class="text-right ${trendClass(f.netProfit.change)}">${pct(f.netProfit.change)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `);
}

// ============================================================
// CO - 成本中心会计
// ============================================================
function renderCOCostCenter() {
  const rows = SAP_DATA.costCenters.map(c => `
    <tr onclick="showCostCenterDetail('${c.id}')">
      <td class="link-cell"><a href="javascript:void(0)">${c.id}</a></td>
      <td>${c.name}</td>
      <td>${c.hierarchy}</td>
      <td>${c.responsible}</td>
      <td class="text-right">${c.planBudget.toLocaleString('zh-CN')}</td>
      <td class="text-right">${c.actualCost.toLocaleString('zh-CN')}</td>
      <td class="text-right ${c.variance > 0 ? '' : 'text-secondary'}" style="color:${c.variance > 0 ? 'var(--sapError)' : 'var(--sapTextSecondary)'}; font-weight:${c.variance > 0 ? '600' : '400'};">${c.variance >= 0 ? '+' : ''}${c.variance.toLocaleString('zh-CN')}</td>
      <td class="text-right ${c.variancePct > 0 ? '' : ''}" style="color:${c.variancePct > 0 ? 'var(--sapError)' : 'var(--sapSuccess)'};">${c.variancePct > 0 ? '+' : ''}${c.variancePct.toFixed(1)}%</td>
      <td><span class="sap-badge ${c.status === '超预算' ? 'sap-badge-error' : 'sap-badge-success'}">${c.status}</span></td>
    </tr>
  `).join('');

  const totalPlan = SAP_DATA.costCenters.reduce((s, c) => s + c.planBudget, 0);
  const totalActual = SAP_DATA.costCenters.reduce((s, c) => s + c.actualCost, 0);
  const utilization = (totalActual / totalPlan * 100).toFixed(1);

  return appShell('成本中心会计', 'co-cost-center', '&#128176;', 'tile-co', `
    <div class="kpi-grid">
      <div class="sap-kpi-card">
        <div class="kpi-label">总预算 (CNY)</div>
        <div class="kpi-number">${totalPlan.toLocaleString('zh-CN')}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">实际发生 (CNY)</div>
        <div class="kpi-number">${totalActual.toLocaleString('zh-CN')}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">预算执行率</div>
        <div class="kpi-number">${utilization}%</div>
        <div class="kpi-delta ${utilization > 100 ? 'kpi-down' : 'kpi-up'}">${utilization > 100 ? '&#9660; 超预算' : '&#9650; 预算内'}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">超预算中心数</div>
        <div class="kpi-number">${SAP_DATA.costCenters.filter(c => c.variance > 0).length}</div>
      </div>
    </div>

    <div class="sap-filter-bar">
      <div class="sap-form-item"><label>成本中心</label><input class="sap-input" placeholder="输入编码" /></div>
      <div class="sap-form-item"><label>负责人</label><input class="sap-input" placeholder="负责人姓名" /></div>
      <div class="sap-form-item"><label>状态</label><select class="sap-select"><option>全部</option><option>活跃</option><option>超预算</option></select></div>
      <div class="filter-actions">
        <button class="sap-btn sap-btn-primary">搜索</button>
        <button class="sap-btn">重置</button>
      </div>
    </div>

    <div class="sap-table-toolbar">
      <button class="sap-btn sap-btn-primary" onclick="showToast('新建成本中心窗口已打开')">&#43; 新建</button>
      <button class="sap-btn">导出报表</button>
      <span style="margin-left:auto; font-size:12px; color:var(--sapTextSecondary);">共 ${SAP_DATA.costCenters.length} 个成本中心</span>
    </div>

    <div class="sap-table-wrapper">
      <table class="sap-table">
        <thead><tr>
          <th>成本中心</th><th>名称</th><th>层次结构</th><th>负责人</th>
          <th class="text-right">计划预算</th><th class="text-right">实际成本</th>
          <th class="text-right">差异</th><th class="text-right">差异率</th><th>状态</th>
        </tr></thead>
        <tbody>
          ${rows}
          <tr style="font-weight:600; background:var(--sapTableHeaderBackground);">
            <td colspan="4" class="text-right">合计</td>
            <td class="text-right">${totalPlan.toLocaleString('zh-CN')}</td>
            <td class="text-right">${totalActual.toLocaleString('zh-CN')}</td>
            <td class="text-right">${(totalActual - totalPlan).toLocaleString('zh-CN')}</td>
            <td class="text-right">${utilization}%</td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  `);
}

function showCostCenterDetail(id) {
  const c = SAP_DATA.costCenters.find(e => e.id === id);
  if (!c) return;
  showToast(`成本中心 ${c.id} - ${c.name} | 执行率: ${(c.actualCost/c.planBudget*100).toFixed(1)}%`);
}

// ============================================================
// MM - 采购订单管理
// ============================================================
function renderMMPurchaseOrder() {
  const statusMap = { '已创建': 'sap-badge-warning', '已批准': 'sap-badge-info', '已收货': 'sap-badge-success', '已开票': 'sap-badge-neutral' };
  const rows = SAP_DATA.purchaseOrders.map(p => `
    <tr onclick="showToast('查看采购订单 ${p.po} 详情')">
      <td class="link-cell"><a href="javascript:void(0)">${p.po}</a></td>
      <td>${p.vendor}</td>
      <td>${p.date}</td>
      <td>${p.material}</td>
      <td class="text-right">${p.qty.toLocaleString('zh-CN')}</td>
      <td>${p.unit}</td>
      <td class="text-right">${p.price.toFixed(2)}</td>
      <td class="text-right">${p.total.toLocaleString('zh-CN', {minimumFractionDigits:2})}</td>
      <td><span class="sap-badge ${statusMap[p.status] || 'sap-badge-neutral'}">${p.status}</span></td>
      <td>${p.deliveryDate}</td>
    </tr>
  `).join('');

  const totalValue = SAP_DATA.purchaseOrders.reduce((s, p) => s + p.total, 0);

  return appShell('采购订单管理', 'mm-purchase-order', '&#128722;', 'tile-mm', `
    <div class="sap-filter-bar">
      <div class="sap-form-item"><label>采购订单号</label><input class="sap-input" placeholder="输入PO号" /></div>
      <div class="sap-form-item"><label>供应商</label><input class="sap-input" placeholder="供应商编号/名称" /></div>
      <div class="sap-form-item"><label>订单日期 从</label><input class="sap-input" type="date" value="2026-07-01" /></div>
      <div class="sap-form-item"><label>至</label><input class="sap-input" type="date" value="2026-07-31" /></div>
      <div class="sap-form-item"><label>状态</label><select class="sap-select"><option>全部</option><option>已创建</option><option>已批准</option><option>已收货</option><option>已开票</option></select></div>
      <div class="filter-actions">
        <button class="sap-btn sap-btn-primary">搜索</button>
        <button class="sap-btn">重置</button>
      </div>
    </div>

    <div class="sap-table-toolbar">
      <button class="sap-btn sap-btn-primary" onclick="showToast('新建采购订单向导已启动')">&#43; 创建采购订单</button>
      <button class="sap-btn">批量审批</button>
      <button class="sap-btn">打印</button>
      <span style="margin-left:auto; font-size:12px; color:var(--sapTextSecondary);">共 ${SAP_DATA.purchaseOrders.length} 条 | 总金额: ¥${totalValue.toLocaleString('zh-CN', {minimumFractionDigits:2})}</span>
    </div>

    <div class="sap-table-wrapper">
      <table class="sap-table">
        <thead><tr>
          <th>采购订单号</th><th>供应商</th><th>订单日期</th><th>物料</th>
          <th class="text-right">数量</th><th>单位</th><th class="text-right">单价</th>
          <th class="text-right">总金额</th><th>状态</th><th>交货日期</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `);
}

// ============================================================
// MM - 库存概览
// ============================================================
function renderMMInventory() {
  const statusMap = { '可用': 'sap-badge-success', '质检中': 'sap-badge-warning', '冻结': 'sap-badge-error' };
  const rows = SAP_DATA.inventory.map(i => `
    <tr onclick="showToast('查看物料 ${i.material} 库存明细')">
      <td class="link-cell"><a href="javascript:void(0)">${i.material}</a></td>
      <td>${i.desc}</td>
      <td>${i.plant}</td>
      <td>${i.storage}</td>
      <td>${i.batch}</td>
      <td class="text-right">${i.qty.toLocaleString('zh-CN')}</td>
      <td>${i.unit}</td>
      <td class="text-right">${i.value.toLocaleString('zh-CN', {minimumFractionDigits:2})}</td>
      <td><span class="sap-badge ${statusMap[i.status] || 'sap-badge-neutral'}">${i.status}</span></td>
    </tr>
  `).join('');

  const totalValue = SAP_DATA.inventory.reduce((s, i) => s + i.value, 0);
  const availableQty = SAP_DATA.inventory.filter(i => i.status === '可用').length;

  return appShell('库存概览', 'mm-inventory', '&#128230;', 'tile-mm', `
    <div class="kpi-grid">
      <div class="sap-kpi-card">
        <div class="kpi-label">物料种类</div>
        <div class="kpi-number">${SAP_DATA.inventory.length}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">库存总价值 (CNY)</div>
        <div class="kpi-number">${(totalValue / 10000).toFixed(1)}<span style="font-size:14px;color:var(--sapTextSecondary);"> 万元</span></div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">可用物料</div>
        <div class="kpi-number">${availableQty}<span style="font-size:14px;color:var(--sapTextSecondary);"> / ${SAP_DATA.inventory.length}</span></div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">冻结/质检中</div>
        <div class="kpi-number">${SAP_DATA.inventory.length - availableQty}</div>
      </div>
    </div>

    <div class="sap-filter-bar">
      <div class="sap-form-item"><label>物料编号</label><input class="sap-input" placeholder="物料编号" /></div>
      <div class="sap-form-item"><label>工厂</label><select class="sap-select"><option>全部</option><option>1000 上海</option><option>2000 苏州</option></select></div>
      <div class="sap-form-item"><label>库存状态</label><select class="sap-select"><option>全部</option><option>可用</option><option>质检中</option><option>冻结</option></select></div>
      <div class="filter-actions">
        <button class="sap-btn sap-btn-primary">搜索</button>
        <button class="sap-btn">重置</button>
      </div>
    </div>

    <div class="sap-table-toolbar">
      <button class="sap-btn sap-btn-primary" onclick="showToast('库存盘点已创建')">&#43; 创建盘点</button>
      <button class="sap-btn">库存转移</button>
      <button class="sap-btn">导出</button>
      <span style="margin-left:auto; font-size:12px; color:var(--sapTextSecondary);">共 ${SAP_DATA.inventory.length} 条记录</span>
    </div>

    <div class="sap-table-wrapper">
      <table class="sap-table">
        <thead><tr>
          <th>物料编号</th><th>物料描述</th><th>工厂</th><th>库存地点</th>
          <th>批次</th><th class="text-right">库存数量</th><th>单位</th>
          <th class="text-right">库存价值</th><th>状态</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `);
}

// ============================================================
// SD - 销售订单管理
// ============================================================
function renderSDSalesOrder() {
  const statusMap = { '处理中': 'sap-badge-info', '已确认': 'sap-badge-success', '已交付': 'sap-badge-neutral', '已开票': 'sap-badge-neutral', '已拒绝': 'sap-badge-error' };
  const rows = SAP_DATA.salesOrders.map(s => `
    <tr onclick="showToast('查看销售订单 ${s.so} 详情')">
      <td class="link-cell"><a href="javascript:void(0)">${s.so}</a></td>
      <td>${s.customer}</td>
      <td>${s.date}</td>
      <td>${s.material}</td>
      <td class="text-right">${s.qty.toLocaleString('zh-CN')}</td>
      <td>${s.unit}</td>
      <td class="text-right">${s.price.toFixed(2)}</td>
      <td class="text-right">${s.total.toLocaleString('zh-CN', {minimumFractionDigits:2})}</td>
      <td><span class="sap-badge ${statusMap[s.status] || 'sap-badge-neutral'}">${s.status}</span></td>
      <td>${s.deliveryDate}</td>
    </tr>
  `).join('');

  const totalValue = SAP_DATA.salesOrders.reduce((s, o) => s + o.total, 0);

  return appShell('销售订单管理', 'sd-sales-order', '&#128717;', 'tile-sd', `
    <div class="sap-filter-bar">
      <div class="sap-form-item"><label>销售订单号</label><input class="sap-input" placeholder="输入SO号" /></div>
      <div class="sap-form-item"><label>客户</label><input class="sap-input" placeholder="客户编号/名称" /></div>
      <div class="sap-form-item"><label>订单日期 从</label><input class="sap-input" type="date" value="2026-07-01" /></div>
      <div class="sap-form-item"><label>至</label><input class="sap-input" type="date" value="2026-07-31" /></div>
      <div class="sap-form-item"><label>状态</label><select class="sap-select"><option>全部</option><option>处理中</option><option>已确认</option><option>已交付</option><option>已开票</option><option>已拒绝</option></select></div>
      <div class="filter-actions">
        <button class="sap-btn sap-btn-primary">搜索</button>
        <button class="sap-btn">重置</button>
      </div>
    </div>

    <div class="sap-table-toolbar">
      <button class="sap-btn sap-btn-primary" onclick="showToast('新建销售订单向导已启动')">&#43; 创建销售订单</button>
      <button class="sap-btn">创建交货</button>
      <button class="sap-btn">开票</button>
      <span style="margin-left:auto; font-size:12px; color:var(--sapTextSecondary);">共 ${SAP_DATA.salesOrders.length} 条 | 总金额: ¥${totalValue.toLocaleString('zh-CN', {minimumFractionDigits:2})}</span>
    </div>

    <div class="sap-table-wrapper">
      <table class="sap-table">
        <thead><tr>
          <th>销售订单号</th><th>客户</th><th>订单日期</th><th>物料</th>
          <th class="text-right">数量</th><th>单位</th><th class="text-right">单价</th>
          <th class="text-right">总金额</th><th>状态</th><th>交货日期</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `);
}

// ============================================================
// PP - 生产订单管理
// ============================================================
function renderPPProduction() {
  const statusMap = { '已创建': 'sap-badge-warning', '已下达': 'sap-badge-info', '进行中': 'sap-badge-info', '已完工': 'sap-badge-success' };
  const rows = SAP_DATA.productionOrders.map(p => `
    <tr onclick="showToast('查看生产订单 ${p.order} 详情')">
      <td class="link-cell"><a href="javascript:void(0)">${p.order}</a></td>
      <td>${p.product}</td>
      <td>${p.plant}</td>
      <td class="text-right">${p.qty.toLocaleString('zh-CN')}</td>
      <td>${p.unit}</td>
      <td>${p.startDate}</td>
      <td>${p.endDate}</td>
      <td>
        <div style="display:flex; align-items:center; gap:6px;">
          <div style="width:80px; height:8px; background:var(--sapBorderLight); border-radius:4px; overflow:hidden;">
            <div style="width:${p.progress}%; height:100%; background:${p.progress === 100 ? 'var(--sapSuccess)' : 'var(--sapPrimary)'};"></div>
          </div>
          <span style="font-size:12px;">${p.progress}%</span>
        </div>
      </td>
      <td><span class="sap-badge ${statusMap[p.status] || 'sap-badge-neutral'}">${p.status}</span></td>
    </tr>
  `).join('');

  return appShell('生产订单管理', 'pp-production', '&#9881;', 'tile-pp', `
    <div class="kpi-grid">
      <div class="sap-kpi-card">
        <div class="kpi-label">生产订单总数</div>
        <div class="kpi-number">${SAP_DATA.productionOrders.length}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">进行中</div>
        <div class="kpi-number">${SAP_DATA.productionOrders.filter(p => p.status === '进行中' || p.status === '已下达').length}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">已完工</div>
        <div class="kpi-number">${SAP_DATA.productionOrders.filter(p => p.status === '已完工').length}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">平均完工率</div>
        <div class="kpi-number">${(SAP_DATA.productionOrders.reduce((s, p) => s + p.progress, 0) / SAP_DATA.productionOrders.length).toFixed(0)}%</div>
      </div>
    </div>

    <div class="sap-filter-bar">
      <div class="sap-form-item"><label>生产订单号</label><input class="sap-input" placeholder="输入订单号" /></div>
      <div class="sap-form-item"><label>产品</label><input class="sap-input" placeholder="物料编号" /></div>
      <div class="sap-form-item"><label>状态</label><select class="sap-select"><option>全部</option><option>已创建</option><option>已下达</option><option>进行中</option><option>已完工</option></select></div>
      <div class="filter-actions">
        <button class="sap-btn sap-btn-primary">搜索</button>
        <button class="sap-btn">重置</button>
      </div>
    </div>

    <div class="sap-table-toolbar">
      <button class="sap-btn sap-btn-primary" onclick="showToast('从计划订单转生产订单')">&#43; 创建生产订单</button>
      <button class="sap-btn">下达</button>
      <button class="sap-btn">完工确认</button>
      <button class="sap-btn">技术性完成</button>
      <span style="margin-left:auto; font-size:12px; color:var(--sapTextSecondary);">共 ${SAP_DATA.productionOrders.length} 条记录</span>
    </div>

    <div class="sap-table-wrapper">
      <table class="sap-table">
        <thead><tr>
          <th>生产订单号</th><th>产品</th><th>工厂</th>
          <th class="text-right">数量</th><th>单位</th>
          <th>开始日期</th><th>结束日期</th>
          <th>进度</th><th>状态</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `);
}

// ============================================================
// HCM - 员工管理
// ============================================================
function renderHCMEmployee() {
  const rows = SAP_DATA.employees.map(e => `
    <tr onclick="showToast('查看员工 ${e.name} 详情')">
      <td class="link-cell"><a href="javascript:void(0)">${e.pernr}</a></td>
      <td>${e.name}</td>
      <td>${e.dept}</td>
      <td>${e.position}</td>
      <td>${e.entryDate}</td>
      <td>${e.city}</td>
      <td>${e.email}</td>
      <td><span class="sap-badge sap-badge-success">${e.status}</span></td>
    </tr>
  `).join('');

  const depts = {};
  SAP_DATA.employees.forEach(e => { depts[e.dept] = (depts[e.dept] || 0) + 1; });
  const deptBars = Object.entries(depts).map(([dept, count]) => `
    <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
      <div style="width:80px; font-size:12px; color:var(--sapTextSecondary);">${dept}</div>
      <div style="flex:1; height:20px; background:var(--sapBorderLight); border-radius:4px; overflow:hidden;">
        <div style="width:${count / SAP_DATA.employees.length * 100}%; height:100%; background:var(--sapPrimary); border-radius:4px; display:flex; align-items:center; padding-left:8px; color:white; font-size:11px; font-weight:600;">${count}人</div>
      </div>
    </div>
  `).join('');

  return appShell('员工管理', 'hcm-employee', '&#128100;', 'tile-hcm', `
    <div class="kpi-grid">
      <div class="sap-kpi-card">
        <div class="kpi-label">员工总数</div>
        <div class="kpi-number">${SAP_DATA.employees.length}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">部门数</div>
        <div class="kpi-number">${Object.keys(depts).length}</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">在职率</div>
        <div class="kpi-number">100%</div>
      </div>
      <div class="sap-kpi-card">
        <div class="kpi-label">本月入职</div>
        <div class="kpi-number">0</div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">
      <div class="sap-object-page-section">
        <div class="sap-section-header">部门人员分布</div>
        <div class="sap-section-content">${deptBars}</div>
      </div>
      <div class="sap-object-page-section">
        <div class="sap-section-header">快捷操作</div>
        <div class="sap-section-content" style="display:flex; flex-direction:column; gap:8px;">
          <button class="sap-btn sap-btn-primary" onclick="showToast('新建员工入职流程已启动')">&#43; 员工入职</button>
          <button class="sap-btn">人事变动</button>
          <button class="sap-btn">薪酬调整</button>
          <button class="sap-btn">考勤报表</button>
          <button class="sap-btn">组织结构图</button>
        </div>
      </div>
    </div>

    <div class="sap-filter-bar">
      <div class="sap-form-item"><label>员工编号</label><input class="sap-input" placeholder="输入工号" /></div>
      <div class="sap-form-item"><label>姓名</label><input class="sap-input" placeholder="员工姓名" /></div>
      <div class="sap-form-item"><label>部门</label><select class="sap-select"><option>全部</option>${Object.keys(depts).map(d => `<option>${d}</option>`).join('')}</select></div>
      <div class="filter-actions">
        <button class="sap-btn sap-btn-primary">搜索</button>
        <button class="sap-btn">重置</button>
      </div>
    </div>

    <div class="sap-table-wrapper">
      <table class="sap-table">
        <thead><tr>
          <th>员工编号</th><th>姓名</th><th>部门</th><th>职位</th>
          <th>入职日期</th><th>工作城市</th><th>邮箱</th><th>状态</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `);
}

// ============================================================
// OPERATION MANUAL
// ============================================================
function renderManual() {
  return `
  ${shellBar()}
  <div class="sap-app-container">
    <div class="sap-app-header">
      <div class="sap-app-left">
        <button class="sap-app-back-btn" data-route="launchpad" title="返回主页">&#8592;</button>
        <span class="sap-app-title">&#128214; SAP S/4HANA 操作手册</span>
      </div>
      <div class="sap-app-header-right">
        <button class="sap-btn sap-btn-sm" onclick="window.print()">&#128424; 打印</button>
      </div>
    </div>
    <div class="sap-app-content" style="max-width:960px; margin:0 auto;">
      ${manualContent()}
    </div>
  </div>`;
}

function manualContent() {
  return `
  <div class="sap-message-strip sap-message-strip-info" style="margin-bottom:16px;">
    &#128214; 本手册涵盖 SAP S/4HANA Cloud 六大核心模块的操作流程。点击左侧目录快速跳转。
  </div>

  <div style="display:grid; grid-template-columns:220px 1fr; gap:16px;">
    <div style="position:sticky; top:60px; align-self:start;">
      <div class="sap-object-page-section" style="padding:12px;">
        <div style="font-size:13px; font-weight:600; margin-bottom:8px; padding-bottom:8px; border-bottom:1px solid var(--sapBorderLight);">&#128203; 目录</div>
        <div style="display:flex; flex-direction:column; gap:6px; font-size:13px;">
          <a href="#ch0" style="color:var(--sapPrimary);">0. 系统概述</a>
          <a href="#ch1" style="color:var(--sapPrimary);">1. 登录与导航</a>
          <a href="#ch2" style="color:var(--sapPrimary);">2. FI 财务会计</a>
          <a href="#ch3" style="color:var(--sapPrimary);">3. CO 管理会计</a>
          <a href="#ch4" style="color:var(--sapPrimary);">4. MM 物料管理</a>
          <a href="#ch5" style="color:var(--sapPrimary);">5. SD 销售与分销</a>
          <a href="#ch6" style="color:var(--sapPrimary);">6. PP 生产计划</a>
          <a href="#ch7" style="color:var(--sapPrimary);">7. HCM 人力资源</a>
          <a href="#ch8" style="color:var(--sapPrimary);">8. 常见问题</a>
          <a href="#ch9" style="color:var(--sapPrimary);">9. 快捷键速查</a>
        </div>
      </div>
    </div>

    <div>
      ${manualSection('ch0', '系统概述', `
        <p><strong>SAP S/4HANA Cloud</strong> 是 SAP 新一代智能 ERP 系统，基于 HANA 内存数据库，采用 Fiori 用户界面。</p>
        <p>本模拟系统包含以下核心模块：</p>
        <div class="sap-table-wrapper" style="margin:12px 0;">
          <table class="sap-table">
            <thead><tr><th>模块</th><th>缩写</th><th>核心功能</th><th>典型用户</th></tr></thead>
            <tbody>
              <tr><td>财务会计</td><td>FI</td><td>总账、应收应付、资产管理</td><td>财务人员</td></tr>
              <tr><td>管理会计</td><td>CO</td><td>成本中心、内部订单、利润分析</td><td>财务/管理层</td></tr>
              <tr><td>物料管理</td><td>MM</td><td>采购、库存、发票校验</td><td>采购/仓储</td></tr>
              <tr><td>销售与分销</td><td>SD</td><td>销售订单、交货、开票</td><td>销售/客服</td></tr>
              <tr><td>生产计划</td><td>PP</td><td>生产订单、BOM、工艺路线</td><td>生产计划员</td></tr>
              <tr><td>人力资源</td><td>HCM</td><td>人事主数据、考勤、薪酬</td><td>HR</td></tr>
            </tbody>
          </table>
        </div>
        <div class="sap-message-strip sap-message-strip-info">
          &#128161; <strong>系统信息</strong> &mdash; 客户端: 100 | 语言: ZH (中文) | 公司代码: 1000 (上海智造科技) / 2000 (苏州工厂)
        </div>
      `)}

      ${manualSection('ch1', '登录与导航', `
        <h4 style="margin:12px 0 8px;">1.1 登录系统</h4>
        <ol style="padding-left:20px; line-height:2;">
          <li>在浏览器中打开系统 URL</li>
          <li>输入用户名和密码</li>
          <li>点击「登录」按钮进入 Fiori Launchpad</li>
        </ol>

        <h4 style="margin:12px 0 8px;">1.2 Fiori Launchpad 主页</h4>
        <p>登录后进入主页，界面由以下部分组成：</p>
        <ul style="padding-left:20px; line-height:1.8;">
          <li><strong>顶部 Shell 栏</strong>：SAP Logo、搜索框、通知、帮助、用户菜单</li>
          <li><strong>业务概览区</strong>：KPI 动态磁贴，实时显示关键业务指标</li>
          <li><strong>应用磁贴区</strong>：按模块分组，点击磁贴进入对应应用</li>
          <li><strong>搜索功能</strong>：在 Shell 栏搜索框输入应用名称快速定位</li>
        </ul>

        <h4 style="margin:12px 0 8px;">1.3 应用内导航</h4>
        <ul style="padding-left:20px; line-height:1.8;">
          <li>点击左上角返回箭头回到主页</li>
          <li>使用筛选栏快速过滤数据</li>
          <li>点击表格行查看详细信息</li>
          <li>使用工具栏按钮执行创建、审批等操作</li>
        </ul>

        <div class="sap-message-strip sap-message-strip-warning">
          &#9888; <strong>注意</strong> &mdash; 15 分钟无操作将自动登出，请及时保存数据。
        </div>
      `)}

      ${manualSection('ch2', 'FI 财务会计', `
        <h4 style="margin:12px 0 8px;">2.1 通用日记账分录</h4>
        <p><strong>功能说明：</strong>创建、查看和管理总账凭证。</p>

        <h4 style="margin:8px 0;">操作步骤 - 创建凭证：</h4>
        <div class="sap-table-wrapper" style="margin:8px 0 12px;">
          <table class="sap-table">
            <thead><tr><th style="width:40px;">步</th><th>操作</th><th>说明</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>进入「通用日记账分录」应用</td><td>从 Launchpad 点击 FI 磁贴</td></tr>
              <tr><td>2</td><td>点击「+ 创建凭证」</td><td>打开新建凭证对话框</td></tr>
              <tr><td>3</td><td>填写凭证抬头</td><td>选择过账日期、凭证类型、公司代码</td></tr>
              <tr><td>4</td><td>录入行项目</td><td>填写总账科目、成本中心、借贷金额</td></tr>
              <tr><td>5</td><td>检查借贷平衡</td><td>系统自动计算余额，必须为 0</td></tr>
              <tr><td>6</td><td>点击「过账」</td><td>凭证保存并过账，系统生成凭证编号</td></tr>
            </tbody>
          </table>
        </div>

        <div class="sap-message-strip sap-message-strip-warning">
          &#9888; <strong>借贷平衡规则</strong> &mdash; 所有行项目的借方合计必须等于贷方合计，否则无法过账。
        </div>

        <h4 style="margin:16px 0 8px;">2.2 财务报表分析</h4>
        <p><strong>功能说明：</strong>查看利润表、资产负债表摘要，分析财务趋势。</p>
        <ul style="padding-left:20px; line-height:1.8;">
          <li>KPI 卡片展示营收、毛利、净利润、现金流等核心指标</li>
          <li>柱状图展示月度营收与支出对比</li>
          <li>利润表摘要展示本期与上期对比及同比变化</li>
          <li>点击「导出」可将报表导出为 Excel</li>
        </ul>

        <div class="sap-message-strip sap-message-strip-info">
          &#128161; <strong>凭证状态说明</strong>：草稿 = 未过账可编辑 | 已过账 = 不可修改，如需调整须做冲销凭证
        </div>
      `)}

      ${manualSection('ch3', 'CO 管理会计', `
        <h4 style="margin:12px 0 8px;">3.1 成本中心会计</h4>
        <p><strong>功能说明：</strong>管理成本中心预算，监控实际成本与计划预算的差异。</p>

        <h4 style="margin:8px 0;">操作步骤 - 查看预算执行：</h4>
        <div class="sap-table-wrapper" style="margin:8px 0 12px;">
          <table class="sap-table">
            <thead><tr><th style="width:40px;">步</th><th>操作</th><th>说明</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>进入「成本中心会计」应用</td><td>从 Launchpad 点击 CO 磁贴</td></tr>
              <tr><td>2</td><td>查看 KPI 概览</td><td>总预算、实际成本、执行率、超预算中心数</td></tr>
              <tr><td>3</td><td>使用筛选器过滤</td><td>按成本中心编号、负责人、状态筛选</td></tr>
              <tr><td>4</td><td>点击行查看明细</td><td>显示该成本中心的详细费用归集</td></tr>
              <tr><td>5</td><td>分析差异</td><td>差异为正表示超预算，需关注</td></tr>
            </tbody>
          </table>
        </div>

        <div class="sap-message-strip sap-message-strip-error">
          &#128308; <strong>超预算处理</strong> &mdash; 当成本中心差异率 > 0 时标记为红色。需要：1) 分析超支原因 2) 提交预算追加申请 或 3) 控制后续费用
        </div>
      `)}

      ${manualSection('ch4', 'MM 物料管理', `
        <h4 style="margin:12px 0 8px;">4.1 采购订单管理</h4>
        <p><strong>功能说明：</strong>管理采购订单全流程：创建 → 审批 → 收货 → 开票。</p>

        <h4 style="margin:8px 0;">采购流程：</h4>
        <div class="sap-table-wrapper" style="margin:8px 0 12px;">
          <table class="sap-table">
            <thead><tr><th style="width:40px;">步</th><th>操作</th><th>系统动作</th><th>状态变化</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>创建采购订单</td><td>选择供应商、物料、数量、单价</td><td>→ 已创建</td></tr>
              <tr><td>2</td><td>主管审批</td><td>审批通过后自动释放</td><td>→ 已批准</td></tr>
              <tr><td>3</td><td>仓库收货</td><td>录入实际收货数量，系统更新库存</td><td>→ 已收货</td></tr>
              <tr><td>4</td><td>发票校验</td><td>核对供应商发票，生成应付凭证</td><td>→ 已开票</td></tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:16px 0 8px;">4.2 库存概览</h4>
        <p><strong>功能说明：</strong>实时查看物料库存数量、价值及批次状态。</p>
        <ul style="padding-left:20px; line-height:1.8;">
          <li>KPI 卡片展示物料总数、库存总价值、可用物料数</li>
          <li>按工厂、库存地点、状态筛选物料</li>
          <li>物料状态：可用（正常出库）/ 质检中（暂不可用）/ 冻结（禁止移动）</li>
          <li>支持创建盘点单和库存转移</li>
        </ul>

        <div class="sap-message-strip sap-message-strip-info">
          &#128161; <strong>批次管理</strong> &mdash; 每批物料有独立批次号，便于追溯生产日期和质量控制。
        </div>
      `)}

      ${manualSection('ch5', 'SD 销售与分销', `
        <h4 style="margin:12px 0 8px;">5.1 销售订单管理</h4>
        <p><strong>功能说明：</strong>管理销售订单全流程：创建 → 确认 → 交付 → 开票。</p>

        <h4 style="margin:8px 0;">销售流程：</h4>
        <div class="sap-table-wrapper" style="margin:8px 0 12px;">
          <table class="sap-table">
            <thead><tr><th style="width:40px;">步</th><th>操作</th><th>系统动作</th><th>状态变化</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>创建销售订单</td><td>选择客户、物料、数量、定价</td><td>→ 处理中</td></tr>
              <tr><td>2</td><td>信用检查 & 确认</td><td>系统检查客户信用额度，确认库存</td><td>→ 已确认</td></tr>
              <tr><td>3</td><td>创建交货单</td><td>生成拣货任务，安排出库</td><td>→ 已交付</td></tr>
              <tr><td>4</td><td>开票</td><td>生成应收凭证，触发收款流程</td><td>→ 已开票</td></tr>
            </tbody>
          </table>
        </div>

        <div class="sap-message-strip sap-message-strip-warning">
          &#9888; <strong>信用控制</strong> &mdash; 系统自动检查客户信用额度，超额订单将被冻结，需财务释放。
        </div>
      `)}

      ${manualSection('ch6', 'PP 生产计划', `
        <h4 style="margin:12px 0 8px;">6.1 生产订单管理</h4>
        <p><strong>功能说明：</strong>管理生产订单生命周期：创建 → 下达 → 执行 → 完工。</p>

        <h4 style="margin:8px 0;">生产订单状态流转：</h4>
        <div style="background:#f5f5f5; padding:12px 16px; border-radius:4px; margin:8px 0; display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:13px;">
          <span class="sap-badge sap-badge-warning">已创建</span> →
          <span class="sap-badge sap-badge-info">已下达</span> →
          <span class="sap-badge sap-badge-info">进行中</span> →
          <span class="sap-badge sap-badge-success">已完工</span>
        </div>

        <div class="sap-table-wrapper" style="margin:12px 0;">
          <table class="sap-table">
            <thead><tr><th style="width:40px;">步</th><th>操作</th><th>说明</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>创建生产订单</td><td>可从计划订单转换或手动创建</td></tr>
              <tr><td>2</td><td>下达生产订单</td><td>释放给车间，允许领料和报工</td></tr>
              <tr><td>3</td><td>领料</td><td>从仓库领取原材料</td></tr>
              <tr><td>4</td><td>报工/完工确认</td><td>录入实际工时和产出数量</td></tr>
              <tr><td>5</td><td>技术性完成</td><td>关闭订单，结算差异到 CO</td></tr>
            </tbody>
          </table>
        </div>

        <div class="sap-message-strip sap-message-strip-info">
          &#128161; <strong>进度条说明</strong> &mdash; 绿色表示已完工 (100%)，蓝色表示进行中，灰色表示尚未开始。
        </div>
      `)}

      ${manualSection('ch7', 'HCM 人力资源', `
        <h4 style="margin:12px 0 8px;">7.1 员工管理</h4>
        <p><strong>功能说明：</strong>管理员工主数据、组织结构、人事变动。</p>

        <h4 style="margin:8px 0;">常用操作：</h4>
        <div class="sap-table-wrapper" style="margin:8px 0 12px;">
          <table class="sap-table">
            <thead><tr><th>操作</th><th>路径</th><th>说明</th></tr></thead>
            <tbody>
              <tr><td>员工入职</td><td>工具栏 → 员工入职</td><td>录入个人信息、分配组织单元和职位</td></tr>
              <tr><td>人事变动</td><td>工具栏 → 人事变动</td><td>调岗、晋升、部门转移</td></tr>
              <tr><td>薪酬调整</td><td>工具栏 → 薪酬调整</td><td>调薪申请与审批</td></tr>
              <tr><td>考勤报表</td><td>工具栏 → 考勤报表</td><td>查看月度考勤汇总</td></tr>
              <tr><td>组织结构图</td><td>工具栏 → 组织结构图</td><td>可视化查看组织层级</td></tr>
            </tbody>
          </table>
        </div>
      `)}

      ${manualSection('ch8', '常见问题 (FAQ)', `
        <div class="sap-object-page-section" style="margin-bottom:8px;">
          <div class="sap-section-header">Q1: 凭证过账后发现金额错误怎么办？</div>
          <div class="sap-section-content">
            已过账凭证不可直接修改。需要创建一张<strong>冲销凭证</strong>（引用原凭证号），系统自动生成反向分录。然后再创建正确的新凭证。
          </div>
        </div>

        <div class="sap-object-page-section" style="margin-bottom:8px;">
          <div class="sap-section-header">Q2: 采购订单无法审批是什么原因？</div>
          <div class="sap-section-content">
            常见原因：(1) 供应商主数据不完整 (2) 物料未维护 (3) 采购金额超出审批权限。请检查供应商和物料主数据，或联系上级审批。
          </div>
        </div>

        <div class="sap-object-page-section" style="margin-bottom:8px;">
          <div class="sap-section-header">Q3: 库存显示"冻结"状态如何处理？</div>
          <div class="sap-section-content">
            冻结状态通常由质检部门设置。需联系质检部门完成检验，检验通过后在系统中将状态改为"可用"。如需强制解冻，需仓库主管审批。
          </div>
        </div>

        <div class="sap-object-page-section" style="margin-bottom:8px;">
          <div class="sap-section-header">Q4: 销售订单被"信用冻结"如何释放？</div>
          <div class="sap-section-content">
            客户应收账款超过信用额度时系统自动冻结新订单。处理方式：(1) 客户付款降低应收 (2) 财务临时调增信用额度 (3) 特殊审批释放。
          </div>
        </div>

        <div class="sap-object-page-section" style="margin-bottom:8px;">
          <div class="sap-section-header">Q5: 生产订单进度如何更新？</div>
          <div class="sap-section-content">
            车间操作员通过「完工确认」功能录入实际产出数量和工时，系统自动更新进度百分比。100% 时状态变为"已完工"。
          </div>
        </div>

        <div class="sap-object-page-section">
          <div class="sap-section-header">Q6: 系统超时自动登出，数据会丢失吗？</div>
          <div class="sap-section-content">
            已过账/已保存的数据不会丢失。但如果正在编辑未保存的凭证，数据会丢失。建议每 10 分钟保存一次草稿。15 分钟无操作系统自动登出。
          </div>
        </div>
      `)}

      ${manualSection('ch9', '快捷键速查表', `
        <div class="sap-table-wrapper">
          <table class="sap-table">
            <thead><tr><th>快捷键</th><th>功能</th><th>适用场景</th></tr></thead>
            <tbody>
              <tr><td>Alt + S</td><td>搜索</td><td>聚焦到搜索框</td></tr>
              <tr><td>Alt + N</td><td>新建</td><td>当前应用创建新记录</td></tr>
              <tr><td>Alt + S (在表格中)</td><td>排序</td><td>点击列头排序</td></tr>
              <tr><td>Ctrl + Enter</td><td>保存/过账</td><td>表单页面保存数据</td></tr>
              <tr><td>Esc</td><td>关闭对话框</td><td>关闭弹窗</td></tr>
              <tr><td>Alt + Back</td><td>返回主页</td><td>从应用返回 Launchpad</td></tr>
              <tr><td>Tab</td><td>下一字段</td><td>表单中切换输入框</td></tr>
              <tr><td>Shift + Tab</td><td>上一字段</td><td>表单中反向切换</td></tr>
            </tbody>
          </table>
        </div>

        <div style="margin-top:24px; padding:16px; background:var(--sapGroupTitleBackground); border-radius:4px; text-align:center; font-size:12px; color:var(--sapTextSecondary);">
          &copy; 2026 上海智造科技有限公司 | SAP S/4HANA Cloud 操作手册 v1.0<br/>
          本文档为模拟系统配套手册，仅供培训和学习使用。
        </div>
      `)}
    </div>
  </div>`;
}

function manualSection(id, title, content) {
  return `
  <div class="sap-object-page-section" id="${id}" style="scroll-margin-top:60px;">
    <div class="sap-section-header">${title}</div>
    <div class="sap-section-content" style="line-height:1.8;">
      ${content}
    </div>
  </div>`;
}

function closeDialog(id) {
  document.getElementById(id).classList.remove('active');
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  navigate('login');
});
