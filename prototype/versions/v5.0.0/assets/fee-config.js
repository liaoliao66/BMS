/* V5：货类→货种→操作过程(勾选船/铁/场/车/皮)→计费模式；一模板仅一个操作过程 */
(function (global) {
  const UNIT_KEY = "bms_v5_units";
  const CARGO_KEY = "bms_v5_cargos_v2";
  const FEE_KEY = "bms_v5_fee_modules_v10";

  const FEE_CATEGORIES = ["装卸", "堆存", "过磅", "杂项作业"];
  const CARGO_CLASSES = ["散货", "件杂货", "集装箱"];
  const CUM_WINDOWS = ["自然月累计", "自然年累计", "合同年累计"];
  const PRICE_MODES = ["单价×数量", "固定包干", "免堆+超期"];

  /** 操作过程节点：勾选组合；展示序 铁→场→车→皮→船 */
  const OP_NODES = [
    { code: "铁", name: "铁路" },
    { code: "场", name: "堆场" },
    { code: "车", name: "车辆" },
    { code: "皮", name: "皮带" },
    { code: "船", name: "船舶" },
  ];
  const OP_NODE_CODES = OP_NODES.map((n) => n.code);

  const COMMON_PROCESS_SPECS = [
    ["船", "场"],
    ["船", "铁"],
    ["船", "车"],
    ["场", "铁"],
    ["铁", "场", "皮", "船"],
    ["铁", "场", "车", "皮", "船"],
    ["场", "皮", "船"],
    ["车", "船"],
  ];

  const DEFAULT_UNITS = [
    { code: "TON", name: "吨", dim: "质量", decimals: 3, status: "启用" },
    { code: "TEU", name: "TEU", dim: "箱量", decimals: 0, status: "启用" },
    { code: "BOX", name: "自然箱", dim: "箱量", decimals: 0, status: "启用" },
    { code: "TON_DAY", name: "吨·天", dim: "时间积", decimals: 2, status: "启用" },
    { code: "TEU_DAY", name: "TEU·天", dim: "时间积", decimals: 2, status: "启用" },
    { code: "VESSEL", name: "艘次", dim: "次数", decimals: 0, status: "启用" },
    { code: "TRIP", name: "车次", dim: "次数", decimals: 0, status: "启用" },
    { code: "HOLD", name: "舱口", dim: "次数", decimals: 0, status: "启用" },
    { code: "DAY", name: "天", dim: "时间", decimals: 0, status: "启用" },
    { code: "HOUR", name: "小时", dim: "时间", decimals: 1, status: "启用" },
    { code: "CNY", name: "元", dim: "金额", decimals: 2, status: "启用" },
  ];

  /** 货种主数据：货类 → 具体货种 */
  const DEFAULT_CARGOS = [
    { code: "IRON", name: "铁矿", cargoClass: "散货", status: "启用" },
    { code: "COAL", name: "煤炭", cargoClass: "散货", status: "启用" },
    { code: "GRAIN", name: "粮食", cargoClass: "散货", status: "启用" },
    { code: "ORE_OTHER", name: "其他散货", cargoClass: "散货", status: "启用" },
    { code: "REBAR", name: "钢筋", cargoClass: "件杂货", status: "启用" },
    { code: "STEEL", name: "钢材", cargoClass: "件杂货", status: "启用" },
    { code: "CNTR", name: "集装箱", cargoClass: "集装箱", status: "启用" },
  ];

  /**
   * 阶梯档：开始量/结束量 + 折扣比(%)
   * 折扣比 100 = 原价；90 = 九折。兼容旧字段 adjust（相对基准增减金额）。
   */
  function resolveDiscountRatio(tier, basePrice) {
    const t = tier || {};
    const base = Number(basePrice) || 0;
    if (t.discountRatio != null && t.discountRatio !== "") {
      const r = Number(t.discountRatio);
      return isFinite(r) ? r : 100;
    }
    if (t.discount != null && t.discount !== "" && Number(t.discount) !== 100) {
      const r = Number(t.discount);
      if (isFinite(r)) return r;
    }
    let adjust = t.adjust;
    if (adjust == null && t.price != null && base) adjust = Number(t.price) - base;
    if (adjust != null && base) {
      const r = ((base + Number(adjust)) / base) * 100;
      return isFinite(r) ? Math.round(r * 100) / 100 : 100;
    }
    return 100;
  }

  function tierPrice(levels, basePrice) {
    const base = basePrice != null ? Number(basePrice) : 0;
    return levels.map((x, i) => {
      const discountRatio = resolveDiscountRatio(x, base);
      const adjust = base ? Math.round((base * discountRatio / 100 - base) * 100) / 100 : 0;
      const discountAmt = x.discountAmt != null ? Number(x.discountAmt) : 0;
      const price = Math.round((base * discountRatio / 100 - discountAmt) * 100) / 100;
      return {
        level: i + 1,
        name: x.name || ("档" + (i + 1)),
        min: x.min != null ? Number(x.min) : 0,
        max: x.max == null || x.max === "" ? null : Number(x.max),
        discountRatio: discountRatio,
        adjust: adjust,
        discountAmt: discountAmt,
        price: price,
        discount: discountRatio,
      };
    });
  }

  function normalizeTier(tiers, basePrice) {
    const base = basePrice != null ? Number(basePrice) : 0;
    return (tiers || []).map((t, i) => {
      const discountRatio = resolveDiscountRatio(t, base);
      const discountAmt = t.discountAmt != null ? Number(t.discountAmt) : 0;
      const adjust = base ? Math.round((base * discountRatio / 100 - base) * 100) / 100 : (Number(t.adjust) || 0);
      const price = Math.round((base * discountRatio / 100 - (Number(discountAmt) || 0)) * 100) / 100;
      return {
        level: t.level != null ? Number(t.level) : i + 1,
        name: t.name || ("档" + (i + 1)),
        min: t.min != null ? Number(t.min) : 0,
        max: t.max == null || t.max === "" ? null : Number(t.max),
        discountRatio: discountRatio,
        adjust: adjust,
        discountAmt: Number(discountAmt) || 0,
        price: price,
        discount: discountRatio,
      };
    });
  }

  /** 生效单价 = 基准单价 × 折扣比/100 − 本档固定减免（兼容旧增减口径） */
  function effectiveTierPrice(basePrice, tier) {
    const base = Number(basePrice) || 0;
    const t = tier || {};
    const discountAmt = t.discountAmt != null ? Number(t.discountAmt) : 0;
    if (t.discountRatio != null && t.discountRatio !== "") {
      return base * (Number(t.discountRatio) / 100) - (Number(discountAmt) || 0);
    }
    if (t.discount != null && t.discount !== "" && Number(t.discount) !== 100 && t.adjust == null) {
      return base * (Number(t.discount) / 100) - (Number(discountAmt) || 0);
    }
    const adjust = t.adjust != null
      ? Number(t.adjust)
      : (t.price != null ? Number(t.price) - base : 0);
    return base + (Number(adjust) || 0) - (Number(discountAmt) || 0);
  }

  function nodeName(code) {
    const hit = OP_NODES.find((n) => n.code === code);
    return hit ? hit.name : code;
  }

  function normalizeNodeCodes(nodes) {
    const set = {};
    (nodes || []).forEach((c) => {
      if (OP_NODE_CODES.indexOf(c) >= 0) set[c] = true;
    });
    return OP_NODE_CODES.filter((c) => set[c]);
  }

  function processCode(nodes) {
    const ordered = normalizeNodeCodes(nodes);
    return ordered.length ? ordered.join("_") : "ALL";
  }

  function processLabel(nodes) {
    const ordered = normalizeNodeCodes(nodes);
    return ordered.length ? ordered.map(nodeName).join("-") : "全部环节";
  }

  function defaultBilling(partial) {
    const p = partial || {};
    const algo = p.algorithm || "全量落档";
    return {
      modeName: p.modeName || "按量计价",
      unitCode: p.unitCode || "TON",
      priceMode: p.priceMode || "单价×数量",
      basePrice: p.basePrice != null ? Number(p.basePrice) : 0,
      tierEnabled: !!p.tierEnabled,
      trigger: "累计计费量",
      resultType: "单价",
      algorithm: algo,
      window: algo === "全量落档" ? "自然月累计" : (CUM_WINDOWS.indexOf(p.window) >= 0 ? p.window : "自然月累计"),
      freeDays: p.priceMode === "免堆+超期" ? (p.freeDays != null ? Number(p.freeDays) : 7) : null,
      tiers: Array.isArray(p.tiers) ? JSON.parse(JSON.stringify(p.tiers)) : [],
      remark: p.remark || "",
    };
  }

  /** 操作过程 + 独立计费模式 */
  function makeProcessMode(nodes, billing) {
    const ordered = normalizeNodeCodes(Array.isArray(nodes) ? nodes : OP_NODE_CODES);
    const use = ordered.length ? ordered : OP_NODE_CODES.slice();
    const bill = defaultBilling(billing);
    return Object.assign({
      code: processCode(use),
      nodes: use,
      label: processLabel(use),
    }, bill);
  }

  function allNodesProcessMode(billing) {
    return makeProcessMode(OP_NODE_CODES.slice(), billing);
  }

  function modeSummary(m) {
    if (!m) return "—";
    const unit = m.unitCode || "";
    const tier = m.tierEnabled ? ((m.algorithm || "") + " · " + ((m.tiers || []).length) + " 档") : "一口价";
    return (m.priceMode || "—") + " · " + (m.basePrice != null ? m.basePrice : 0) + " 元 · " + unit + " · " + tier;
  }

  const DEFAULT_FEES = [
    {
      id: "LOAD_IRON_MONTH",
      name: "模拟 · 铁矿月度阶梯",
      category: "装卸",
      cargoClass: "散货",
      cargoKind: "铁矿",
      cargoType: "散货",
      status: "启用",
      remark: "演示模板：自然月累计 · 全量落档。",
      processModes: [
        makeProcessMode(["船", "场"], {
          modeName: "船-场 · 月度阶梯",
          unitCode: "TON",
          priceMode: "单价×数量",
          basePrice: 12,
          tierEnabled: true,
          algorithm: "全量落档",
          window: "自然月累计",
          tiers: tierPrice([
            { name: "0–3 万吨", min: 0, max: 30000, adjust: 0, discountAmt: 0 },
            { name: "3–8 万吨", min: 30000, max: 80000, adjust: -1.5, discountAmt: 0 },
            { name: "8 万吨以上", min: 80000, max: null, adjust: -3, discountAmt: 0 },
          ], 12),
        }),
      ],
    },
    {
      id: "LOAD_IRON_FULL",
      name: "模拟 · 铁矿全环节累进",
      category: "装卸",
      cargoClass: "散货",
      cargoKind: "铁矿",
      cargoType: "散货",
      status: "启用",
      remark: "演示模板：分段累进 · 三档。",
      processModes: [
        allNodesProcessMode({
          modeName: "全环节 · 按吨阶梯",
          unitCode: "TON",
          priceMode: "单价×数量",
          basePrice: 12,
          tierEnabled: true,
          algorithm: "分段累进",
          window: "自然月累计",
          tiers: tierPrice([
            { name: "基础档", min: 0, max: 50000, adjust: 0, discountAmt: 0 },
            { name: "协议档", min: 50000, max: 100000, adjust: -1, discountAmt: 0 },
            { name: "战略档", min: 100000, max: null, adjust: -2, discountAmt: 0 },
          ], 12),
        }),
      ],
    },
    {
      id: "LOAD_COAL_MONTH",
      name: "模拟 · 煤炭月度阶梯",
      category: "装卸",
      cargoClass: "散货",
      cargoKind: "煤炭",
      cargoType: "散货",
      status: "启用",
      remark: "演示模板：煤炭装卸阶梯。",
      processModes: [
        makeProcessMode(["船", "场"], {
          modeName: "船-场 · 月度阶梯",
          unitCode: "TON",
          priceMode: "单价×数量",
          basePrice: 10,
          tierEnabled: true,
          algorithm: "全量落档",
          window: "自然月累计",
          tiers: tierPrice([
            { name: "0–2 万吨", min: 0, max: 20000, adjust: 0, discountAmt: 0 },
            { name: "2–5 万吨", min: 20000, max: 50000, adjust: -1, discountAmt: 0 },
            { name: "5 万吨以上", min: 50000, max: null, adjust: -2, discountAmt: 0 },
          ], 10),
        }),
      ],
    },
    {
      id: "LOAD_REBAR_MONTH",
      name: "模拟 · 钢筋月度阶梯",
      category: "装卸",
      cargoClass: "件杂货",
      cargoKind: "钢筋",
      cargoType: "件杂货",
      status: "启用",
      remark: "演示模板：钢筋装卸阶梯。",
      processModes: [
        makeProcessMode(["船", "场"], {
          modeName: "船-场 · 月度阶梯",
          unitCode: "TON",
          priceMode: "单价×数量",
          basePrice: 28,
          tierEnabled: true,
          algorithm: "全量落档",
          window: "自然月累计",
          tiers: tierPrice([
            { name: "0–1 万吨", min: 0, max: 10000, adjust: 0, discountAmt: 0 },
            { name: "1–3 万吨", min: 10000, max: 30000, adjust: -2, discountAmt: 0 },
            { name: "3 万吨以上", min: 30000, max: null, adjust: -4, discountAmt: 0 },
          ], 28),
        }),
      ],
    },
    {
      id: "LOAD_STEEL_MONTH",
      name: "模拟 · 钢材月度阶梯",
      category: "装卸",
      cargoClass: "件杂货",
      cargoKind: "钢材",
      cargoType: "件杂货",
      status: "启用",
      remark: "演示模板：钢材装卸阶梯。",
      processModes: [
        makeProcessMode(["船", "场"], {
          modeName: "船-场 · 月度阶梯",
          unitCode: "TON",
          priceMode: "单价×数量",
          basePrice: 30,
          tierEnabled: true,
          algorithm: "分段累进",
          window: "自然月累计",
          tiers: tierPrice([
            { name: "基础档", min: 0, max: 8000, adjust: 0, discountAmt: 0 },
            { name: "协议档", min: 8000, max: 20000, adjust: -2.5, discountAmt: 0 },
            { name: "战略档", min: 20000, max: null, adjust: -5, discountAmt: 0 },
          ], 30),
        }),
      ],
    },
    {
      id: "LOAD_CNTR_MONTH",
      name: "模拟 · 集装箱月度阶梯",
      category: "装卸",
      cargoClass: "集装箱",
      cargoKind: "集装箱",
      cargoType: "集装箱",
      status: "启用",
      remark: "演示模板：集装箱 TEU 阶梯。",
      processModes: [
        makeProcessMode(["船", "场"], {
          modeName: "船-场 · TEU 阶梯",
          unitCode: "TEU",
          priceMode: "单价×数量",
          basePrice: 420,
          tierEnabled: true,
          algorithm: "全量落档",
          window: "自然月累计",
          tiers: tierPrice([
            { name: "0–5 千 TEU", min: 0, max: 5000, adjust: 0, discountAmt: 0 },
            { name: "5–2 万 TEU", min: 5000, max: 20000, adjust: -13, discountAmt: 0 },
            { name: "2 万 TEU 以上", min: 20000, max: null, adjust: -25, discountAmt: 0 },
          ], 420),
        }),
      ],
    },
    {
      id: "LOAD_IRON_SHIP_YARD",
      name: "装卸 · 铁矿 · 船-场（一口价参考）",
      category: "装卸",
      cargoClass: "散货",
      cargoKind: "铁矿",
      cargoType: "散货",
      status: "启用",
      remark: "非阶梯参考模板。",
      processModes: [
        makeProcessMode(["船", "场"], {
          modeName: "船-场 · 按吨",
          unitCode: "TON",
          priceMode: "单价×数量",
          basePrice: 12,
          tierEnabled: false,
          algorithm: "全量落档",
        }),
      ],
    },
    {
      id: "LOAD_REBAR_SHIP_YARD",
      name: "装卸 · 钢筋 · 船-场（一口价参考）",
      category: "装卸",
      cargoClass: "件杂货",
      cargoKind: "钢筋",
      cargoType: "件杂货",
      status: "启用",
      remark: "非阶梯参考模板。",
      processModes: [
        makeProcessMode(["船", "场"], {
          modeName: "船-场 · 按吨",
          unitCode: "TON",
          priceMode: "单价×数量",
          basePrice: 28,
          tierEnabled: false,
          algorithm: "全量落档",
        }),
      ],
    },
    {
      id: "STG_IRON",
      name: "堆存 · 铁矿",
      category: "堆存",
      cargoClass: "散货",
      cargoKind: "铁矿",
      cargoType: "散货",
      status: "启用",
      remark: "堆存按货种配置单一计费模式，不配操作过程。",
      processModes: [],
      modeName: "吨·天超期",
      unitCode: "TON_DAY",
      priceMode: "免堆+超期",
      basePrice: 0.8,
      freeDays: 7,
      tierEnabled: true,
      trigger: "累计计费量",
      resultType: "单价",
      algorithm: "分段累进",
      window: "自然月累计",
      tiers: tierPrice([
        { name: "超期 1–7 天", min: 0, max: 7, adjust: 0, discountAmt: 0 },
        { name: "超期 8–30 天", min: 7, max: 30, adjust: 0.4, discountAmt: 0 },
        { name: "超期 31 天以上", min: 30, max: null, adjust: 1.2, discountAmt: 0 },
      ], 0.8),
    },
    {
      id: "STG_CNTR",
      name: "堆存 · 集装箱",
      category: "堆存",
      cargoClass: "集装箱",
      cargoKind: "集装箱",
      cargoType: "集装箱",
      status: "启用",
      remark: "集装箱堆存按 TEU·天。",
      processModes: [],
      modeName: "TEU·天超期",
      unitCode: "TEU_DAY",
      priceMode: "免堆+超期",
      basePrice: 6,
      freeDays: 7,
      tierEnabled: true,
      trigger: "累计计费量",
      resultType: "单价",
      algorithm: "分段累进",
      window: "自然月累计",
      tiers: tierPrice([
        { name: "超期 1–7 天", min: 0, max: 7, adjust: 0, discountAmt: 0 },
        { name: "超期 8–30 天", min: 7, max: 30, adjust: 3, discountAmt: 0 },
        { name: "超期 31 天以上", min: 30, max: null, adjust: 9, discountAmt: 0 },
      ], 6),
    },
    {
      id: "FEE_WEIGH",
      name: "过磅费 · 按车次",
      category: "过磅",
      cargoClass: "散货",
      cargoKind: "通用",
      cargoType: "通用",
      status: "启用",
      remark: "过磅本期不细化货种与过程。",
      processModes: [],
      modeName: "按车次",
      unitCode: "TRIP",
      priceMode: "单价×数量",
      basePrice: 25,
      tierEnabled: false,
      algorithm: "全量落档",
      window: "自然月累计",
      tiers: [],
    },
    {
      id: "MISC_LIGHTER",
      name: "杂项作业 · 过驳",
      category: "杂项作业",
      cargoClass: "散货",
      cargoKind: "铁矿",
      cargoType: "散货",
      status: "启用",
      remark: "杂项本期不配操作过程。",
      processModes: [],
      modeName: "过驳作业",
      unitCode: "TON",
      priceMode: "单价×数量",
      basePrice: 15,
      tierEnabled: false,
      algorithm: "全量落档",
      window: "自然月累计",
      tiers: [],
    },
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

  function calcProgressive(qty, tiers, resultType, basePrice) {
    const sorted = normalizeTier(tiers, basePrice).slice().sort((a, b) => a.min - b.min);
    if (!sorted.length) {
      return { amount: qty * basePrice, detail: [{ qty, price: basePrice, adjust: 0, discountAmt: 0, amount: qty * basePrice }] };
    }
    let remain = qty;
    let cursor = 0;
    const detail = [];
    for (let i = 0; i < sorted.length; i++) {
      const t = sorted[i];
      const upper = t.max == null ? Infinity : t.max;
      const span = Math.max(0, Math.min(remain, upper - Math.max(cursor, t.min)));
      if (span <= 0) continue;
      const price = effectiveTierPrice(basePrice, t);
      detail.push({
        level: t.level, name: t.name, qty: span, price,
        adjust: t.adjust, discountAmt: t.discountAmt,
        amount: span * price,
      });
      remain -= span;
      cursor = upper;
      if (remain <= 0) break;
    }
    if (remain > 0 && sorted.length) {
      const t = sorted[sorted.length - 1];
      const price = effectiveTierPrice(basePrice, t);
      detail.push({
        level: t.level, name: t.name + "（余量）", qty: remain, price,
        adjust: t.adjust, discountAmt: t.discountAmt,
        amount: remain * price,
      });
    }
    return { amount: detail.reduce((s, d) => s + d.amount, 0), detail };
  }

  function calcFullBand(qty, tiers, resultType, basePrice) {
    const sorted = normalizeTier(tiers, basePrice).slice().sort((a, b) => a.min - b.min);
    let hit = sorted[0] || null;
    for (const t of sorted) {
      if (qty >= t.min && (t.max == null || qty <= t.max)) hit = t;
    }
    if (!hit) {
      return { amount: qty * basePrice, detail: [{ qty, price: basePrice, adjust: 0, discountAmt: 0, amount: qty * basePrice }] };
    }
    const price = effectiveTierPrice(basePrice, hit);
    return {
      amount: qty * price,
      detail: [{
        level: hit.level, name: hit.name, qty, price,
        adjust: hit.adjust, discountAmt: hit.discountAmt,
        amount: qty * price,
      }],
    };
  }

  function uid() {
    return "CF_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function cargoClassOf(kindName) {
    if (kindName === "通用") return "通用";
    const hit = read(CARGO_KEY, DEFAULT_CARGOS).find((c) => c.name === kindName);
    return hit ? hit.cargoClass : "散货";
  }

  function syncModuleFromFirstProcess(f) {
    const first = (f.processModes || [])[0];
    if (!first) return f;
    f.modeName = first.modeName;
    f.unitCode = first.unitCode;
    f.priceMode = first.priceMode;
    f.basePrice = first.basePrice;
    f.tierEnabled = first.tierEnabled;
    f.algorithm = first.algorithm;
    f.window = first.window;
    f.freeDays = first.freeDays;
    f.tiers = first.tiers || [];
    return f;
  }

  function normalizeFee(f) {
    f.trigger = "累计计费量";
    f.resultType = "单价";
    if (FEE_CATEGORIES.indexOf(f.category) < 0) f.category = "装卸";
    if (!f.cargoKind) {
      if (f.cargoType === "散货") f.cargoKind = "铁矿";
      else if (f.cargoType === "件杂货") f.cargoKind = "钢筋";
      else if (f.cargoType === "集装箱") f.cargoKind = "集装箱";
      else f.cargoKind = f.cargoType || "通用";
    }
    if (!f.cargoClass) f.cargoClass = f.cargoKind === "通用" ? "通用" : cargoClassOf(f.cargoKind);
    f.cargoType = f.cargoClass;

    if (!Array.isArray(f.processModes)) f.processModes = [];
    // 旧 processPrices → processModes
    if (!f.processModes.length && Array.isArray(f.processPrices) && f.processPrices.length) {
      f.processModes = f.processPrices.map((p) => makeProcessMode(p.nodes || OP_NODE_CODES, {
        modeName: (p.label || "过程") + " · 计价",
        unitCode: f.unitCode || "TON",
        priceMode: f.priceMode || "单价×数量",
        basePrice: p.price != null ? p.price : f.basePrice,
        tierEnabled: !!f.tierEnabled,
        algorithm: f.algorithm || "全量落档",
        window: f.window,
        freeDays: f.freeDays,
        tiers: f.tiers || [],
      }));
    }
    f.processModes = f.processModes.map((m) => makeProcessMode(m.nodes || [], m));

    if (f.category === "装卸" && !f.processModes.length) {
      f.processModes = [allNodesProcessMode({
        modeName: "全环节",
        unitCode: f.unitCode || "TON",
        priceMode: f.priceMode || "单价×数量",
        basePrice: f.basePrice || 0,
        tierEnabled: !!f.tierEnabled,
        algorithm: f.algorithm || "全量落档",
        window: f.window,
        tiers: f.tiers || [],
      })];
    }
    // 一模板仅保留一个操作过程
    if (f.category === "装卸" && f.processModes.length > 1) {
      f.processModes = [f.processModes[0]];
    }

    if (f.category === "装卸") syncModuleFromFirstProcess(f);
    else {
      f.algorithm = f.algorithm || "全量落档";
      if (f.algorithm === "全量落档") f.window = "自然月累计";
      else if (CUM_WINDOWS.indexOf(f.window) < 0) f.window = "自然月累计";
      f.priceMode = f.priceMode || "单价×数量";
      f.unitCode = f.unitCode || "TON";
      f.basePrice = f.basePrice != null ? f.basePrice : 0;
      if (!Array.isArray(f.tiers)) f.tiers = [];
      f.tiers = normalizeTier(f.tiers, f.basePrice);
    }
    (f.processModes || []).forEach((p) => {
      p.tiers = normalizeTier(p.tiers || [], p.basePrice);
    });
    if (f.category === "装卸" && Array.isArray(f.tiers)) {
      f.tiers = normalizeTier(f.tiers, f.basePrice);
    }
    return f;
  }

  function processSummary(f) {
    const list = f.processModes || [];
    if (f.category !== "装卸") return "—";
    if (!list.length) return "未配过程";
    return list[0].label + "（" + (list[0].priceMode || "") + " " + list[0].basePrice + "）";
  }

  function findProcessMode(module, code) {
    return ((module && module.processModes) || []).find((p) => p.code === code) || null;
  }

  global.BMSFeeConfig = {
    FEE_CATEGORIES,
    CARGO_CLASSES,
    CUM_WINDOWS,
    PRICE_MODES,
    OP_NODES,
    OP_NODE_CODES,
    COMMON_PROCESS_SPECS,
    nodeName,
    normalizeNodeCodes,
    processCode,
    processLabel,
    defaultBilling,
    makeProcessMode,
    allNodesProcessMode,
    modeSummary,
    processSummary,
    findProcessMode,
    tierPrice,
    normalizeTier,
    resolveDiscountRatio,
    effectiveTierPrice,
    // 兼容旧调用
    makeProcess(nodes, price) {
      return makeProcessMode(nodes, { basePrice: price });
    },
    allNodesProcess(price) {
      return allNodesProcessMode({ basePrice: price });
    },
    getUnits() { return read(UNIT_KEY, DEFAULT_UNITS); },
    saveUnits(list) { write(UNIT_KEY, list); },
    resetUnits() { write(UNIT_KEY, DEFAULT_UNITS); return this.getUnits(); },
    getCargos() { return read(CARGO_KEY, DEFAULT_CARGOS); },
    saveCargos(list) { write(CARGO_KEY, list); },
    resetCargos() { write(CARGO_KEY, DEFAULT_CARGOS); return this.getCargos(); },
    enabledCargos() { return this.getCargos().filter((c) => c.status === "启用"); },
    cargosByClass(cargoClass) {
      return this.enabledCargos().filter((c) => c.cargoClass === cargoClass);
    },
    getFees() { return read(FEE_KEY, DEFAULT_FEES).map(normalizeFee); },
    saveFees(list) { write(FEE_KEY, list); },
    resetFees() { write(FEE_KEY, DEFAULT_FEES); return this.getFees(); },
    enabledFees() { return this.getFees().filter((f) => f.status === "启用"); },
    unitName(code) {
      const u = this.getUnits().find((x) => x.code === code);
      return u ? u.name : code;
    },
    feesForCargo(cargoKind, category) {
      return this.enabledFees().filter((f) => {
        if (category && f.category !== category) return false;
        return (f.cargoKind || "") === cargoKind;
      });
    },
    cloneForContract(template, opts) {
      const src = typeof template === "string" ? this.getFees().find((f) => f.id === template) : template;
      if (!src) return null;
      const copy = JSON.parse(JSON.stringify(src));
      copy.sourceId = src.id;
      copy.instanceId = uid();
      const proc = opts && opts.processCode ? findProcessMode(src, opts.processCode) : null;
      if (proc) {
        Object.assign(copy, defaultBilling(proc), {
          processCode: proc.code,
          processLabel: proc.label,
          processNodes: proc.nodes.slice(),
          modeName: proc.modeName,
        });
        copy.refLabel = (src.cargoKind || "") + " · " + proc.label;
      } else if (src.category !== "装卸") {
        copy.processCode = "";
        copy.processLabel = "";
        copy.processNodes = [];
        copy.refLabel = (src.cargoKind || "") + " · " + (src.modeName || src.name);
      } else {
        const first = (src.processModes || [])[0];
        if (first) {
          Object.assign(copy, defaultBilling(first), {
            processCode: first.code,
            processLabel: first.label,
            processNodes: first.nodes.slice(),
          });
          copy.refLabel = (src.cargoKind || "") + " · " + first.label;
        }
      }
      copy.cargoClass = src.cargoClass;
      copy.cargoKind = src.cargoKind;
      copy.cargoType = src.cargoKind;
      copy.edited = false;
      return copy;
    },
    calcFee(module, qty, opts) {
      let m = module;
      if (opts && opts.processCode && module && module.processModes) {
        const hit = findProcessMode(module, opts.processCode);
        if (hit) m = hit;
      }
      const thisQty = Number(qty) || 0;
      const cumQty = opts && opts.cumQty != null ? Number(opts.cumQty) : thisQty;
      const base = m.basePrice || 0;
      if (m.priceMode === "固定包干" && (!m.tierEnabled || !(m.tiers || []).length)) {
        const amount = base * (thisQty || 1);
        return { amount, unitPrice: base, detail: [{ qty: thisQty || 1, price: base, discount: 100, amount }] };
      }
      if (!m.tierEnabled || !(m.tiers || []).length) {
        const amount = thisQty * base;
        return { amount, unitPrice: base, detail: [{ qty: thisQty, price: base, discount: 100, amount }] };
      }
      if (m.algorithm === "分段累进") {
        const full = calcProgressive(cumQty, m.tiers, m.resultType || "单价", base);
        const unitPrice = cumQty > 0 ? full.amount / cumQty : base;
        return { amount: thisQty * unitPrice, unitPrice, detail: full.detail, cumQty };
      }
      const full = calcFullBand(cumQty, m.tiers, m.resultType || "单价", base);
      const unitPrice = cumQty > 0 ? full.amount / cumQty : base;
      return { amount: thisQty * unitPrice, unitPrice, detail: full.detail, cumQty };
    },
  };
})(window);
