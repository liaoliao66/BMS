/* V5 结算：作业单发起 → 推送结算页确认
 * 预付款：一作业单一结算单
 * 月结：同合同+同自然月可多作业单合并一张结算单
 */
(function (global) {
  const KEY = "bms_v5_settle_orders_v2";
  const KEY_FLAG = "bms_v5_settle_seeded_v2";

  const MARKET_CUSTOMERS = [
    { name: "祥云新材料", group: "散货潜力" },
    { name: "湖北拓海物流", group: "散货潜力" },
    { name: "民本钙业", group: "散货潜力" },
  ];

  const MARKET_CONTRACTS = [
    {
      code: "HT-XY-2025", name: "祥云散货装卸服务合同", type: "装卸服务",
      customer: "祥云新材料", payType: "月结", terms: "月结 60 天", unitPrice: 8,
      amount: 200, invoice: 0, receipt: 0, status: "执行中",
      sign: "2025-01-10", start: "2025-01-01", end: "2026-12-31",
      dept: "市场部", owner: "陈敏", dueFrom: "自然月结日", remark: "磷矿石/硫磺 · 8元/吨",
    },
    {
      code: "HT-TH-2026", name: "拓海石油焦装卸合同", type: "装卸服务",
      customer: "湖北拓海物流", payType: "预付款", terms: "预付款", unitPrice: 8.5,
      amount: 5, invoice: 0, receipt: 0, status: "执行中",
      sign: "2026-03-01", start: "2026-01-01", end: "2026-12-31",
      dept: "市场部", owner: "陈敏", dueFrom: "预付", remark: "预付结算 · 8.5元/吨",
    },
    {
      code: "HT-MB-2025", name: "民本钙业件杂货合同", type: "装卸服务",
      customer: "民本钙业", payType: "月结", terms: "月结 30 天", unitPrice: 10,
      amount: 5, invoice: 0, receipt: 0, status: "执行中",
      sign: "2025-06-01", start: "2025-06-01", end: "2026-12-31",
      dept: "市场部", owner: "刘强", dueFrom: "自然月结日", remark: "氧化钙 · 10元/吨",
    },
  ];

  const MARKET_BILLING = {
    "HT-XY-2025": {
      versions: [{
        id: "BV_XY_1", name: "版本1", effectiveFrom: "2025-01-01", status: "启用",
        feeGroups: [{
          feeName: "装卸费",
          lines: [{
            cargoClass: "散货", cargoType: "散货", processCode: "船_场", processLabel: "船舶-堆场",
            processNodes: ["船", "场"], sourceId: "LOAD_BULK", sourceName: "装卸 · 散货",
            modeName: "吨", unitCode: "TON", basePrice: 8, priceMode: "单价×数量",
            tierEnabled: false, window: "自然月累计", tiers: [], edited: false,
          }],
        }],
      }],
    },
    "HT-TH-2026": {
      versions: [{
        id: "BV_TH_1", name: "版本1", effectiveFrom: "2026-01-01", status: "启用",
        feeGroups: [{
          feeName: "装卸费",
          lines: [{
            cargoClass: "散货", cargoType: "散货", processCode: "船_场", processLabel: "船舶-堆场",
            processNodes: ["船", "场"], sourceId: "LOAD_BULK", sourceName: "装卸 · 散货",
            modeName: "吨", unitCode: "TON", basePrice: 8.5, priceMode: "单价×数量",
            tierEnabled: false, window: "自然月累计", tiers: [], edited: false,
          }],
        }],
      }],
    },
    "HT-MB-2025": {
      versions: [{
        id: "BV_MB_1", name: "版本1", effectiveFrom: "2025-06-01", status: "启用",
        feeGroups: [{
          feeName: "装卸费",
          lines: [{
            cargoClass: "件杂货", cargoType: "件杂货", processCode: "船_场", processLabel: "船舶-堆场",
            processNodes: ["船", "场"], sourceId: "LOAD_GEN", sourceName: "装卸 · 件杂",
            modeName: "吨", unitCode: "TON", basePrice: 10, priceMode: "单价×数量",
            tierEnabled: false, window: "自然月累计", tiers: [], edited: false,
          }],
        }],
      }],
    },
  };

  /** Excel 演示 8 笔：均挂作业单号；月结可多作业单 */
  const DEFAULT_ORDERS = [
    {
      id: "SO-001", orderNo: "SO-202507-001", bizDate: "2025-07-31", bizMonth: "2025-07",
      customer: "祥云新材料", contractCode: "HT-XY-2025", payType: "月结",
      cargo: "散货", kind: "磷矿石", ieType: "进口",
      settleTon: 9441.59, unitPrice: 8, autoAmount: 75532.72, confirmAmount: 75532.72,
      reconcileStatus: "已确认", reconcileDate: "2025-12-01",
      invoiceStatus: "已开票", invoiceAmount: 75532.72, invoiceDate: "2025-12-05", invoiceNo: "FP-XY-2501",
      receiptAmount: 75532.72, receiptDate: "2025-12-18",
      prepaidAmount: 0, prepaidRefund: 0, remark: "",
      workOrderNo: "ZY-20250715-001",
      workOrders: [
        { workloadId: "WL-D01A", workOrderNo: "ZY-20250715-001", bizDate: "2025-07-15", cargo: "散货", kind: "磷矿石", ieType: "进口", settleTon: 5000, unitPrice: 8, lineAmount: 40000 },
        { workloadId: "WL-D01B", workOrderNo: "ZY-20250728-001", bizDate: "2025-07-28", cargo: "散货", kind: "磷矿石", ieType: "进口", settleTon: 4441.59, unitPrice: 8, lineAmount: 35532.72 },
      ],
    },
    {
      id: "SO-002", orderNo: "SO-202605-001", bizDate: "2026-05-12", bizMonth: "2026-05",
      customer: "湖北拓海物流", contractCode: "HT-TH-2026", payType: "预付款",
      cargo: "散货", kind: "石油焦", ieType: "进口",
      settleTon: 1048.68, unitPrice: 8.5, autoAmount: 8913.78, confirmAmount: 8913.78,
      reconcileStatus: "已确认", reconcileDate: "2026-05-13",
      invoiceStatus: "已开票", invoiceAmount: 8913.78, invoiceDate: "2026-05-20", invoiceNo: "FP-TH-2601",
      receiptAmount: 8913.78, receiptDate: "2026-05-13",
      prepaidAmount: 10200, prepaidRefund: 1286.22,
      remark: "预付款10200，结算金额8913.78，差价已退1286.22",
      workloadId: "WL-D02",
      workOrderNo: "ZY-20260512-001",
      workOrders: [
        { workloadId: "WL-D02", workOrderNo: "ZY-20260512-001", bizDate: "2026-05-12", cargo: "散货", kind: "石油焦", ieType: "进口", settleTon: 1048.68, unitPrice: 8.5, lineAmount: 8913.78, prepaidAmount: 10200 },
      ],
    },
    {
      id: "SO-003", orderNo: "SO-202507-002", bizDate: "2025-07-20", bizMonth: "2025-07",
      customer: "民本钙业", contractCode: "HT-MB-2025", payType: "月结",
      cargo: "件杂货", kind: "氧化钙", ieType: "出口",
      settleTon: 724.08, unitPrice: 10, autoAmount: 7240.8, confirmAmount: 7240.8,
      reconcileStatus: "已确认", reconcileDate: "2025-11-20",
      invoiceStatus: "已开票", invoiceAmount: 7240.8, invoiceDate: "2025-11-18", invoiceNo: "FP-MB-2501",
      receiptAmount: 7240.8, receiptDate: "2025-12-05",
      prepaidAmount: 0, prepaidRefund: 0, remark: "",
      workOrderNo: "ZY-20250720-001",
      workOrders: [
        { workloadId: "WL-D03", workOrderNo: "ZY-20250720-001", bizDate: "2025-07-20", cargo: "件杂货", kind: "氧化钙", ieType: "出口", settleTon: 724.08, unitPrice: 10, lineAmount: 7240.8 },
      ],
    },
    {
      id: "SO-004", orderNo: "SO-202511-001", bizDate: "2025-11-30", bizMonth: "2025-11",
      customer: "祥云新材料", contractCode: "HT-XY-2025", payType: "月结",
      cargo: "散货", kind: "硫磺", ieType: "进口",
      settleTon: 9995.71, unitPrice: 8, autoAmount: 79965.68, confirmAmount: 79965.68,
      reconcileStatus: "已确认", reconcileDate: "2026-01-08",
      invoiceStatus: "已开票", invoiceAmount: 79965.68, invoiceDate: "2026-01-09", invoiceNo: "FP-XY-2601",
      receiptAmount: 79965.68, receiptDate: "2026-03-04",
      prepaidAmount: 0, prepaidRefund: 0, remark: "",
      workOrderNo: "ZY-20251110-001",
      workOrders: [
        { workloadId: "WL-D04A", workOrderNo: "ZY-20251110-001", bizDate: "2025-11-10", cargo: "散货", kind: "硫磺", ieType: "进口", settleTon: 4995.71, unitPrice: 8, lineAmount: 39965.68 },
        { workloadId: "WL-D04B", workOrderNo: "ZY-20251125-001", bizDate: "2025-11-25", cargo: "散货", kind: "硫磺", ieType: "进口", settleTon: 5000, unitPrice: 8, lineAmount: 40000 },
      ],
    },
    {
      id: "SO-005", orderNo: "SO-202512-001", bizDate: "2025-12-31", bizMonth: "2025-12",
      customer: "祥云新材料", contractCode: "HT-XY-2025", payType: "月结",
      cargo: "散货", kind: "磷矿石", ieType: "进口",
      settleTon: 35828.83, unitPrice: 8, autoAmount: 286630.64, confirmAmount: 286630.64,
      reconcileStatus: "已确认", reconcileDate: "2026-01-08",
      invoiceStatus: "已开票", invoiceAmount: 286630.64, invoiceDate: "2026-01-09", invoiceNo: "FP-XY-2602",
      receiptAmount: 286630.64, receiptDate: "2026-03-10",
      prepaidAmount: 0, prepaidRefund: 0, remark: "",
      workOrderNo: "ZY-20251208-001",
      workOrders: [
        { workloadId: "WL-D05A", workOrderNo: "ZY-20251208-001", bizDate: "2025-12-08", cargo: "散货", kind: "磷矿石", ieType: "进口", settleTon: 18000, unitPrice: 8, lineAmount: 144000 },
        { workloadId: "WL-D05B", workOrderNo: "ZY-20251222-001", bizDate: "2025-12-22", cargo: "散货", kind: "磷矿石", ieType: "进口", settleTon: 17828.83, unitPrice: 8, lineAmount: 142630.64 },
      ],
    },
    {
      id: "SO-006", orderNo: "SO-202510-001", bizDate: "2025-10-31", bizMonth: "2025-10",
      customer: "祥云新材料", contractCode: "HT-XY-2025", payType: "月结",
      cargo: "散货", kind: "硫磺", ieType: "进口",
      settleTon: 17708.03, unitPrice: 8, autoAmount: 141664.24, confirmAmount: 141664.24,
      reconcileStatus: "已确认", reconcileDate: "2025-12-01",
      invoiceStatus: "已开票", invoiceAmount: 141664.24, invoiceDate: "2025-12-05", invoiceNo: "FP-XY-2502",
      receiptAmount: 141664.24, receiptDate: "2025-12-18",
      prepaidAmount: 0, prepaidRefund: 0, remark: "",
      workOrderNo: "ZY-20251012-001",
      workOrders: [
        { workloadId: "WL-D06", workOrderNo: "ZY-20251012-001", bizDate: "2025-10-12", cargo: "散货", kind: "硫磺", ieType: "进口", settleTon: 17708.03, unitPrice: 8, lineAmount: 141664.24 },
      ],
    },
    {
      id: "SO-007", orderNo: "SO-202510-002", bizDate: "2025-10-31", bizMonth: "2025-10",
      customer: "祥云新材料", contractCode: "HT-XY-2025", payType: "月结",
      cargo: "散货", kind: "磷矿石", ieType: "进口",
      settleTon: 71426.82, unitPrice: 8, autoAmount: 571414.56, confirmAmount: 571414.56,
      reconcileStatus: "已确认", reconcileDate: "2025-12-01",
      invoiceStatus: "已开票", invoiceAmount: 571414.56, invoiceDate: "2025-12-08", invoiceNo: "FP-XY-2503",
      receiptAmount: 571414.56, receiptDate: "2025-12-16",
      prepaidAmount: 0, prepaidRefund: 0, remark: "",
      workOrderNo: "ZY-20251005-001",
      workOrders: [
        { workloadId: "WL-D07A", workOrderNo: "ZY-20251005-001", bizDate: "2025-10-05", cargo: "散货", kind: "磷矿石", ieType: "进口", settleTon: 35000, unitPrice: 8, lineAmount: 280000 },
        { workloadId: "WL-D07B", workOrderNo: "ZY-20251018-001", bizDate: "2025-10-18", cargo: "散货", kind: "磷矿石", ieType: "进口", settleTon: 36426.82, unitPrice: 8, lineAmount: 291414.56 },
      ],
    },
    {
      id: "SO-008", orderNo: "SO-202512-002", bizDate: "2025-12-31", bizMonth: "2025-12",
      customer: "祥云新材料", contractCode: "HT-XY-2025", payType: "月结",
      cargo: "散货", kind: "磷矿石", ieType: "进口",
      settleTon: 83554.55, unitPrice: 8, autoAmount: 668436.4, confirmAmount: 668430.4,
      reconcileStatus: "已确认", reconcileDate: "2026-03-20",
      invoiceStatus: "已开票", invoiceAmount: 668430.4, invoiceDate: "2026-04-17", invoiceNo: "FP-XY-2603",
      receiptAmount: 668430.4, receiptDate: "2026-05-08",
      prepaidAmount: 0, prepaidRefund: 0, remark: "确认额按对账微调（自动668436.4→确认668430.4）",
      workOrderNo: "ZY-20251203-001",
      workOrders: [
        { workloadId: "WL-D08A", workOrderNo: "ZY-20251203-001", bizDate: "2025-12-03", cargo: "散货", kind: "磷矿石", ieType: "进口", settleTon: 40000, unitPrice: 8, lineAmount: 320000 },
        { workloadId: "WL-D08B", workOrderNo: "ZY-20251216-001", bizDate: "2025-12-16", cargo: "散货", kind: "磷矿石", ieType: "进口", settleTon: 43554.55, unitPrice: 8, lineAmount: 348436.4 },
      ],
    },
  ];

  function uid(prefix) {
    return (prefix || "SO") + "-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  }
  function monthOf(dateStr) {
    if (!dateStr) return "";
    const p = String(dateStr).split("-");
    return p.length >= 2 ? p[0] + "-" + p[1] : "";
  }
  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function normalizeOrder(o) {
    if (!o) return o;
    if (o.reconcileStatus === "待对账") o.reconcileStatus = "待结算";
    if (!Array.isArray(o.workOrders)) o.workOrders = [];
    if (!o.workOrders.length && o.workOrderNo) {
      o.workOrders = [{
        workloadId: o.workloadId || "",
        workOrderNo: o.workOrderNo,
        bizDate: o.bizDate,
        cargo: o.cargo,
        kind: o.kind,
        ieType: o.ieType,
        settleTon: o.settleTon,
        unitPrice: o.unitPrice,
        lineAmount: o.autoAmount,
        prepaidAmount: o.prepaidAmount || 0,
      }];
    }
    o.workOrderNo = displayWorkOrderNo(o);
    return o;
  }

  function displayWorkOrderNo(o) {
    const lines = (o && o.workOrders) || [];
    if (!lines.length) return o.workOrderNo || "";
    if (lines.length === 1) return lines[0].workOrderNo || "";
    return lines.map((l) => l.workOrderNo).filter(Boolean).join("、");
  }

  function workOrderCount(o) {
    return ((o && o.workOrders) || []).length || (o && o.workOrderNo ? 1 : 0);
  }

  function readOrders() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_ORDERS)).map(normalizeOrder);
      const list = JSON.parse(raw);
      return (list || []).map(normalizeOrder);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_ORDERS)).map(normalizeOrder);
    }
  }
  function writeOrders(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  function getContract(code) {
    try {
      const list = JSON.parse(localStorage.getItem("bms_v5_contracts") || "[]");
      return (list || []).find((c) => c.code === code) || MARKET_CONTRACTS.find((c) => c.code === code) || null;
    } catch (e) {
      return MARKET_CONTRACTS.find((c) => c.code === code) || null;
    }
  }

  function calcAutoAmount(ton, unitPrice) {
    return round2((Number(ton) || 0) * (Number(unitPrice) || 0));
  }

  function derive(o) {
    const settle = Number(o.confirmAmount != null ? o.confirmAmount : o.autoAmount) || 0;
    const invoiced = o.invoiceStatus === "已开票" ? Number(o.invoiceAmount) || 0 : 0;
    const received = Number(o.receiptAmount) || 0;
    const uninvoiced = round2(Math.max(0, settle - invoiced));
    const arInvoiced = round2(Math.max(0, invoiced - received));
    const arPending = uninvoiced;
    const arTotal = round2(arInvoiced + arPending);
    let receiptStatus = "未回款";
    if (received <= 0) receiptStatus = "未回款";
    else if (received + 0.01 >= settle) receiptStatus = "已结清";
    else receiptStatus = "部分回款";
    return { settleAmount: settle, uninvoiced, arInvoiced, arPending, arTotal, receiptStatus };
  }

  function ensureSeeded() {
    if (global.BMSBizData && typeof global.BMSBizData.ensureSeeded === "function") {
      global.BMSBizData.ensureSeeded();
    }
    try {
      const ck = "bms_v5_customers_v1";
      let cust = JSON.parse(localStorage.getItem(ck) || "[]");
      if (!Array.isArray(cust)) cust = [];
      MARKET_CUSTOMERS.forEach((m) => {
        if (!cust.find((c) => c.name === m.name)) cust.push(m);
      });
      localStorage.setItem(ck, JSON.stringify(cust));
    } catch (e) { /* ignore */ }

    try {
      const ck = "bms_v5_contracts";
      let contracts = JSON.parse(localStorage.getItem(ck) || "[]");
      if (!Array.isArray(contracts)) contracts = [];
      MARKET_CONTRACTS.forEach((m) => {
        const i = contracts.findIndex((c) => c.code === m.code);
        if (i < 0) contracts.push(JSON.parse(JSON.stringify(m)));
        else {
          contracts[i].payType = contracts[i].payType || m.payType;
          contracts[i].unitPrice = contracts[i].unitPrice != null ? contracts[i].unitPrice : m.unitPrice;
        }
      });
      contracts.forEach((c) => {
        if (!c.payType) {
          if (String(c.terms || "").indexOf("预付") >= 0) c.payType = "预付款";
          else if (String(c.terms || "").indexOf("月结") >= 0) c.payType = "月结";
          else c.payType = "月结";
        }
      });
      localStorage.setItem(ck, JSON.stringify(contracts));
    } catch (e) { /* ignore */ }

    try {
      const bk = "bms_v5_contract_billing_v9";
      let bill = {};
      try { bill = JSON.parse(localStorage.getItem(bk) || "{}") || {}; } catch (e2) { bill = {}; }
      Object.keys(MARKET_BILLING).forEach((code) => {
        if (!bill[code]) bill[code] = JSON.parse(JSON.stringify(MARKET_BILLING[code]));
      });
      localStorage.setItem(bk, JSON.stringify(bill));
    } catch (e) { /* ignore */ }

    if (!localStorage.getItem(KEY)) {
      writeOrders(JSON.parse(JSON.stringify(DEFAULT_ORDERS)));
    }
    localStorage.setItem(KEY_FLAG, "1");
  }

  function nextWorkOrderNo(bizDate) {
    const d = (bizDate || "").replace(/-/g, "") || new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const prefix = "ZY-" + d + "-";
    let max = 0;
    function scan(no) {
      no = String(no || "");
      if (no.indexOf(prefix) === 0) {
        const n = Number(no.slice(prefix.length));
        if (n > max) max = n;
      }
    }
    try {
      const wl = JSON.parse(localStorage.getItem("bms_v5_workload_v1") || "[]") || [];
      wl.forEach((w) => scan(w.workOrderNo));
    } catch (e) { /* ignore */ }
    readOrders().forEach((o) => {
      scan(o.workOrderNo);
      (o.workOrders || []).forEach((l) => scan(l.workOrderNo));
    });
    return prefix + String(max + 1).padStart(3, "0");
  }

  function orderContainsWorkload(o, workloadId, workOrderNo) {
    if (!o) return false;
    if (workloadId && o.workloadId === workloadId) return true;
    if (workOrderNo && o.workOrderNo === workOrderNo && (!(o.workOrders) || o.workOrders.length <= 1)) return true;
    return (o.workOrders || []).some((l) =>
      (workloadId && l.workloadId === workloadId) || (workOrderNo && l.workOrderNo === workOrderNo)
    );
  }

  function findOrderByWorkload(workloadId, workOrderNo) {
    if (!workloadId && !workOrderNo) return null;
    return readOrders().find((x) => orderContainsWorkload(x, workloadId, workOrderNo)) || null;
  }

  function findOpenMonthOrder(contractCode, bizMonth) {
    return readOrders().find((o) =>
      o.contractCode === contractCode
      && o.bizMonth === bizMonth
      && o.payType === "月结"
      && o.reconcileStatus !== "已确认"
    ) || null;
  }

  function workloadStatus(workloadId, workOrderNo) {
    const o = findOrderByWorkload(workloadId, workOrderNo);
    if (!o) return { code: "none", label: "未发起结算", settleId: "", orderNo: "" };
    const d = derive(o);
    if (d.receiptStatus === "已结清") return { code: "paid", label: "已结清", settleId: o.id, orderNo: o.orderNo };
    if (o.invoiceStatus === "已开票") return { code: "invoiced", label: "已开票", settleId: o.id, orderNo: o.orderNo };
    if (o.reconcileStatus === "已确认") return { code: "reconciled", label: "已对账·待开票/收款", settleId: o.id, orderNo: o.orderNo };
    return { code: "pending", label: "待结算确认", settleId: o.id, orderNo: o.orderNo };
  }

  function listInvoiceable() {
    return readOrders().filter((o) => o.reconcileStatus === "已确认" && o.invoiceStatus !== "已开票");
  }

  function listReceiptable() {
    return readOrders().filter((o) => o.reconcileStatus === "已确认");
  }

  function makeLine(input, unitPrice) {
    const ton = Number(input.settleTon) || 0;
    const price = Number(input.unitPrice != null ? input.unitPrice : unitPrice) || 0;
    return {
      workloadId: input.workloadId || "",
      workOrderNo: input.workOrderNo || "",
      bizDate: input.bizDate || "",
      cargo: input.cargo || "",
      kind: input.kind || "",
      ieType: input.ieType || "进口",
      settleTon: ton,
      unitPrice: price,
      lineAmount: calcAutoAmount(ton, price),
      prepaidAmount: Number(input.prepaidAmount) || 0,
    };
  }

  function recomputeFromLines(order) {
    const lines = order.workOrders || [];
    let ton = 0;
    let auto = 0;
    let prepaid = 0;
    let lastDate = order.bizDate || "";
    lines.forEach((l) => {
      ton += Number(l.settleTon) || 0;
      auto += Number(l.lineAmount) || 0;
      prepaid += Number(l.prepaidAmount) || 0;
      if (l.bizDate && (!lastDate || l.bizDate > lastDate)) lastDate = l.bizDate;
    });
    order.settleTon = round2(ton);
    order.autoAmount = round2(auto);
    if (order.reconcileStatus !== "已确认") {
      order.confirmAmount = order.autoAmount;
    }
    order.prepaidAmount = round2(prepaid);
    order.bizDate = lastDate || order.bizDate;
    order.bizMonth = monthOf(order.bizDate) || order.bizMonth;
    if (lines.length) {
      order.cargo = lines[0].cargo || order.cargo;
      order.kind = lines.length === 1 ? lines[0].kind : (order.kind || "多货种");
      order.ieType = lines[0].ieType || order.ieType;
      order.unitPrice = lines[0].unitPrice || order.unitPrice;
      order.workloadId = lines.length === 1 ? (lines[0].workloadId || "") : "";
    }
    order.workOrderNo = displayWorkOrderNo(order);
    return order;
  }

  function upsertOrder(patch) {
    const list = readOrders();
    let idx = -1;
    if (patch.id) idx = list.findIndex((x) => x.id === patch.id);
    if (idx < 0 && patch.orderNo) idx = list.findIndex((x) => x.orderNo === patch.orderNo);
    if (idx >= 0) {
      const prev = list[idx];
      const locked = prev.reconcileStatus === "已确认";
      const next = Object.assign({}, prev, patch);
      if (locked) {
        next.confirmAmount = prev.confirmAmount;
        next.autoAmount = prev.autoAmount;
        next.reconcileStatus = prev.reconcileStatus;
        next.reconcileDate = prev.reconcileDate;
        next.invoiceStatus = prev.invoiceStatus;
        next.invoiceAmount = prev.invoiceAmount;
        next.invoiceDate = prev.invoiceDate;
        next.invoiceNo = prev.invoiceNo;
        next.receiptAmount = prev.receiptAmount;
        next.receiptDate = prev.receiptDate;
        next.workOrders = prev.workOrders;
      }
      list[idx] = normalizeOrder(next);
      writeOrders(list);
      return list[idx];
    }
    const row = normalizeOrder(Object.assign({
      id: uid("SO"),
      orderNo: "",
      workOrderNo: "",
      workOrders: [],
      reconcileStatus: "待结算",
      reconcileDate: "",
      invoiceStatus: "未开票",
      invoiceAmount: 0,
      invoiceDate: "",
      invoiceNo: "",
      receiptAmount: 0,
      receiptDate: "",
      prepaidAmount: 0,
      prepaidRefund: 0,
      remark: "",
    }, patch));
    if (!row.orderNo) {
      const m = (row.bizMonth || monthOf(row.bizDate) || "000000").replace("-", "");
      row.orderNo = "SO-" + m + "-" + String(list.length + 1).padStart(3, "0");
    }
    list.unshift(row);
    writeOrders(list);
    return row;
  }

  /**
   * 从作业量页发起结算并推送
   * inputs: 作业行数组（至少 1 条，须含 workOrderNo）
   * 预付款：每条作业单各自一张结算单
   * 月结：同合同+同月合并到一张「待结算」单
   */
  function pushFromWorkloads(inputs) {
    const rows = (inputs || []).filter(Boolean);
    if (!rows.length) return { ok: false, reason: "未选择作业单" };

    const results = [];
    const byMonthKey = {};

    rows.forEach((input) => {
      if (!input.workOrderNo) {
        results.push({ ok: false, reason: "缺少作业单号", input });
        return;
      }
      const contract = getContract(input.contractCode);
      if (!contract) {
        results.push({ ok: false, reason: "合同不存在：" + (input.contractCode || ""), input });
        return;
      }
      const payType = contract.payType || "月结";
      const unitPrice = Number(input.unitPrice != null ? input.unitPrice : contract.unitPrice) || 0;
      const ton = Number(input.settleTon) || 0;
      if (ton <= 0) {
        results.push({ ok: false, reason: "结算吨位须大于 0（" + input.workOrderNo + "）", input });
        return;
      }
      const prepaidAmount = Number(input.prepaidAmount) || 0;
      if (payType === "预付款" && prepaidAmount <= 0) {
        results.push({ ok: false, reason: "预付款合同须录入预付金额（" + input.workOrderNo + "）", input });
        return;
      }

      const existing = findOrderByWorkload(input.workloadId, input.workOrderNo);
      if (existing && existing.reconcileStatus === "已确认") {
        results.push({ ok: false, reason: "作业单 " + input.workOrderNo + " 已在已对账结算单 " + existing.orderNo + " 中", order: existing, input });
        return;
      }

      const line = makeLine(input, unitPrice);

      if (payType === "预付款") {
        let order;
        if (existing) {
          order = existing;
          order.workOrders = [line];
          order.payType = "预付款";
          order.contractCode = input.contractCode;
          order.customer = input.customer || contract.customer;
          order.workloadId = input.workloadId || "";
          recomputeFromLines(order);
          const list = readOrders();
          const i = list.findIndex((x) => x.id === order.id);
          if (i >= 0) { list[i] = normalizeOrder(order); writeOrders(list); }
          results.push({ ok: true, order: list[i] || order, mode: "prepaid-update" });
        } else {
          order = upsertOrder({
            bizDate: input.bizDate,
            bizMonth: monthOf(input.bizDate),
            customer: input.customer || contract.customer,
            contractCode: input.contractCode,
            payType: "预付款",
            cargo: input.cargo,
            kind: input.kind,
            ieType: input.ieType || "进口",
            unitPrice,
            workloadId: input.workloadId || "",
            workOrders: [line],
            reconcileStatus: "待结算",
          });
          recomputeFromLines(order);
          const list = readOrders();
          const i = list.findIndex((x) => x.id === order.id);
          if (i >= 0) { list[i] = normalizeOrder(order); writeOrders(list); order = list[i]; }
          results.push({ ok: true, order, mode: "prepaid-create" });
        }
        return;
      }

      // 月结：按合同+月合并
      const bizMonth = monthOf(input.bizDate);
      const key = input.contractCode + "|" + bizMonth;
      if (!byMonthKey[key]) byMonthKey[key] = { contract, bizMonth, contractCode: input.contractCode, lines: [], customer: input.customer || contract.customer };
      byMonthKey[key].lines.push(line);
      byMonthKey[key].customer = input.customer || contract.customer;
    });

    Object.keys(byMonthKey).forEach((key) => {
      const pack = byMonthKey[key];
      let order = findOpenMonthOrder(pack.contractCode, pack.bizMonth);
      if (!order) {
        // 若本批作业已在某张开单中（待结算），沿用
        for (let i = 0; i < pack.lines.length; i++) {
          const hit = findOrderByWorkload(pack.lines[i].workloadId, pack.lines[i].workOrderNo);
          if (hit && hit.reconcileStatus !== "已确认") { order = hit; break; }
        }
      }

      if (order && order.reconcileStatus === "已确认") {
        results.push({ ok: false, reason: pack.bizMonth + " 月结单已对账锁定，无法再并入作业单", order });
        return;
      }

      if (!order) {
        order = upsertOrder({
          bizDate: pack.lines[pack.lines.length - 1].bizDate,
          bizMonth: pack.bizMonth,
          customer: pack.customer,
          contractCode: pack.contractCode,
          payType: "月结",
          cargo: pack.lines[0].cargo,
          kind: pack.lines[0].kind,
          ieType: pack.lines[0].ieType,
          unitPrice: pack.lines[0].unitPrice,
          workOrders: [],
          reconcileStatus: "待结算",
        });
      }

      const map = {};
      (order.workOrders || []).forEach((l) => {
        const k = l.workloadId || l.workOrderNo;
        if (k) map[k] = l;
      });
      pack.lines.forEach((l) => {
        const k = l.workloadId || l.workOrderNo;
        map[k] = l;
      });
      order.workOrders = Object.keys(map).map((k) => map[k]);
      order.customer = pack.customer;
      order.contractCode = pack.contractCode;
      order.payType = "月结";
      recomputeFromLines(order);

      const list = readOrders();
      const i = list.findIndex((x) => x.id === order.id);
      if (i >= 0) {
        list[i] = normalizeOrder(order);
        writeOrders(list);
        order = list[i];
      }
      results.push({ ok: true, order, mode: "monthly-merge", workOrderCount: order.workOrders.length });
    });

    const okItems = results.filter((r) => r.ok);
    if (!okItems.length) {
      return { ok: false, reason: (results[0] && results[0].reason) || "发起结算失败", results };
    }
    return {
      ok: true,
      order: okItems[0].order,
      orders: okItems.map((r) => r.order),
      results,
      tip: okItems.map((r) => r.order.orderNo + "（" + workOrderCount(r.order) + " 张作业单）").join("、"),
    };
  }

  /** 兼容旧调用：单条推送 */
  function createFromDaily(input) {
    return pushFromWorkloads([input]);
  }

  function updateConfirmAmount(id, confirmAmount) {
    const list = readOrders();
    const o = list.find((x) => x.id === id);
    if (!o) return { ok: false, reason: "结算单不存在" };
    if (o.reconcileStatus === "已确认") return { ok: false, reason: "已对账锁定，不可改确认额" };
    o.confirmAmount = round2(confirmAmount);
    writeOrders(list);
    return { ok: true, order: o };
  }

  function reconcile(id, date) {
    const list = readOrders();
    const o = list.find((x) => x.id === id);
    if (!o) return { ok: false, reason: "结算单不存在" };
    if (!(o.workOrders && o.workOrders.length) && !o.workOrderNo) {
      return { ok: false, reason: "结算单未挂作业单号，不可对账" };
    }
    o.reconcileStatus = "已确认";
    o.reconcileDate = date || o.reconcileDate || new Date().toISOString().slice(0, 10);
    if (o.confirmAmount == null) o.confirmAmount = o.autoAmount;
    writeOrders(list);
    return { ok: true, order: o };
  }

  function invoice(id, payload) {
    const list = readOrders();
    const o = list.find((x) => x.id === id);
    if (!o) return { ok: false, reason: "结算单不存在" };
    if (o.reconcileStatus !== "已确认") return { ok: false, reason: "须先完成结算对账确认，才能开票" };
    const settle = Number(o.confirmAmount) || 0;
    const amt = payload.amount != null ? Number(payload.amount) : settle;
    o.invoiceStatus = "已开票";
    o.invoiceAmount = round2(amt);
    o.invoiceDate = payload.date || new Date().toISOString().slice(0, 10);
    o.invoiceNo = payload.no || ("FP-" + o.orderNo);
    writeOrders(list);
    return { ok: true, order: o };
  }

  function receipt(id, payload) {
    const list = readOrders();
    const o = list.find((x) => x.id === id);
    if (!o) return { ok: false, reason: "结算单不存在" };
    if (o.reconcileStatus !== "已确认") return { ok: false, reason: "须先完成结算对账确认" };
    o.receiptAmount = round2(payload.amount != null ? payload.amount : o.confirmAmount);
    o.receiptDate = payload.date || new Date().toISOString().slice(0, 10);
    if (payload.prepaidAmount != null) o.prepaidAmount = round2(payload.prepaidAmount);
    if (payload.prepaidRefund != null) o.prepaidRefund = round2(payload.prepaidRefund);
    if (payload.remark) o.remark = payload.remark;
    writeOrders(list);
    return { ok: true, order: o };
  }

  function resetDemo() {
    writeOrders(JSON.parse(JSON.stringify(DEFAULT_ORDERS)));
    return readOrders();
  }

  global.BMSSettleAR = {
    KEY,
    ensureSeeded,
    getOrders() {
      ensureSeeded();
      return readOrders();
    },
    saveOrders(list) {
      writeOrders(list);
    },
    getContract,
    calcAutoAmount,
    derive,
    createFromDaily,
    pushFromWorkloads,
    updateConfirmAmount,
    upsertOrder,
    reconcile,
    invoice,
    receipt,
    resetDemo,
    MARKET_CONTRACTS,
    nextWorkOrderNo,
    findOrderByWorkload,
    workloadStatus,
    listInvoiceable,
    listReceiptable,
    displayWorkOrderNo,
    workOrderCount,
  };

  ensureSeeded();
})(window);
