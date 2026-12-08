/* V5 经营贯通：客户 / 合同作业 / 营收派生 / 开票收款 / 超期
 * 口径：营收 = 作业量 × 合同计费；作业必须挂合同；改计费后重算。
 */
(function (global) {
  const KEYS = {
    customers: "bms_v5_customers_v3",
    talks: "bms_v5_crm_talks_v2",
    workload: "bms_v5_workload_v1",
    revenue: "bms_v5_revenue_facts_v1",
    invoices: "bms_v5_invoices_v1",
    receipts: "bms_v5_receipts_v1",
    contracts: "bms_v5_contracts",
    billing: "bms_v5_contract_billing_v9",
  };

  const DEFAULT_CUSTOMERS = [
    { id: "C01", name: "宝钢股份有限公司", shortName: "宝钢", group: "战略钢厂", type: "钢厂", status: "合作中", level: "战略", volumeEst: 280, owner: "张明", address: "上海市宝山区", cargos: ["铁矿", "钢材"], contactName: "陈经理", phone: "13800008821", taxNo: "91310000MA1XXXXX1X", contacts: [{ name: "陈经理", phone: "13800008821", title: "采购经理", note: "主对接人" }], invoice: { title: "宝钢股份有限公司", taxNo: "91310000MA1XXXXX1X", phone: "021-26640000", bank: "中国工商银行上海分行", account: "100128821", address: "上海市宝山区富锦路885号" }, lastTalk: "2026-08-27" },
    { id: "C02", name: "首钢集团有限公司", shortName: "首钢", group: "战略钢厂", type: "钢厂", status: "合作中", level: "重点", volumeEst: 150, owner: "李华", address: "北京市石景山区", cargos: ["铁矿", "煤炭"], contactName: "刘主管", phone: "13900006630", taxNo: "91110000MA1YYYYY2Y", contacts: [{ name: "刘主管", phone: "13900006630", title: "物流协调", note: "" }], invoice: { title: "首钢集团有限公司", taxNo: "91110000MA1YYYYY2Y", phone: "", bank: "", account: "", address: "" }, lastTalk: "2026-08-26" },
    { id: "C03", name: "中远海运散货运输有限公司", shortName: "中远海散", group: "船东重点", type: "船公司", status: "潜在", level: "重点", volumeEst: 0, owner: "王芳", address: "", cargos: ["铁矿", "其他散货"], contactName: "赵经理", phone: "13700005521", taxNo: "", contacts: [{ name: "赵经理", phone: "13700005521", title: "商务", note: "" }], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "2026-08-25" },
    { id: "C04", name: "中粮储运", shortName: "中粮", group: "散货潜力", type: "货主", status: "合作中", level: "普通", volumeEst: 80, owner: "张明", address: "", cargos: ["粮食"], contactName: "周工", phone: "13600004411", taxNo: "91320000MA1ZZZZZ3Z", contacts: [{ name: "周工", phone: "13600004411", title: "调度", note: "" }], invoice: { title: "中粮储运", taxNo: "91320000MA1ZZZZZ3Z", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C05", name: "中谷物流", shortName: "中谷", group: "散货潜力", type: "物流商", status: "合作中", level: "普通", volumeEst: 60, owner: "李华", address: "", cargos: ["粮食"], contactName: "孙经理", phone: "13500003322", taxNo: "", contacts: [{ name: "孙经理", phone: "13500003322", title: "商务", note: "" }], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C06", name: "远洋航运有限公司", shortName: "远洋航运", group: "船东重点", type: "船公司", status: "合作中", level: "重点", volumeEst: 120, owner: "王芳", address: "", cargos: ["集装箱"], contactName: "钱总", phone: "13400002211", taxNo: "91310000MA1AAAAA4A", contacts: [{ name: "钱总", phone: "13400002211", title: "总经理助理", note: "" }], invoice: { title: "远洋航运有限公司", taxNo: "91310000MA1AAAAA4A", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C07", name: "中远散运", shortName: "中远散运", group: "船东重点", type: "船公司", status: "合作中", level: "普通", volumeEst: 50, owner: "王芳", address: "", cargos: ["煤炭"], contactName: "吴经理", phone: "13300001100", taxNo: "", contacts: [{ name: "吴经理", phone: "13300001100", title: "商务", note: "" }], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C08", name: "港联物流集团", shortName: "港联", group: "战略钢厂", type: "物流商", status: "合作中", level: "重点", volumeEst: 90, owner: "刘强", address: "", cargos: ["钢材", "铁矿"], contactName: "郑主管", phone: "13200009988", taxNo: "91440000MA1BBBBB5B", contacts: [{ name: "郑主管", phone: "13200009988", title: "运营", note: "" }], invoice: { title: "港联物流集团", taxNo: "91440000MA1BBBBB5B", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C09", name: "港机装备股份", shortName: "港机", group: "未分组", type: "货主", status: "合作中", level: "普通", volumeEst: 20, owner: "周杰", address: "", cargos: ["钢材"], contactName: "冯工", phone: "13100008877", taxNo: "", contacts: [{ name: "冯工", phone: "13100008877", title: "设备", note: "" }], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C10", name: "粮港代理", shortName: "粮港", group: "未分组", type: "物流商", status: "休眠", enabled: "停用", level: "普通", volumeEst: 0, owner: "张明", address: "", cargos: ["粮食"], contactName: "", phone: "", taxNo: "", contacts: [], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C11", name: "海河储运", shortName: "海河", group: "未分组", type: "物流商", status: "合作中", level: "普通", volumeEst: 30, owner: "李华", address: "", cargos: ["集装箱"], contactName: "陈小姐", phone: "13000007766", taxNo: "", contacts: [{ name: "陈小姐", phone: "13000007766", title: "客服", note: "" }], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C12", name: "东海集装箱代理", shortName: "东海集代", group: "未分组", type: "物流商", status: "潜在", enabled: "停用", level: "普通", volumeEst: 0, owner: "王芳", address: "", cargos: ["集装箱"], contactName: "", phone: "", taxNo: "", contacts: [], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C13", name: "祥云新材料", shortName: "祥云", group: "散货潜力", type: "货主", status: "合作中", level: "重点", volumeEst: 200, owner: "陈敏", address: "", cargos: ["磷矿石", "硫磺"], contactName: "马经理", phone: "15800006655", taxNo: "91530000MA1CCCCC6C", contacts: [{ name: "马经理", phone: "15800006655", title: "采购", note: "" }], invoice: { title: "祥云新材料", taxNo: "91530000MA1CCCCC6C", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C14", name: "湖北拓海物流", shortName: "拓海", group: "散货潜力", type: "物流商", status: "合作中", level: "普通", volumeEst: 10, owner: "陈敏", address: "", cargos: ["石油焦"], contactName: "何总", phone: "15700005544", taxNo: "", contacts: [{ name: "何总", phone: "15700005544", title: "老板", note: "预付款客户" }], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
    { id: "C15", name: "民本钙业", shortName: "民本", group: "散货潜力", type: "货主", status: "合作中", level: "普通", volumeEst: 8, owner: "刘强", address: "", cargos: ["氧化钙"], contactName: "徐工", phone: "15600004433", taxNo: "", contacts: [{ name: "徐工", phone: "15600004433", title: "仓管", note: "" }], invoice: { title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, lastTalk: "" },
  ];

  const DEFAULT_TALKS = [
    { id: "T1", customer: "宝钢股份有限公司", method: "拜访", time: "2026-08-27T14:30", content: "讨论 Q4 铁矿卸船量及铁水联运比例调整，客户希望堆存免费天数延长至 7 天。", nextPlan: "2026-09-03", owner: "张明", images: [], files: [] },
    { id: "T2", customer: "首钢集团有限公司", method: "电话", time: "2026-08-26T10:15", content: "确认合同续签中堆存费计费标准。", nextPlan: "", owner: "李华", images: [], files: [] },
    { id: "T3", customer: "中远海运散货运输有限公司", method: "会议", time: "2026-08-25T16:00", content: "介绍港口装卸能力与船期匹配方案。", nextPlan: "2026-09-10", owner: "王芳", images: [], files: [] },
    { id: "T4", customer: "宝钢股份有限公司", method: "电话", time: "2026-08-15T09:20", content: "报价方案已发送，等待内部评审。", nextPlan: "", owner: "张明", images: [], files: [] },
  ];

  function normalizeTalk(t) {
    if (!t) return t;
    return {
      id: t.id || uid("T"),
      customer: t.customer || "",
      method: t.method || "拜访",
      time: t.time || "",
      content: t.content || "",
      nextPlan: t.nextPlan || "",
      owner: t.owner || "",
      images: Array.isArray(t.images) ? t.images : [],
      files: Array.isArray(t.files) ? t.files : [],
    };
  }

  function normalizeCustomer(c) {
    if (!c) return c;
    const contacts = Array.isArray(c.contacts) ? c.contacts : [];
    const primary = contacts[0] || {};
    let enabled = c.enabled;
    if (enabled === true || enabled === 1 || enabled === "1") enabled = "启用";
    if (enabled === false || enabled === 0 || enabled === "0") enabled = "停用";
    if (enabled !== "启用" && enabled !== "停用") enabled = "启用";
    return {
      id: c.id || uid("C"),
      name: c.name || "",
      shortName: (c.shortName || "").trim(),
      group: c.group || "未分组",
      type: c.type || "货主",
      status: c.status || "潜在",
      enabled: enabled,
      level: c.level || "普通",
      volumeEst: Number(c.volumeEst) || 0,
      owner: c.owner || "",
      address: c.address || "",
      cargos: Array.isArray(c.cargos) ? c.cargos : [],
      contactName: c.contactName || primary.name || "",
      phone: c.phone || primary.phone || "",
      taxNo: c.taxNo || (c.invoice && c.invoice.taxNo) || "",
      contacts: contacts,
      invoice: Object.assign({ title: "", taxNo: "", phone: "", bank: "", account: "", address: "" }, c.invoice || {}),
      lastTalk: c.lastTalk || "",
    };
  }

  /** 货类 → 合同计费货种 */
  const CARGO_TO_BILL = { 散货: "散货", 件杂货: "件杂货", 集装箱: "集装箱" };

  /** 作业默认计入的费种（装卸为主；有堆存规则时按量另计可扩展） */
  const DEFAULT_FEE_FOR_VOLUME = "装卸费";

  const DEFAULT_WORKLOAD = [
    { id: "W1", date: "2026-08-05", cargo: "散货", kind: "粮食", customer: "中粮储运", contractCode: "HT-2026-0076", impTon: 18, expTon: 8, impTeu: 0, expTeu: 0, impConv: 0, expConv: 0 },
    { id: "W2", date: "2026-08-12", cargo: "散货", kind: "粮食", customer: "中谷物流", contractCode: "HT-2026-0076", impTon: 14, expTon: 6, impTeu: 0, expTeu: 0, impConv: 0, expConv: 0 },
    { id: "W3", date: "2026-08-12", cargo: "散货", kind: "粮食", customer: "中粮储运", contractCode: "HT-2026-0076", impTon: 12, expTon: 5, impTeu: 0, expTeu: 0, impConv: 0, expConv: 0 },
    { id: "W4", date: "2026-08-15", cargo: "件杂货", kind: "钢材", customer: "港联物流集团", contractCode: "HT-2026-0008", impTon: 4, expTon: 3, impTeu: 0, expTeu: 0, impConv: 0, expConv: 0 },
    { id: "W5", date: "2026-08-18", cargo: "集装箱", kind: "重箱", customer: "远洋航运有限公司", contractCode: "HT-2026-0012", impTon: 0, expTon: 0, impTeu: 800, expTeu: 500, impConv: 0.8, expConv: 0.5 },
    { id: "W6", date: "2026-08-20", cargo: "散货", kind: "煤炭", customer: "中远散运", contractCode: "HT-2026-0076", impTon: 10, expTon: 4, impTeu: 0, expTeu: 0, impConv: 0, expConv: 0 },
    { id: "W7", date: "2026-07-22", cargo: "散货", kind: "粮食", customer: "中谷物流", contractCode: "HT-2026-0076", impTon: 20, expTon: 9, impTeu: 0, expTeu: 0, impConv: 0, expConv: 0 },
    { id: "W8", date: "2026-09-03", cargo: "集装箱", kind: "重箱", customer: "海河储运", contractCode: "HT-2026-0012", impTon: 0, expTon: 0, impTeu: 400, expTeu: 200, impConv: 0.4, expConv: 0.2 },
    { id: "W9", date: "2026-08-08", cargo: "散货", kind: "粮食", customer: "港联物流集团", contractCode: "HT-2026-0008", impTon: 8, expTon: 2, impTeu: 0, expTeu: 0, impConv: 0, expConv: 0 },
  ];

  const DEFAULT_INVOICES = [
    { id: "1", date: "2026-08-01", no: "FP-2026-0088", contract: "HT-2026-0012", customer: "远洋航运有限公司", amount: 120, type: "增值税专用发票", status: "active" },
    { id: "2", date: "2026-07-18", no: "FP-2026-0075", contract: "HT-2026-0015", customer: "港机装备股份", amount: 100, type: "增值税专用发票", status: "active" },
    { id: "3", date: "2026-06-15", no: "FP-2026-0071", contract: "HT-2026-0012", customer: "远洋航运有限公司", amount: 300, type: "增值税专用发票", status: "active" },
    { id: "4", date: "2026-05-20", no: "FP-2026-0058", contract: "HT-2026-0008", customer: "港联物流集团", amount: 860, type: "增值税普通发票", status: "active" },
    { id: "5", date: "2026-04-10", no: "FP-2026-0042", contract: "HT-2026-0015", customer: "港机装备股份", amount: 50, type: "增值税专用发票", status: "void" },
    { id: "6", date: "2026-03-01", no: "FP-2026-0031", contract: "HT-2026-0076", customer: "宝钢股份有限公司", amount: 200, type: "增值税专用发票", status: "active" },
    { id: "7", date: "2026-02-12", no: "FP-2026-0020", contract: "HT-2026-0076", customer: "宝钢股份有限公司", amount: 120, type: "增值税专用发票", status: "active" },
  ];

  const DEFAULT_RECEIPTS = [
    { id: "R1", date: "2026-08-10", contract: "HT-2026-0012", invoiceNo: "FP-2026-0088", customer: "远洋航运有限公司", amount: 120, method: "银行转账", remark: "Q3 首期" },
    { id: "R2", date: "2026-07-05", contract: "HT-2026-0015", invoiceNo: "FP-2026-0062", customer: "港机装备股份", amount: 80, method: "银行转账", remark: "半年节点" },
    { id: "R3", date: "2026-06-20", contract: "HT-2026-0012", invoiceNo: "", customer: "远洋航运有限公司", amount: 200, method: "银行转账", remark: "预收款（未开票）" },
    { id: "R4", date: "2026-05-22", contract: "HT-2026-0008", invoiceNo: "FP-2026-0058", customer: "港联物流集团", amount: 860, method: "银行转账", remark: "全款结清" },
    { id: "R5", date: "2026-03-15", contract: "HT-2026-0076", invoiceNo: "FP-2026-0031", customer: "宝钢股份有限公司", amount: 150, method: "银行转账", remark: "一季度" },
    { id: "R6", date: "2026-02-20", contract: "HT-2026-0076", invoiceNo: "FP-2026-0020", customer: "宝钢股份有限公司", amount: 90, method: "银行转账", remark: "预收款" },
    { id: "R7", date: "2026-04-18", contract: "HT-2026-0015", invoiceNo: "FP-2026-0075", customer: "港机装备股份", amount: 70, method: "银行转账", remark: "节点回款" },
  ];

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }
  function write(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }
  function uid(prefix) {
    return (prefix || "ID") + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function parseYMD(s) {
    if (!s) return null;
    const p = String(s).split("-").map(Number);
    if (p.length < 3) return null;
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function fmtYMD(d) {
    if (!d || isNaN(d.getTime())) return "";
    const m = d.getMonth() + 1;
    const day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }
  function addDays(d, n) {
    const x = new Date(d.getTime());
    x.setDate(x.getDate() + n);
    return x;
  }
  function endOfMonth(d) {
    return new Date(d.getFullYear(), d.getMonth() + 1, 0);
  }
  function endOfQuarter(d) {
    const q = Math.floor(d.getMonth() / 3);
    return new Date(d.getFullYear(), q * 3 + 3, 0);
  }

  /** 从付款条件抽出 N 天 */
  function daysFromTerms(terms) {
    const m = String(terms || "").match(/(\d+)\s*天/);
    return m ? Number(m[1]) : null;
  }

  /**
   * 应付日：按合同起算规则 + 锚点日（开票日优先，否则作业完成日）
   * 未约定 → null（不进超期）
   */
  function calcDueDate(contract, anchorDate) {
    const terms = contract.terms || "";
    if (terms === "未约定" || !terms) return null;
    const dueFrom = contract.dueFrom || "";
    const anchor = parseYMD(anchorDate) || parseYMD(contract.sign) || new Date();
    const n = daysFromTerms(terms);

    if (dueFrom.indexOf("自然月结") >= 0) {
      return fmtYMD(addDays(endOfMonth(anchor), n != null ? n : 0));
    }
    if (dueFrom.indexOf("季度") >= 0 || terms.indexOf("季度") >= 0) {
      return fmtYMD(endOfQuarter(anchor));
    }
    if (n == null) return null;
    return fmtYMD(addDays(anchor, n));
  }

  function rowQty(r) {
    if (r.cargo === "集装箱") return (Number(r.impTeu) || 0) + (Number(r.expTeu) || 0);
    return (Number(r.impTon) || 0) + (Number(r.expTon) || 0);
  }
  function rowTon(r) {
    if (r.cargo === "集装箱") return (Number(r.impConv) || 0) + (Number(r.expConv) || 0);
    return (Number(r.impTon) || 0) + (Number(r.expTon) || 0);
  }

  function getBillingMap() {
    return read(KEYS.billing, {});
  }
  function getContracts() {
    return read(KEYS.contracts, []);
  }

  /** 旧单版本 / 新多版本 → { versions: [...] } */
  function normalizeContractBilling(raw) {
    if (!raw) return { versions: [] };
    if (Array.isArray(raw)) return { versions: [] };
    if (raw.versions && Array.isArray(raw.versions)) {
      return { versions: JSON.parse(JSON.stringify(raw.versions)) };
    }
    if (raw.feeGroups) {
      return {
        versions: [{
          id: "BV_MIG",
          name: "版本1",
          effectiveFrom: "2026-01-01",
          status: "启用",
          feeGroups: JSON.parse(JSON.stringify(raw.feeGroups)),
        }],
      };
    }
    return { versions: [] };
  }

  /** 业务日命中：生效起日 ≤ 业务日的启用版本中，取起日最新者；下一版本一生效，本版本自然失效 */
  function resolveBillingVersion(contractCode, bizDate) {
    const pack = normalizeContractBilling(getBillingMap()[contractCode]);
    const d = bizDate || "9999-12-31";
    const cands = (pack.versions || [])
      .filter((v) => v.status !== "停用" && v.effectiveFrom && String(v.effectiveFrom) <= String(d))
      .sort((a, b) => String(b.effectiveFrom).localeCompare(String(a.effectiveFrom)));
    return cands[0] || null;
  }

  function findBillingLine(contractCode, cargoClass, feeName, bizDate) {
    const ver = resolveBillingVersion(contractCode, bizDate);
    if (!ver || !ver.feeGroups) return null;
    const billCargo = CARGO_TO_BILL[cargoClass] || cargoClass;
    const g = ver.feeGroups.find((x) => x.feeName === feeName);
    if (!g) return null;
    const line = (g.lines || []).find((l) => l.cargoType === billCargo) || null;
    if (!line) return null;
    return Object.assign({}, line, { _versionId: ver.id, _versionName: ver.name, _effectiveFrom: ver.effectiveFrom });
  }

  /** 合同年累计：以手选起算日为周年锚点，取包含 bizDate 的合同年区间 [start, end) */
  function contractYearRange(bizDate, yearStart) {
    const d = parseYMD(bizDate);
    const anchor = parseYMD(yearStart);
    if (!d || !anchor) return { start: bizDate, end: bizDate };
    let y = d.getFullYear();
    let start = new Date(y, anchor.getMonth(), anchor.getDate());
    if (start > d) start = new Date(y - 1, anchor.getMonth(), anchor.getDate());
    const end = new Date(start.getFullYear() + 1, start.getMonth(), start.getDate());
    return { start: fmtYMD(start), end: fmtYMD(end) };
  }

  function cumWindowRange(line, bizDate) {
    const w = line && line.window;
    const d = parseYMD(bizDate) || new Date();
    if (w === "自然年累计") {
      return { start: d.getFullYear() + "-01-01", end: fmtYMD(addDays(d, 1)) };
    }
    if (w === "合同年累计") {
      const ys = line.contractYearStart || bizDate;
      const r = contractYearRange(bizDate, ys);
      return { start: r.start, end: r.end };
    }
    // 默认自然月累计
    const m = d.getMonth() + 1;
    const start = d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-01";
    return { start: start, end: fmtYMD(addDays(d, 1)) };
  }

  function cumQtyForLine(w, feeName, line) {
    const range = cumWindowRange(line, w.date);
    const list = read(KEYS.workload, DEFAULT_WORKLOAD);
    let sum = 0;
    list.forEach((row) => {
      if (row.contractCode !== w.contractCode) return;
      if (row.cargo !== w.cargo) return;
      if (!row.date || row.date < range.start || row.date >= range.end) return;
      if (row.date > w.date) return;
      sum += rowQty(row);
    });
    return sum;
  }

  function calcLineAmount(line, qty, cumQty) {
    if (!line) return { amount: 0, unitPrice: 0 };
    if (global.BMSFeeConfig && typeof global.BMSFeeConfig.calcFee === "function") {
      const r = global.BMSFeeConfig.calcFee(line, qty, { cumQty: cumQty != null ? cumQty : qty });
      return { amount: r.amount || 0, unitPrice: r.unitPrice != null ? r.unitPrice : (line.basePrice || 0), detail: r.detail, cumQty: r.cumQty };
    }
    const unitPrice = Number(line.basePrice) || 0;
    return { amount: qty * unitPrice, unitPrice };
  }

  function buildFactFromWorkload(w, feeName) {
    const line = findBillingLine(w.contractCode, w.cargo, feeName, w.date);
    if (!line) {
      return {
        id: uid("RF"),
        workloadId: w.id,
        date: w.date,
        contractCode: w.contractCode,
        customer: w.customer,
        cargo: w.cargo,
        kind: w.kind,
        feeName,
        qty: rowQty(w),
        ton: rowTon(w),
        amount: 0,
        unitPrice: 0,
        status: resolveBillingVersion(w.contractCode, w.date) ? "missing_rule" : "missing_version",
        impShare: (Number(w.impTon) || 0) + (Number(w.impTeu) || 0) + (Number(w.impConv) || 0),
        expShare: (Number(w.expTon) || 0) + (Number(w.expTeu) || 0) + (Number(w.expConv) || 0),
      };
    }
    const qty = rowQty(w);
    const cumQty = cumQtyForLine(w, feeName, line);
    const calc = calcLineAmount(line, qty, cumQty);
    // 散货/件杂：登记为万吨，单价元/吨 → 演示存「万元」= 单价×万吨；集装箱：元/TEU → 万元 = 金额/10000
    let amountWan;
    if (w.cargo === "集装箱") amountWan = calc.amount / 10000;
    else amountWan = calc.amount;

    return {
      id: uid("RF"),
      workloadId: w.id,
      date: w.date,
      contractCode: w.contractCode,
      customer: w.customer,
      cargo: w.cargo,
      kind: w.kind,
      feeName,
      qty,
      ton: rowTon(w),
      amount: Math.round(amountWan * 100) / 100,
      unitPrice: calc.unitPrice != null ? calc.unitPrice : line.basePrice,
      sourceId: line.sourceId || "",
      billingVersionId: line._versionId || "",
      billingVersionName: line._versionName || "",
      cumWindow: line.window || "自然月累计",
      cumQty: cumQty,
      status: "ok",
      impTon: Number(w.impTon) || 0,
      expTon: Number(w.expTon) || 0,
      impTeu: Number(w.impTeu) || 0,
      expTeu: Number(w.expTeu) || 0,
    };
  }

  function recalcAllRevenue() {
    const list = read(KEYS.workload, DEFAULT_WORKLOAD);
    const facts = [];
    list.forEach((w) => {
      if (!w.contractCode) return;
      facts.push(buildFactFromWorkload(w, DEFAULT_FEE_FOR_VOLUME));
      // 若合同配置了堆存费且货类匹配，按同一作业量演示再记一笔（可选）
      const stg = findBillingLine(w.contractCode, w.cargo, "堆存费", w.date);
      if (stg && w.cargo !== "集装箱") {
        const f = buildFactFromWorkload(w, "堆存费");
        // 堆存演示：按吨·天简化为量×单价的 10%
        f.amount = Math.round(f.amount * 0.1 * 100) / 100;
        facts.push(f);
      }
    });
    write(KEYS.revenue, facts);
    syncContractMoneyFromLedger();
    return facts;
  }

  function recalcContractRevenue(contractCode) {
    const all = read(KEYS.workload, DEFAULT_WORKLOAD);
    const others = read(KEYS.revenue, []).filter((f) => f.contractCode !== contractCode);
    const mine = [];
    all.filter((w) => w.contractCode === contractCode).forEach((w) => {
      mine.push(buildFactFromWorkload(w, DEFAULT_FEE_FOR_VOLUME));
      const stg = findBillingLine(contractCode, w.cargo, "堆存费", w.date);
      if (stg && w.cargo !== "集装箱") {
        const f = buildFactFromWorkload(w, "堆存费");
        f.amount = Math.round(f.amount * 0.1 * 100) / 100;
        mine.push(f);
      }
    });
    write(KEYS.revenue, others.concat(mine));
    syncContractMoneyFromLedger();
    return mine;
  }

  function sumInvoice(contract) {
    return read(KEYS.invoices, DEFAULT_INVOICES)
      .filter((i) => i.contract === contract && i.status !== "void")
      .reduce((s, i) => s + (Number(i.amount) || 0), 0);
  }
  function sumReceipt(contract) {
    return read(KEYS.receipts, DEFAULT_RECEIPTS)
      .filter((r) => r.contract === contract)
      .reduce((s, r) => s + (Number(r.amount) || 0), 0);
  }
  function sumRevenue(contract) {
    return read(KEYS.revenue, [])
      .filter((f) => f.contractCode === contract && f.status === "ok")
      .reduce((s, f) => s + (Number(f.amount) || 0), 0);
  }

  function syncContractMoneyFromLedger() {
    const contracts = getContracts();
    if (!Array.isArray(contracts) || !contracts.length) return;
    let changed = false;
    contracts.forEach((c) => {
      const inv = sumInvoice(c.code);
      const rec = sumReceipt(c.code);
      if (c.invoice !== inv || c.receipt !== rec) {
        c.invoice = inv;
        c.receipt = rec;
        changed = true;
      }
    });
    if (changed) write(KEYS.contracts, contracts);
  }

  /** 超期明细：按合同开票锚点估算应付日 */
  function buildOverdueRows(asOf) {
    const asOfDate = parseYMD(asOf) || new Date(2026, 7, 26);
    const contracts = getContracts();
    const invoices = read(KEYS.invoices, DEFAULT_INVOICES).filter((i) => i.status !== "void");
    const receipts = read(KEYS.receipts, DEFAULT_RECEIPTS);
    const rows = [];

    contracts.forEach((c) => {
      if (!c.terms || c.terms === "未约定") return;
      const paid = sumReceipt(c.code);
      const invoiced = sumInvoice(c.code);
      const rev = sumRevenue(c.code);
      const recv = Math.max(0, Math.max(rev, invoiced) - paid);
      if (recv <= 0) return;

      const anchors = invoices.filter((i) => i.contract === c.code).map((i) => i.date).sort();
      const anchor = anchors[0] || c.sign;
      const due = calcDueDate(c, anchor);
      if (!due) return;
      const dueD = parseYMD(due);
      if (!dueD || dueD >= asOfDate) return;
      const days = Math.floor((asOfDate - dueD) / 86400000);
      rows.push({
        name: c.customer,
        contract: c.code,
        biz: (c.type || "业务") + " · " + c.code,
        terms: c.terms,
        due,
        days,
        amt: Math.round(recv * 100) / 100,
      });
    });
    return rows.sort((a, b) => b.amt - a.amt);
  }

  const DEFAULT_CONTRACTS_SEED = [
    { code: "HT-2026-0076", name: "宝钢铁矿铁水联运框架合同", type: "铁水联运框架", customer: "宝钢股份有限公司", terms: "月结 60 天", amount: 860, invoice: 0, receipt: 0, status: "执行中", sign: "2026-01-10", start: "2026-01-01", end: "2026-12-31", dept: "商务部", owner: "陈敏", dueFrom: "自然月结日", remark: "" },
    { code: "HT-2026-0012", name: "2026 年度集装箱装卸服务合同", type: "装卸服务", customer: "远洋航运有限公司", terms: "货到后 45 天", amount: 1200, invoice: 0, receipt: 0, status: "执行中", sign: "2026-01-15", start: "2026-01-01", end: "2026-12-31", dept: "商务部", owner: "陈敏", dueFrom: "货到 / 作业完成后 N 天", remark: "" },
    { code: "HT-2026-0008", name: "堆场仓储服务合同", type: "堆存", customer: "港联物流集团", terms: "月结 30 天", amount: 860, invoice: 0, receipt: 0, status: "已完成", sign: "2025-12-01", start: "2026-01-01", end: "2026-06-30", dept: "调度中心", owner: "刘强", dueFrom: "自然月结日", remark: "" },
    { code: "HT-2026-0015", name: "设备维保年度合同", type: "综合", customer: "港机装备股份", terms: "季度结算（季末）", amount: 420, invoice: 0, receipt: 0, status: "执行中", sign: "2026-02-01", start: "2026-01-01", end: "2026-12-31", dept: "设备部", owner: "周杰", dueFrom: "季度末", remark: "" },
  ];

  const DEFAULT_BILLING_SEED = {
    "HT-2026-0012": {
      versions: [{
        id: "BV_12_1", name: "版本1", effectiveFrom: "2026-01-01", status: "启用",
        feeGroups: [
          { feeName: "装卸费", lines: [
            { cargoClass: "集装箱", cargoType: "集装箱", processCode: "场_船", processLabel: "堆场-船舶", processNodes: ["场","船"], sourceId: "LOAD_CNTR", sourceName: "装卸 · 集装箱", modeName: "船-场 · TEU", unitCode: "TEU", basePrice: 420, priceMode: "单价×数量", tierEnabled: false, window: "自然年累计", tiers: [], edited: false },
            { cargoClass: "集装箱", cargoType: "集装箱", processCode: "车_船", processLabel: "车辆-船舶", processNodes: ["车","船"], sourceId: "LOAD_CNTR", sourceName: "装卸 · 集装箱", modeName: "船-车 · TEU", unitCode: "TEU", basePrice: 380, priceMode: "单价×数量", tierEnabled: false, window: "自然年累计", tiers: [], edited: false },
          ]},
          { feeName: "堆存费", lines: [
            { cargoClass: "集装箱", cargoType: "集装箱", processCode: "", processLabel: "", processNodes: [], sourceId: "STG_CNTR", sourceName: "堆存 · 集装箱", modeName: "TEU·天超期", unitCode: "TEU_DAY", basePrice: 6, priceMode: "免堆+超期", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
          ]},
        ],
      }],
    },
    "HT-2026-0076": {
      versions: [
        {
          id: "BV_76_1", name: "版本1", effectiveFrom: "2026-01-01", status: "启用",
          feeGroups: [
            { feeName: "装卸费", lines: [
              { cargoClass: "散货", cargoType: "铁矿", processCode: "场_船", processLabel: "堆场-船舶", processNodes: ["场","船"], sourceId: "LOAD_IRON", sourceName: "装卸 · 铁矿", modeName: "船-场 · 按吨", unitCode: "TON", basePrice: 12, priceMode: "单价×数量", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
              { cargoClass: "件杂货", cargoType: "钢筋", processCode: "场_船", processLabel: "堆场-船舶", processNodes: ["场","船"], sourceId: "LOAD_REBAR", sourceName: "装卸 · 钢筋", modeName: "船-场 · 按吨", unitCode: "TON", basePrice: 28, priceMode: "单价×数量", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
              { cargoClass: "件杂货", cargoType: "钢筋", processCode: "铁_船", processLabel: "铁路-船舶", processNodes: ["铁","船"], sourceId: "LOAD_REBAR", sourceName: "装卸 · 钢筋", modeName: "船-铁 · 按吨", unitCode: "TON", basePrice: 32, priceMode: "单价×数量", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
            ]},
            { feeName: "堆存费", lines: [
              { cargoClass: "散货", cargoType: "铁矿", processCode: "", processLabel: "", processNodes: [], sourceId: "STG_IRON", sourceName: "堆存 · 铁矿", modeName: "吨·天超期", unitCode: "TON_DAY", basePrice: 0.8, priceMode: "免堆+超期", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
            ]},
          ],
        },
        {
          id: "BV_76_2", name: "版本2", effectiveFrom: "2026-07-01", status: "启用",
          feeGroups: [
            { feeName: "装卸费", lines: [
              { cargoClass: "散货", cargoType: "铁矿", processCode: "场_船", processLabel: "堆场-船舶", processNodes: ["场","船"], sourceId: "LOAD_IRON", sourceName: "装卸 · 铁矿", modeName: "船-场 · 按吨", unitCode: "TON", basePrice: 11, priceMode: "单价×数量", tierEnabled: false, window: "合同年累计", contractYearStart: "2026-01-01", tiers: [], edited: false },
              { cargoClass: "件杂货", cargoType: "钢筋", processCode: "铁_船", processLabel: "铁路-船舶", processNodes: ["铁","船"], sourceId: "LOAD_REBAR", sourceName: "装卸 · 钢筋", modeName: "船-铁 · 按吨", unitCode: "TON", basePrice: 30, priceMode: "单价×数量", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
            ]},
            { feeName: "堆存费", lines: [
              { cargoClass: "散货", cargoType: "铁矿", processCode: "", processLabel: "", processNodes: [], sourceId: "STG_IRON", sourceName: "堆存 · 铁矿", modeName: "吨·天超期", unitCode: "TON_DAY", basePrice: 0.8, priceMode: "免堆+超期", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
            ]},
            { feeName: "杂项作业费", lines: [
              { cargoClass: "散货", cargoType: "铁矿", processCode: "", processLabel: "", processNodes: [], sourceId: "MISC_LIGHTER", sourceName: "杂项作业 · 过驳", modeName: "过驳作业", unitCode: "TON", basePrice: 15, priceMode: "单价×数量", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
            ]},
          ],
        },
      ],
    },
    "HT-2026-0008": {
      versions: [{
        id: "BV_08_1", name: "版本1", effectiveFrom: "2026-01-01", status: "启用",
        feeGroups: [
          { feeName: "装卸费", lines: [
            { cargoClass: "件杂货", cargoType: "钢筋", processCode: "场_船", processLabel: "堆场-船舶", processNodes: ["场","船"], sourceId: "LOAD_REBAR", sourceName: "装卸 · 钢筋", modeName: "船-场 · 按吨", unitCode: "TON", basePrice: 28, priceMode: "单价×数量", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
            { cargoClass: "件杂货", cargoType: "钢筋", processCode: "铁_船", processLabel: "铁路-船舶", processNodes: ["铁","船"], sourceId: "LOAD_REBAR", sourceName: "装卸 · 钢筋", modeName: "船-铁 · 按吨", unitCode: "TON", basePrice: 32, priceMode: "单价×数量", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
          ]},
          { feeName: "堆存费", lines: [
            { cargoClass: "散货", cargoType: "铁矿", processCode: "", processLabel: "", processNodes: [], sourceId: "STG_IRON", sourceName: "堆存 · 铁矿", modeName: "吨·天超期", unitCode: "TON_DAY", basePrice: 0.8, priceMode: "免堆+超期", tierEnabled: false, window: "自然月累计", tiers: [], edited: false },
          ]},
        ],
      }],
    },
  };

  function ensureSeeded() {
    if (!localStorage.getItem(KEYS.customers)) {
      // 尝试从 v2 / v1 迁移，并补全简称
      let migrated = null;
      try {
        const oldRaw = localStorage.getItem("bms_v5_customers_v2") || localStorage.getItem("bms_v5_customers_v1");
        if (oldRaw) {
          const list = JSON.parse(oldRaw);
          if (Array.isArray(list) && list.length) {
            migrated = list.map(normalizeCustomer);
            DEFAULT_CUSTOMERS.forEach((d) => {
              const i = migrated.findIndex((x) => x.name === d.name);
              if (i < 0) migrated.push(normalizeCustomer(d));
              else {
                const cur = migrated[i];
                migrated[i] = normalizeCustomer(Object.assign({}, d, cur, {
                  name: cur.name || d.name,
                  shortName: cur.shortName || d.shortName || "",
                  group: cur.group || d.group,
                }));
              }
            });
          }
        }
      } catch (e) { migrated = null; }
      write(KEYS.customers, migrated && migrated.length ? migrated : DEFAULT_CUSTOMERS);
    }
    if (!localStorage.getItem(KEYS.talks)) {
      let migratedTalks = null;
      try {
        const oldTalks = localStorage.getItem("bms_v5_crm_talks_v1");
        if (oldTalks) {
          const list = JSON.parse(oldTalks);
          if (Array.isArray(list) && list.length) migratedTalks = list.map(normalizeTalk);
        }
      } catch (e) { migratedTalks = null; }
      write(KEYS.talks, migratedTalks && migratedTalks.length ? migratedTalks : DEFAULT_TALKS);
    }
    if (!localStorage.getItem(KEYS.contracts)) write(KEYS.contracts, DEFAULT_CONTRACTS_SEED);
    if (!localStorage.getItem(KEYS.billing)) {
      // 尝试从 v5 单版本计费迁移
      let migrated = null;
      try {
        const old = localStorage.getItem("bms_v5_contract_billing_v5");
        if (old) {
          const map = JSON.parse(old);
          migrated = {};
          Object.keys(map || {}).forEach((code) => {
            migrated[code] = normalizeContractBilling(map[code]);
          });
        }
      } catch (e) { migrated = null; }
      write(KEYS.billing, migrated && Object.keys(migrated).length ? migrated : DEFAULT_BILLING_SEED);
    }
    if (!localStorage.getItem(KEYS.workload)) write(KEYS.workload, DEFAULT_WORKLOAD);
    if (!localStorage.getItem(KEYS.invoices)) write(KEYS.invoices, DEFAULT_INVOICES);
    if (!localStorage.getItem(KEYS.receipts)) write(KEYS.receipts, DEFAULT_RECEIPTS);
    if (!localStorage.getItem(KEYS.revenue)) recalcAllRevenue();
    else syncContractMoneyFromLedger();
  }

  function overviewSnapshot(asOf) {
    ensureSeeded();
    const wl = read(KEYS.workload, DEFAULT_WORKLOAD);
    const facts = read(KEYS.revenue, []);
    const invoices = read(KEYS.invoices, DEFAULT_INVOICES);
    const receipts = read(KEYS.receipts, DEFAULT_RECEIPTS);
    const customers = read(KEYS.customers, DEFAULT_CUSTOMERS);

    let loose = 0, piece = 0, teu = 0, teuTon = 0;
    wl.forEach((w) => {
      if (w.cargo === "散货") loose += rowTon(w);
      else if (w.cargo === "件杂货") piece += rowTon(w);
      else if (w.cargo === "集装箱") {
        teu += rowQty(w);
        teuTon += rowTon(w);
      }
    });

    const revAll = facts.filter((f) => f.status === "ok").reduce((s, f) => s + f.amount, 0);
    const invoice = invoices.filter((i) => i.status !== "void").reduce((s, i) => s + i.amount, 0);
    const paid = receipts.reduce((s, r) => s + r.amount, 0);
    const overdueRows = buildOverdueRows(asOf || "2026-08-26");
    const overdue = overdueRows.reduce((s, r) => s + r.amt, 0);
    const recv = Math.max(0, revAll - paid);
    const notOverdue = Math.max(0, recv - overdue);

    const byCustomer = {};
    customers.forEach((c) => {
      byCustomer[c.name] = {
        name: c.name,
        group: c.group,
        vol: { loose: 0, piece: 0, teu: 0 },
        rev: 0,
        revAll: 0,
        invoice: 0,
        paid: 0,
        overdueDays: 0,
        overdueAmt: 0,
      };
    });
    wl.forEach((w) => {
      if (!byCustomer[w.customer]) {
        byCustomer[w.customer] = {
          name: w.customer, group: "未分组", vol: { loose: 0, piece: 0, teu: 0 },
          rev: 0, revAll: 0, invoice: 0, paid: 0, overdueDays: 0, overdueAmt: 0,
        };
      }
      const row = byCustomer[w.customer];
      if (w.cargo === "散货") row.vol.loose += rowTon(w);
      if (w.cargo === "件杂货") row.vol.piece += rowTon(w);
      if (w.cargo === "集装箱") row.vol.teu += rowQty(w);
    });
    facts.forEach((f) => {
      if (f.status !== "ok") return;
      if (!byCustomer[f.customer]) return;
      byCustomer[f.customer].rev += f.amount;
      byCustomer[f.customer].revAll += f.amount;
    });
    invoices.forEach((i) => {
      if (i.status === "void") return;
      if (byCustomer[i.customer]) byCustomer[i.customer].invoice += i.amount;
    });
    receipts.forEach((r) => {
      if (byCustomer[r.customer]) byCustomer[r.customer].paid += r.amount;
    });
    overdueRows.forEach((o) => {
      if (!byCustomer[o.name]) return;
      byCustomer[o.name].overdueAmt += o.amt;
      if (o.days > byCustomer[o.name].overdueDays) byCustomer[o.name].overdueDays = o.days;
    });

    const customerMoney = Object.keys(byCustomer).map((k) => {
      const r = byCustomer[k];
      r.recv = Math.max(0, r.revAll - r.paid);
      r.rev = Math.round(r.rev * 100) / 100;
      r.revAll = Math.round(r.revAll * 100) / 100;
      return r;
    }).filter((r) => r.revAll > 0 || r.vol.loose || r.vol.piece || r.vol.teu || r.invoice || r.paid);

    return {
      baseline: {
        loose: Math.round(loose * 10) / 10,
        piece: Math.round(piece * 10) / 10,
        teu: Math.round(teu * 10) / 10 / 10000, // 万 TEU 展示兼容原字段时由页面再乘
        teuRaw: teu,
        teuTonWan: Math.round(teuTon * 100) / 100,
        revAll: Math.round(revAll * 100) / 100,
        invoice: Math.round(invoice * 100) / 100,
        paid: Math.round(paid * 100) / 100,
        overdue: Math.round(overdue * 100) / 100,
        notOverdue: Math.round(notOverdue * 100) / 100,
        syncAt: asOf || "2026-08-26",
      },
      customerMoney,
      overdueRows,
      groupMap: customers.reduce((m, c) => { m[c.name] = c.group; return m; }, {}),
    };
  }

  global.BMSBizData = {
    KEYS,
    ensureSeeded,
    getCustomers() {
      ensureSeeded();
      let dirty = false;
      const list = read(KEYS.customers, DEFAULT_CUSTOMERS).map(function (c) {
        if (!c || !c.id) dirty = true;
        return normalizeCustomer(c);
      });
      // 无 id 的存量客户补号并回写，避免每次 get 换新 id 导致点击查看/编辑对不上
      if (dirty) write(KEYS.customers, list);
      return list;
    },
    findCustomer(idOrName) {
      const list = this.getCustomers();
      return list.find((c) => c.id === idOrName || c.name === idOrName) || null;
    },
    saveCustomers(list) {
      write(KEYS.customers, (list || []).map(normalizeCustomer));
    },
    upsertCustomer(payload) {
      ensureSeeded();
      const list = this.getCustomers();
      const row = normalizeCustomer(payload);
      if (!row.name) return { ok: false, reason: "请填写客户名称" };
      if (!row.shortName) return { ok: false, reason: "请填写客户简称" };
      const shortClash = list.find((x) => x.shortName === row.shortName && (!row.id || x.id !== row.id) && x.name !== row.name);
      if (shortClash) return { ok: false, reason: "客户简称已存在" };
      const idx = list.findIndex((x) => (row.id && x.id === row.id) || x.name === row.name);
      if (idx >= 0) {
        // 改名时禁止撞到其他客户
        const clash = list.find((x, i) => i !== idx && x.name === row.name);
        if (clash) return { ok: false, reason: "客户名称已存在" };
        // 同步主联系人到 contacts[0]
        if (row.contactName || row.phone) {
          const contacts = row.contacts && row.contacts.length ? row.contacts.slice() : [{ name: "", phone: "", title: "", note: "" }];
          contacts[0] = Object.assign({}, contacts[0], {
            name: row.contactName || contacts[0].name || "",
            phone: row.phone || contacts[0].phone || "",
          });
          row.contacts = contacts;
        }
        if (row.taxNo) {
          row.invoice = Object.assign({}, row.invoice, { taxNo: row.taxNo, title: row.invoice.title || row.name });
        }
        list[idx] = normalizeCustomer(Object.assign({}, list[idx], row, { id: list[idx].id }));
        write(KEYS.customers, list);
        return { ok: true, customer: list[idx], mode: "update" };
      }
      const dup = list.find((x) => x.name === row.name);
      if (dup) return { ok: false, reason: "客户名称已存在" };
      if (!row.contacts.length && (row.contactName || row.phone)) {
        row.contacts = [{ name: row.contactName || "", phone: row.phone || "", title: "", note: "" }];
      }
      if (row.taxNo) {
        row.invoice = Object.assign({}, row.invoice, { taxNo: row.taxNo, title: row.invoice.title || row.name });
      }
      row.id = row.id || uid("C");
      list.unshift(normalizeCustomer(row));
      write(KEYS.customers, list);
      return { ok: true, customer: list[0], mode: "create" };
    },
    deleteCustomer(idOrName) {
      ensureSeeded();
      const list = this.getCustomers();
      const next = list.filter((c) => c.id !== idOrName && c.name !== idOrName);
      if (next.length === list.length) return { ok: false, reason: "客户不存在" };
      // 删除策略（合同/作业拦截）待业务后续补充；当前仅二次确认后删除
      write(KEYS.customers, next);
      return { ok: true };
    },
    customerNames() {
      // 业务下拉默认仅启用客户
      return this.getCustomers().filter((c) => c.enabled === "启用").map((c) => c.name);
    },
    setCustomerEnabled(idOrName, enabled) {
      ensureSeeded();
      const list = this.getCustomers();
      const i = list.findIndex((c) => c.id === idOrName || c.name === idOrName);
      if (i < 0) return { ok: false, reason: "客户不存在" };
      list[i].enabled = enabled === "停用" ? "停用" : "启用";
      write(KEYS.customers, list);
      return { ok: true, customer: list[i] };
    },
    groupOf(name) {
      const c = this.getCustomers().find((x) => x.name === name);
      return c ? c.group : "未分组";
    },
    getTalks() {
      ensureSeeded();
      return read(KEYS.talks, DEFAULT_TALKS).map(normalizeTalk);
    },
    saveTalks(list) {
      write(KEYS.talks, (list || []).map(normalizeTalk));
    },
    upsertTalk(payload) {
      ensureSeeded();
      const list = this.getTalks();
      const row = normalizeTalk(payload || {});
      if (!row.customer) return { ok: false, reason: "请选择关联客户" };
      if (!String(row.content || "").trim()) return { ok: false, reason: "请填写洽谈内容" };
      if (row.images.length > 5) return { ok: false, reason: "图片最多上传 5 张" };
      if (row.files.length > 3) return { ok: false, reason: "附件最多上传 3 个" };
      const idx = list.findIndex((x) => x.id && x.id === row.id);
      if (idx >= 0) {
        list[idx] = normalizeTalk(Object.assign({}, list[idx], row, { id: list[idx].id }));
        write(KEYS.talks, list);
        this._touchCustomerLastTalk(row.customer, row.time);
        return { ok: true, talk: list[idx], mode: "update" };
      }
      row.id = row.id || uid("T");
      list.unshift(normalizeTalk(row));
      write(KEYS.talks, list);
      this._touchCustomerLastTalk(row.customer, row.time);
      return { ok: true, talk: list[0], mode: "create" };
    },
    deleteTalk(id) {
      ensureSeeded();
      const list = this.getTalks();
      const next = list.filter((t) => t.id !== id);
      if (next.length === list.length) return { ok: false, reason: "洽谈不存在" };
      write(KEYS.talks, next);
      return { ok: true };
    },
    _touchCustomerLastTalk(customer, time) {
      if (!customer) return;
      const list = this.getCustomers();
      const i = list.findIndex((c) => c.name === customer);
      if (i < 0) return;
      const day = String(time || "").slice(0, 10);
      if (day && (!list[i].lastTalk || day >= list[i].lastTalk)) {
        list[i].lastTalk = day;
        write(KEYS.customers, list);
      }
    },
    getWorkload() {
      ensureSeeded();
      return read(KEYS.workload, DEFAULT_WORKLOAD);
    },
    saveWorkload(list) {
      write(KEYS.workload, list);
      recalcAllRevenue();
    },
    getRevenueFacts() {
      ensureSeeded();
      return read(KEYS.revenue, []);
    },
    getInvoices() {
      ensureSeeded();
      return read(KEYS.invoices, DEFAULT_INVOICES);
    },
    saveInvoices(list) {
      write(KEYS.invoices, list);
      syncContractMoneyFromLedger();
    },
    getReceipts() {
      ensureSeeded();
      return read(KEYS.receipts, DEFAULT_RECEIPTS);
    },
    saveReceipts(list) {
      write(KEYS.receipts, list);
      syncContractMoneyFromLedger();
    },
    recalcAllRevenue,
    recalcContractRevenue,
    calcDueDate,
    buildOverdueRows,
    overviewSnapshot,
    findBillingLine,
    resolveBillingVersion,
    normalizeContractBilling,
    rowQty,
    rowTon,
    CARGO_TO_BILL,
    DEFAULT_FEE_FOR_VOLUME,
  };

  ensureSeeded();
})(window);
