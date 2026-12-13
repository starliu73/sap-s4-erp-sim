/* ============================================================
   SAP S/4HANA 模拟数据
   ============================================================ */

const SAP_DATA = {

  // ---- 财务会计 (FI) ----
  journalEntries: [
    { id: "1000000231", date: "2026-07-28", company: "1000 - 上海智造科技", docType: "SA - 总账凭证", period: "2026/07", status: "已过账", postings: [
      { account: "0040000000", desc: "银行存款-工商银行", costCenter: "-", debit: 58000.00, credit: 0 },
      { account: "0060000000", desc: "应收账款-国内", costCenter: "-", debit: 0, credit: 58000.00 }
    ], totalDebit: 58000.00, totalCredit: 58000.00 },
    { id: "1000000232", date: "2026-07-28", company: "1000 - 上海智造科技", docType: "SA - 总账凭证", period: "2026/07", status: "已过账", postings: [
      { account: "0050000000", desc: "应付账款-供应商", costCenter: "-", debit: 32600.00, credit: 0 },
      { account: "0040000000", desc: "银行存款-工商银行", costCenter: "-", debit: 0, credit: 32600.00 }
    ], totalDebit: 32600.00, totalCredit: 32600.00 },
    { id: "1000000233", date: "2026-07-27", company: "1000 - 上海智造科技", docType: "SA - 总账凭证", period: "2026/07", status: "已过账", postings: [
      { account: "0040100000", desc: "原材料", costCenter: "-", debit: 156000.00, credit: 0 },
      { account: "0022000000", desc: "进项税额", costCenter: "-", debit: 20280.00, credit: 0 },
      { account: "0050000000", desc: "应付账款-供应商", costCenter: "-", debit: 0, credit: 176280.00 }
    ], totalDebit: 176280.00, totalCredit: 176280.00 },
    { id: "1000000234", date: "2026-07-27", company: "1000 - 上海智造科技", docType: "SA - 总账凭证", period: "2026/07", status: "草稿", postings: [
      { account: "0071000000", desc: "工资费用", costCenter: "CC1000", debit: 245000.00, credit: 0 },
      { account: "0040000000", desc: "银行存款-工商银行", costCenter: "-", debit: 0, credit: 245000.00 }
    ], totalDebit: 245000.00, totalCredit: 245000.00 },
    { id: "1000000235", date: "2026-07-26", company: "1000 - 上海智造科技", docType: "SA - 总账凭证", period: "2026/07", status: "已过账", postings: [
      { account: "0040000000", desc: "银行存款-工商银行", costCenter: "-", debit: 89000.00, credit: 0 },
      { account: "0030000000", desc: "主营业务收入", costCenter: "-", debit: 0, credit: 78761.06 },
      { account: "0022000000", desc: "销项税额", costCenter: "-", debit: 0, credit: 10238.94 }
    ], totalDebit: 89000.00, totalCredit: 89000.00 },
  ],

  // ---- 成本中心会计 (CO) ----
  costCenters: [
    { id: "CC1000", name: "管理费用中心", hierarchy: "上海总部 > 管理层", responsible: "张明", currency: "CNY", planBudget: 500000, actualCost: 342000, variance: -158000, variancePct: -31.6, status: "活跃" },
    { id: "CC2000", name: "研发中心", hierarchy: "上海总部 > 研发部", responsible: "李华", currency: "CNY", planBudget: 1200000, actualCost: 876000, variance: -324000, variancePct: -27.0, status: "活跃" },
    { id: "CC3000", name: "生产车间-A线", hierarchy: "苏州工厂 > 生产部", responsible: "王强", currency: "CNY", planBudget: 800000, actualCost: 685000, variance: -115000, variancePct: -14.4, status: "活跃" },
    { id: "CC4000", name: "销售华北区", hierarchy: "销售部 > 华北区", responsible: "赵琳", currency: "CNY", planBudget: 350000, actualCost: 298000, variance: -52000, variancePct: -14.9, status: "活跃" },
    { id: "CC5000", name: "物流仓储", hierarchy: "苏州工厂 > 物流部", responsible: "陈伟", currency: "CNY", planBudget: 280000, actualCost: 312000, variance: 32000, variancePct: 11.4, status: "超预算" },
    { id: "CC6000", name: "IT运维中心", hierarchy: "上海总部 > IT部", responsible: "刘洋", currency: "CNY", planBudget: 200000, actualCost: 156000, variance: -44000, variancePct: -22.0, status: "活跃" },
  ],

  // ---- 采购订单 (MM) ----
  purchaseOrders: [
    { po: "4500000231", vendor: "V100023 - 华东电子元件", date: "2026-07-28", material: "M-A1001 PCB主板", qty: 500, unit: "PC", price: 85.00, total: 42500.00, currency: "CNY", status: "已创建", deliveryDate: "2026-08-05" },
    { po: "4500000232", vendor: "V100045 - 苏州精密机械", date: "2026-07-27", material: "M-B2002 铝合金外壳", qty: 1000, unit: "PC", price: 32.00, total: 32000.00, currency: "CNY", status: "已批准", deliveryDate: "2026-08-10" },
    { po: "4500000233", vendor: "V100078 - 深圳半导体", date: "2026-07-26", material: "M-C3003 芯片组X1", qty: 200, unit: "SET", price: 280.00, total: 56000.00, currency: "CNY", status: "已收货", deliveryDate: "2026-07-30" },
    { po: "4500000234", vendor: "V100012 - 上海线缆", date: "2026-07-25", material: "M-D4004 USB-C线缆", qty: 3000, unit: "PC", price: 5.50, total: 16500.00, currency: "CNY", status: "已开票", deliveryDate: "2026-07-28" },
    { po: "4500000235", vendor: "V100056 - 北京包装材料", date: "2026-07-24", material: "M-E5005 包装盒", qty: 5000, unit: "PC", price: 8.00, total: 40000.00, currency: "CNY", status: "已创建", deliveryDate: "2026-08-08" },
    { po: "4500000236", vendor: "V100045 - 苏州精密机械", date: "2026-07-23", material: "M-F6006 散热模组", qty: 800, unit: "PC", price: 45.00, total: 36000.00, currency: "CNY", status: "已批准", deliveryDate: "2026-08-12" },
  ],

  // ---- 库存概览 (MM) ----
  inventory: [
    { material: "M-A1001", desc: "PCB主板", plant: "1000 上海", storage: "SL01 原料仓A", batch: "B20260701", qty: 3200, unit: "PC", value: 272000.00, status: "可用" },
    { material: "M-A1002", desc: "PCB主板(高配)", plant: "1000 上海", storage: "SL01 原料仓A", batch: "B20260715", qty: 800, unit: "PC", value: 96000.00, status: "可用" },
    { material: "M-B2002", desc: "铝合金外壳", plant: "1000 上海", storage: "SL02 原料仓B", batch: "B20260710", qty: 4500, unit: "PC", value: 144000.00, status: "可用" },
    { material: "M-C3003", desc: "芯片组X1", plant: "1000 上海", storage: "SL03 电子元件仓", batch: "B20260720", qty: 350, unit: "SET", value: 98000.00, status: "质检中" },
    { material: "M-D4004", desc: "USB-C线缆", plant: "1000 上海", storage: "SL02 原料仓B", batch: "B20260705", qty: 12000, unit: "PC", value: 66000.00, status: "可用" },
    { material: "M-F6006", desc: "散热模组", plant: "1000 上海", storage: "SL01 原料仓A", batch: "B20260712", qty: 1200, unit: "PC", value: 54000.00, status: "可用" },
    { material: "M-G7007", desc: "成品-智能终端V2", plant: "2000 苏州", storage: "FG01 成品仓", batch: "B20260725", qty: 680, unit: "PC", value: 544000.00, status: "可用" },
    { material: "M-G7008", desc: "成品-智能终端Pro", plant: "2000 苏州", storage: "FG01 成品仓", batch: "B20260728", qty: 320, unit: "PC", value: 416000.00, status: "冻结" },
  ],

  // ---- 销售订单 (SD) ----
  salesOrders: [
    { so: "0010000231", customer: "C200001 - 北京智联科技", date: "2026-07-28", material: "M-G7007 成品-智能终端V2", qty: 200, unit: "PC", price: 1200.00, total: 240000.00, currency: "CNY", status: "处理中", deliveryDate: "2026-08-15" },
    { so: "0010000232", customer: "C200045 - 深圳创新电子", date: "2026-07-27", material: "M-G7008 成品-智能终端Pro", qty: 150, unit: "PC", price: 1800.00, total: 270000.00, currency: "CNY", status: "已确认", deliveryDate: "2026-08-20" },
    { so: "0010000233", customer: "C200078 - 杭州数据科技", date: "2026-07-26", material: "M-G7007 成品-智能终端V2", qty: 500, unit: "PC", price: 1150.00, total: 575000.00, currency: "CNY", status: "已交付", deliveryDate: "2026-07-30" },
    { so: "0010000234", customer: "C200012 - 广州智能装备", date: "2026-07-25", material: "M-G7008 成品-智能终端Pro", qty: 80, unit: "PC", price: 1800.00, total: 144000.00, currency: "CNY", status: "处理中", deliveryDate: "2026-08-18" },
    { so: "0010000235", customer: "C200056 - 成都物联网", date: "2026-07-24", material: "M-G7007 成品-智能终端V2", qty: 300, unit: "PC", price: 1200.00, total: 360000.00, currency: "CNY", status: "已开票", deliveryDate: "2026-07-28" },
    { so: "0010000236", customer: "C200089 - 南京软件园", date: "2026-07-23", material: "M-G7007 成品-智能终端V2", qty: 120, unit: "PC", price: 1180.00, total: 141600.00, currency: "CNY", status: "已拒绝", deliveryDate: "2026-08-10" },
  ],

  // ---- 生产订单 (PP) ----
  productionOrders: [
    { order: "10000231", product: "M-G7007 成品-智能终端V2", plant: "2000 苏州", qty: 500, unit: "PC", startDate: "2026-07-26", endDate: "2026-08-05", status: "已下达", progress: 35, costCenter: "CC3000" },
    { order: "10000232", product: "M-G7008 成品-智能终端Pro", plant: "2000 苏州", qty: 200, unit: "PC", startDate: "2026-07-25", endDate: "2026-08-08", status: "进行中", progress: 60, costCenter: "CC3000" },
    { order: "10000233", product: "M-G7007 成品-智能终端V2", plant: "2000 苏州", qty: 800, unit: "PC", startDate: "2026-07-20", endDate: "2026-07-30", status: "已完工", progress: 100, costCenter: "CC3000" },
    { order: "10000234", product: "M-G7008 成品-智能终端Pro", plant: "2000 苏州", qty: 150, unit: "PC", startDate: "2026-07-28", endDate: "2026-08-12", status: "已创建", progress: 0, costCenter: "CC3000" },
    { order: "10000235", product: "M-G7007 成品-智能终端V2", plant: "2000 苏州", qty: 300, unit: "PC", startDate: "2026-07-15", endDate: "2026-07-25", status: "已完工", progress: 100, costCenter: "CC3000" },
  ],

  // ---- 员工管理 (HCM) ----
  employees: [
    { pernr: "00001001", name: "张明", dept: "管理层", position: "总经理", entryDate: "2018-03-15", city: "上海", status: "在职", email: "zhang.ming@zhizao.com" },
    { pernr: "00001002", name: "李华", dept: "研发部", position: "研发总监", entryDate: "2019-06-20", city: "上海", status: "在职", email: "li.hua@zhizao.com" },
    { pernr: "00001003", name: "王强", dept: "生产部", position: "生产经理", entryDate: "2019-09-01", city: "苏州", status: "在职", email: "wang.qiang@zhizao.com" },
    { pernr: "00001004", name: "赵琳", dept: "销售部", position: "销售经理-华北区", entryDate: "2020-02-10", city: "北京", status: "在职", email: "zhao.lin@zhizao.com" },
    { pernr: "00001005", name: "陈伟", dept: "物流部", position: "仓储主管", entryDate: "2020-07-15", city: "苏州", status: "在职", email: "chen.wei@zhizao.com" },
    { pernr: "00001006", name: "刘洋", dept: "IT部", position: "IT运维工程师", entryDate: "2021-01-10", city: "上海", status: "在职", email: "liu.yang@zhizao.com" },
    { pernr: "00001007", name: "孙芳", dept: "财务部", position: "财务经理", entryDate: "2019-04-20", city: "上海", status: "在职", email: "sun.fang@zhizao.com" },
    { pernr: "00001008", name: "周磊", dept: "研发部", position: "高级硬件工程师", entryDate: "2021-08-01", city: "上海", status: "在职", email: "zhou.lei@zhizao.com" },
    { pernr: "00001009", name: "吴静", dept: "人事部", position: "HR专员", entryDate: "2022-03-15", city: "上海", status: "在职", email: "wu.jing@zhizao.com" },
    { pernr: "00001010", name: "郑昊", dept: "销售部", position: "销售代表-华东区", entryDate: "2022-06-01", city: "上海", status: "在职", email: "zheng.hao@zhizao.com" },
  ],

  // ---- 财务报表数据 ----
  financialSummary: {
    revenue: { current: 8650000, previous: 7820000, change: 10.6 },
    costOfSales: { current: 5200000, previous: 4950000, change: 5.1 },
    grossProfit: { current: 3450000, previous: 2870000, change: 20.2 },
    operatingExpense: { current: 1850000, previous: 1720000, change: 7.6 },
    netProfit: { current: 1280000, previous: 950000, change: 34.7 },
    cashFlow: { current: 980000, previous: 720000, change: 36.1 },
    monthlyRevenue: [
      { month: "1月", value: 620 }, { month: "2月", value: 580 }, { month: "3月", value: 720 },
      { month: "4月", value: 680 }, { month: "5月", value: 750 }, { month: "6月", value: 820 },
      { month: "7月", value: 865 }
    ],
    monthlyExpense: [
      { month: "1月", value: 480 }, { month: "2月", value: 450 }, { month: "3月", value: 560 },
      { month: "4月", value: 520 }, { month: "5月", value: 580 }, { month: "6月", value: 640 },
      { month: "7月", value: 705 }
    ]
  },

  // ---- KPI 概览 ----
  kpiData: {
    pendingJournalEntries: 1,
    pendingPurchaseOrders: 2,
    openSalesOrders: 3,
    activeProductionOrders: 2,
    budgetUtilization: 68.5,
    monthlyRevenue: 865,
    inventoryValue: 1626000,
    employeeCount: 10
  }
};
