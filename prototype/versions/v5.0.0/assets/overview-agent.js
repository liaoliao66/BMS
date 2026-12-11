/**
 * v5.0.0 经营智能机器人（经营总览）
 * 对齐 TOS 效率智能机器人：枚举问句匹配 · 期间筛选上下文 · 快捷/我的快捷 · 全屏
 * 维度：作业量 / 营收财务 / 回款催收；未命中拒答。
 */
(function (global) {
  var STORAGE_KEY = 'bms_overview_agent_shortcuts_v5';

  var DEMO_CUSTOMERS = ['中粮储运', '中谷物流', '远洋货运', '中远散运', '港联贸易', '港机粮贸', '粮港代理', '海河储运'];
  var DEMO_CARGO = ['粮食', '煤炭', '铁矿石', '钢材', '木片', '散货', '件杂货', '集装箱'];
  var DEMO_GROUPS = ['散货潜力', '船东重点', '战略钢厂', '未分组'];

  var PAGE_PRESETS = {
    volume: [
      { label: '期间吞吐量', q: '按当前筛选给出期间吞吐量', typeId: 'VOL_TOTAL' },
      { label: '散货多少万吨', q: '本期间散货一共多少万吨', typeId: 'VOL_LOOSE' },
      { label: '货种作业量 Top5', q: '货种作业量 Top5', typeId: 'VOL_CARGO_TOPN' },
      { label: '客户作业量 Top5', q: '客户作业量 Top5', typeId: 'VOL_CUST_TOPN' },
      { label: '指定客户作业量', q: '中粮储运作业量多少', typeId: 'VOL_CUST_ONE' },
      { label: '粮食作业量', q: '粮食一共多少万吨', typeId: 'VOL_CARGO_ONE' },
      { label: '货类结构占比', q: '货类总量占比是多少', typeId: 'VOL_STRUCT' },
      { label: '同比环比', q: '吞吐量同比环比怎样', typeId: 'VOL_YOY_MOM' },
      { label: '开累吞吐量', q: '开累吞吐量是多少', typeId: 'BASE_VOL' },
      { label: '解读吞吐量趋势', q: '解读吞吐量趋势图', typeId: 'VOL_TREND_READ' }
    ],
    finance: [
      { label: '期间营收', q: '按当前筛选给出期间营收', typeId: 'FIN_REV' },
      { label: '开票与回款', q: '期间开票和回款各多少', typeId: 'FIN_INV_PAID' },
      { label: '客户营收 Top5', q: '客户营收 Top5', typeId: 'FIN_CUST_TOPN' },
      { label: '货种营收 Top5', q: '货种营收 Top5', typeId: 'FIN_CARGO_TOPN' },
      { label: '指定客户营收', q: '中谷物流营收多少', typeId: 'FIN_CUST_ONE' },
      { label: '回款率', q: '开累回款率多少', typeId: 'FIN_PAID_RATE' },
      { label: '货类营收结构', q: '货类营收占比是多少', typeId: 'FIN_STRUCT' },
      { label: '开累营收', q: '开累营收是多少', typeId: 'BASE_REV' },
      { label: '解读营收趋势', q: '解读营收趋势图', typeId: 'FIN_TREND_READ' },
      { label: '进出口营收', q: '进口出口营收各多少', typeId: 'FIN_IE' }
    ],
    recv: [
      { label: '应收总额', q: '应收总额是多少', typeId: 'RECV_TOTAL' },
      { label: '超期应收', q: '超期应收多少', typeId: 'RECV_OVERDUE' },
      { label: '客户应收 Top5', q: '客户应收压力 Top5', typeId: 'RECV_CUST_TOPN' },
      { label: '指定客户应收', q: '中谷物流欠款多少', typeId: 'RECV_CUST_ONE' },
      { label: '超期客户名单', q: '超期客户有哪些', typeId: 'RECV_OVERDUE_LIST' },
      { label: '账龄分布', q: '应收账龄分布怎样', typeId: 'RECV_AGING' },
      { label: '催收优先级', q: '本周最该催谁回款', typeId: 'RECV_URGE' },
      { label: '分组应收压力', q: '各分组应收压力对比', typeId: 'RECV_GROUP' },
      { label: '解读回款重点', q: '解读回款重点关注', typeId: 'RECV_FOCUS_READ' },
      { label: '待回款合计', q: '待回款合计多少', typeId: 'RECV_REMAINING' }
    ]
  };

  function T(pages, name, patterns, extra) {
    var o = { pages: pages, name: name, patterns: patterns || [], specificity: 0 };
    if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }

  var TYPE_DEFS = {
    VOL_TOTAL: T(['volume'], '期间吞吐量', [/期间吞吐量/, /按当前筛选给出期间吞吐/, /吞吐量多少/, /吞吐汇总/]),
    VOL_LOOSE: T(['volume'], '散货作业量', [/散货一共/, /散货多少/], { specificity: 1 }),
    VOL_PIECE: T(['volume'], '件杂货作业量', [/件杂货一共/, /件杂.*多少/], { specificity: 1 }),
    VOL_CARGO_TOPN: T(['volume'], '货种作业量 TopN', [/货种作业量\s*Top/, /货种排行/, /谁货种多/]),
    VOL_CUST_TOPN: T(['volume'], '客户作业量 TopN', [/客户作业量\s*Top/, /客户.*作业量排名/, /谁干得多/]),
    VOL_CUST_ONE: T(['volume'], '指定客户作业量', [/作业量多少/, /干了多少/], { needCustomer: true, specificity: 2 }),
    VOL_CARGO_ONE: T(['volume'], '指定货种作业量', [/一共多少万吨/, /作业量多少/], { needCargo: true, specificity: 2 }),
    VOL_STRUCT: T(['volume'], '货类总量占比', [/货类总量占比/, /货类结构/]),
    VOL_YOY_MOM: T(['volume'], '吞吐量同比环比', [/同比环比/, /同比.*环比/]),
    VOL_TREND_READ: T(['volume'], '解读吞吐量趋势', [/解读.*吞吐.*趋势/, /吞吐量趋势图/]),
    BASE_VOL: T(['volume'], '开累吞吐量', [/开累吞吐量/, /底盘.*吞吐/]),

    FIN_REV: T(['finance'], '期间营收', [/期间营收/, /按当前筛选给出期间营收/, /营收多少/]),
    FIN_INV_PAID: T(['finance'], '期间开票与回款', [/开票和回款/, /开票.*回款各/]),
    FIN_CUST_TOPN: T(['finance'], '客户营收 TopN', [/客户营收\s*Top/, /客户营收排行/]),
    FIN_CARGO_TOPN: T(['finance'], '货种营收 TopN', [/货种营收\s*Top/, /货种营收排行/]),
    FIN_CUST_ONE: T(['finance'], '指定客户营收', [/营收多少/], { needCustomer: true, specificity: 2 }),
    FIN_PAID_RATE: T(['finance'], '开累回款率', [/回款率/, /开累回款/]),
    FIN_STRUCT: T(['finance'], '货类营收占比', [/货类营收占比/, /营收结构/]),
    FIN_TREND_READ: T(['finance'], '解读营收趋势', [/解读.*营收.*趋势/, /营收趋势图/]),
    FIN_IE: T(['finance'], '进出口营收', [/进口出口营收/, /进出口营收/]),
    BASE_REV: T(['finance'], '开累营收', [/开累营收/, /底盘.*营收/]),

    RECV_TOTAL: T(['recv'], '应收总额', [/应收总额/, /应收多少/]),
    RECV_OVERDUE: T(['recv'], '超期应收', [/超期应收/, /逾期应收/]),
    RECV_CUST_TOPN: T(['recv'], '客户应收 TopN', [/客户应收.*Top/, /应收压力\s*Top/, /谁欠得多/]),
    RECV_CUST_ONE: T(['recv'], '指定客户应收', [/欠款多少/, /应收多少/, /欠多少/], { needCustomer: true, specificity: 2 }),
    RECV_OVERDUE_LIST: T(['recv'], '超期客户名单', [/超期客户/, /逾期客户/]),
    RECV_AGING: T(['recv'], '应收账龄分布', [/账龄分布/, /账龄/]),
    RECV_URGE: T(['recv'], '催收优先级', [/最该催/, /催谁回款/, /催收优先/]),
    RECV_GROUP: T(['recv'], '分组应收压力', [/分组应收/, /各分组应收/]),
    RECV_FOCUS_READ: T(['recv'], '解读回款重点', [/解读回款重点/, /回款重点关注/]),
    RECV_REMAINING: T(['recv'], '待回款合计', [/待回款合计/, /待回款多少/])
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function getPageCfg() { return global.OverviewAgentPage || {}; }
  function ctxLine(ctx) {
    return Object.keys(ctx || {}).map(function (k) { return k + '=' + ctx[k]; }).join('；') || '无';
  }
  function hashNum(str, min, max) {
    var h = 0, s = String(str || '');
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i);
    return min + (Math.abs(h) % (max - min + 1));
  }
  function extractTopN(q) {
    var m = q.match(/Top\s*(\d+)/i) || q.match(/前\s*(\d+)/);
    return m ? Math.min(20, Math.max(1, parseInt(m[1], 10))) : 5;
  }
  function extractCustomer(q) {
    for (var i = 0; i < DEMO_CUSTOMERS.length; i++) if (q.indexOf(DEMO_CUSTOMERS[i]) >= 0) return DEMO_CUSTOMERS[i];
    return '';
  }
  function extractCargo(q) {
    for (var i = 0; i < DEMO_CARGO.length; i++) if (q.indexOf(DEMO_CARGO[i]) >= 0) return DEMO_CARGO[i];
    return '';
  }
  function extractGroup(q) {
    for (var i = 0; i < DEMO_GROUPS.length; i++) if (q.indexOf(DEMO_GROUPS[i]) >= 0) return DEMO_GROUPS[i];
    return '';
  }
  function entsOf(q) {
    return { customer: extractCustomer(q), cargo: extractCargo(q), group: extractGroup(q) };
  }

  function resolveDomain(q, e) {
    if (/应收|超期|欠款|催收|账龄|待回款|回款重点/.test(q)) return 'recv';
    if (/营收|开票|回款率|进出口营收|货类营收/.test(q) && !/作业量|吞吐/.test(q)) return 'finance';
    if (e.customer && /欠|应收/.test(q)) return 'recv';
    if (e.customer && /营收/.test(q)) return 'finance';
    if (/吞吐|作业量|货种排行|散货|件杂|趋势图/.test(q)) return 'volume';
    if (global.__ovAskPresetTab && PAGE_PRESETS[global.__ovAskPresetTab]) return global.__ovAskPresetTab;
    return 'volume';
  }

  function matchType(q) {
    var e = entsOf(q);
    var domain = resolveDomain(q, e);
    var scores = [];
    Object.keys(TYPE_DEFS).forEach(function (id) {
      var def = TYPE_DEFS[id];
      var hit = 0;
      (def.patterns || []).forEach(function (re) { if (re.test(q)) hit += 1; });
      if (!hit && def.needCustomer && e.customer) {
        if (/作业量|干了/.test(q) && def.pages.indexOf('volume') >= 0) hit = 1;
        if (/营收/.test(q) && def.pages.indexOf('finance') >= 0) hit = 1;
        if (/欠|应收/.test(q) && def.pages.indexOf('recv') >= 0) hit = 1;
      }
      if (!hit && def.needCargo && e.cargo && /万吨|作业量|一共/.test(q)) hit = 1;
      if (!hit) return;
      var bonus = (def.specificity || 0) * 10;
      if (def.needCustomer && e.customer) bonus += 5;
      if (def.needCargo && e.cargo) bonus += 5;
      if (def.pages && def.pages.indexOf(domain) >= 0) bonus += 3;
      scores.push({ id: id, def: def, score: hit * 10 + bonus });
    });
    if (!scores.length) return null;
    scores.sort(function (a, b) { return b.score - a.score; });
    return scores[0];
  }

  function head(title, typeId, line) {
    return '<div class="font-medium mb-1">' + esc(title) + '</div>' +
      '<div class="text-xs text-slate-500 mb-2">类型 ' + esc(typeId) + ' · 页面筛选：' + esc(line) + '</div>';
  }
  function moneyAns(title, typeId, line, label, val, unit) {
    return head(title, typeId, line) +
      '<div class="text-2xl font-semibold text-teal-800 mt-1">' + Number(val).toLocaleString() +
      ' <span class="text-sm font-normal">' + esc(unit || '万元') + '</span></div>' +
      '<p class="text-xs text-slate-500 mt-2">' + esc(label || '口径随页面期间筛选 · 原型示意') + '</p>';
  }
  function rankAnswer(title, typeId, line, items) {
    var rows = items.map(function (it, i) {
      return '<li>' + (i + 1) + '. ' + esc(it.name) + ' · ' + esc(it.value) + '</li>';
    }).join('');
    return head(title, typeId, line) + '<ol class="list-none space-y-1">' + rows + '</ol>';
  }
  function missingHtml(typeId, title, missing) {
    return '<div class="font-medium mb-1">需要补充参数</div>' +
      '<div class="text-xs text-slate-500 mb-2">类型：' + esc(typeId) + ' · ' + esc(title) + '</div>' +
      '<p>请补充：<strong>' + esc(missing.join('、')) + '</strong>。</p>' +
      '<p class="text-xs text-slate-500 mt-2">示例：「中粮储运作业量多少」「中谷物流欠款多少」「粮食一共多少万吨」。</p>';
  }
  function rejectHtml() {
    return '<div class="font-medium mb-1">暂未识别该问法</div>' +
      '<p class="text-sm text-slate-600">当前为枚举匹配原型，请使用快捷问句，或换用已支持问法。</p>' +
      '<p class="text-xs text-slate-500 mt-2">示例：期间吞吐量；客户营收 Top5；超期应收多少；本周最该催谁回款。</p>';
  }

  function snapFromPage() {
    var cfg = getPageCfg();
    if (typeof cfg.getSnapshot === 'function') {
      try { return cfg.getSnapshot() || {}; } catch (e) { return {}; }
    }
    return {};
  }
  function ctxFromPage() {
    var cfg = getPageCfg();
    if (typeof cfg.getContext === 'function') {
      try { return cfg.getContext() || {}; } catch (e) { return {}; }
    }
    return { 页面: '经营总览', 期间: '本年' };
  }

  function answerType(typeId, q, ctx, snap) {
    var line = ctxLine(ctx);
    var def = TYPE_DEFS[typeId] || {};
    var title = def.name || typeId;
    var e = entsOf(q);
    var topN = extractTopN(q);
    var period = (ctx && ctx['期间']) || '本年';
    var s = snap || {};

    if (def.needCustomer && !e.customer) return missingHtml(typeId, title, ['客户名称']);
    if (def.needCargo && !e.cargo) return missingHtml(typeId, title, ['货种']);

    var volScale = period === '本月' ? 0.12 : (period === '本季' ? 0.35 : 1);
    var revScale = volScale;

    if (typeId === 'VOL_TOTAL') {
      var ton = s.periodTon != null ? s.periodTon : Math.round(541 * volScale);
      return moneyAns(title, typeId, line, '散货+件杂 · 不含箱 · 期间', ton, '万吨');
    }
    if (typeId === 'VOL_LOOSE') {
      return moneyAns(title, typeId, line, '散货（含粮食）· 期间', s.periodLoose != null ? s.periodLoose : Math.round(486 * volScale), '万吨');
    }
    if (typeId === 'VOL_PIECE') {
      return moneyAns(title, typeId, line, '件杂货 · 期间', s.periodPiece != null ? s.periodPiece : Math.round(55 * volScale), '万吨');
    }
    if (typeId === 'BASE_VOL') {
      return moneyAns(title, typeId, line, '开累底盘 · 不受期间筛选', s.baseTon != null ? s.baseTon : 2076, '万吨');
    }
    if (typeId === 'VOL_YOY_MOM') {
      return head(title, typeId, line) +
        '<ul class="list-disc pl-4 space-y-1 text-sm">' +
        '<li>同比：' + esc((s.totalYoY || '同比 +5.6%')) + '</li>' +
        '<li>环比：' + esc((s.totalMoM || '环比 +1.2%')) + '</li>' +
        '</ul><p class="text-xs text-slate-500 mt-2">随页面期间切换；集装箱本期不纳入吞吐汇总。</p>';
    }
    if (typeId === 'VOL_STRUCT') {
      return head(title, typeId, line) +
        '<ul class="list-disc pl-4 space-y-1">' +
        '<li>散货：约 90%</li><li>件杂货：约 10%</li><li>集装箱：0%（本期不纳入）</li>' +
        '</ul>';
    }
    if (typeId === 'VOL_TREND_READ') {
      return head(title, typeId, line) +
        '<p class="text-sm leading-relaxed">期间内吞吐量整体<strong>稳中略升</strong>，粮食散货为主力；件杂货波动相对较小。集装箱维度保留但本期为 0、不纳入汇总。建议关注旺季月份峰值与货种结构变化。</p>' +
        '<p class="text-xs text-slate-500 mt-2">⚠️ 辅助解读，不构成考核依据。</p>';
    }
    if (typeId === 'VOL_CARGO_TOPN') {
      var cargos = [
        { name: '粮食', value: Math.round(312 * volScale) + ' 万吨' },
        { name: '煤炭', value: Math.round(68 * volScale) + ' 万吨' },
        { name: '铁矿石', value: Math.round(42 * volScale) + ' 万吨' },
        { name: '钢材', value: Math.round(38 * volScale) + ' 万吨' },
        { name: '木片', value: Math.round(28 * volScale) + ' 万吨' }
      ].slice(0, topN);
      return rankAnswer(title, typeId, line, cargos);
    }
    if (typeId === 'VOL_CUST_TOPN') {
      var custs = [
        { name: '中粮储运', value: Math.round(186 * volScale) + ' 万吨' },
        { name: '中谷物流', value: Math.round(98 * volScale) + ' 万吨' },
        { name: '远洋货运', value: Math.round(62 * volScale) + ' 万吨' },
        { name: '中远散运', value: Math.round(55 * volScale) + ' 万吨' },
        { name: '港联贸易', value: Math.round(38 * volScale) + ' 万吨' }
      ].slice(0, topN);
      return rankAnswer(title, typeId, line, custs);
    }
    if (typeId === 'VOL_CUST_ONE') {
      var v = hashNum(e.customer + period, 12, 200);
      return moneyAns(title, typeId, line, '客户=' + e.customer + ' · 期间作业量（示意）', v, '万吨');
    }
    if (typeId === 'VOL_CARGO_ONE') {
      var cv = e.cargo === '粮食' ? Math.round(312 * volScale) : hashNum(e.cargo + period, 8, 120);
      return moneyAns(title, typeId, line, '货种=' + e.cargo + ' · 期间', cv, '万吨');
    }

    if (typeId === 'FIN_REV') {
      return moneyAns(title, typeId, line, '已确认结算 · 期间', s.periodRev != null ? s.periodRev : Math.round(986 * revScale), '万元');
    }
    if (typeId === 'FIN_INV_PAID') {
      var inv = s.periodInvoice != null ? s.periodInvoice : Math.round(520 * revScale);
      var paid = s.periodPaid != null ? s.periodPaid : Math.round(410 * revScale);
      return head(title, typeId, line) +
        '<ul class="space-y-1 text-sm">' +
        '<li>开票：<strong class="text-teal-800">' + inv.toLocaleString() + '</strong> 万元</li>' +
        '<li>回款：<strong class="text-teal-800">' + paid.toLocaleString() + '</strong> 万元</li>' +
        '</ul>';
    }
    if (typeId === 'BASE_REV') {
      return moneyAns(title, typeId, line, '开累底盘 · 已确认结算', s.baseRev != null ? s.baseRev : 4120, '万元');
    }
    if (typeId === 'FIN_PAID_RATE') {
      var baseRev = s.baseRev != null ? s.baseRev : 4120;
      var basePaid = s.basePaid != null ? s.basePaid : 2145;
      var rate = baseRev ? Math.round(basePaid / baseRev * 100) : 0;
      return head(title, typeId, line) +
        '<div class="text-2xl font-semibold text-teal-800">' + rate + '%</div>' +
        '<p class="text-xs text-slate-500 mt-2">开累回款 ÷ 开累营收 · 回款 ' + basePaid.toLocaleString() + ' / 营收 ' + baseRev.toLocaleString() + ' 万</p>';
    }
    if (typeId === 'FIN_STRUCT') {
      return head(title, typeId, line) +
        '<ul class="list-disc pl-4 space-y-1"><li>粮食：49%</li><li>煤炭：13%</li><li>铁矿石：10%</li><li>钢材：9%</li><li>其他：19%</li></ul>';
    }
    if (typeId === 'FIN_IE') {
      return head(title, typeId, line) +
        '<ul class="space-y-1 text-sm"><li>进口营收占比：<strong>72%</strong></li><li>出口营收占比：<strong>28%</strong></li></ul>' +
        '<p class="text-xs text-slate-500 mt-2">粮食港特征示意。</p>';
    }
    if (typeId === 'FIN_TREND_READ') {
      return head(title, typeId, line) +
        '<p class="text-sm leading-relaxed">期间营收与开票节奏基本匹配，回款进度略滞后于开票；应收仍集中在少数大客户。建议对照「回款重点关注」跟进超期。</p>' +
        '<p class="text-xs text-slate-500 mt-2">⚠️ 辅助解读，不构成考核依据。</p>';
    }
    if (typeId === 'FIN_CUST_TOPN') {
      return rankAnswer(title, typeId, line, [
        { name: '中粮储运', value: Math.round(312 * revScale) + ' 万' },
        { name: '中谷物流', value: Math.round(168 * revScale) + ' 万' },
        { name: '远洋货运', value: Math.round(142 * revScale) + ' 万' },
        { name: '中远散运', value: Math.round(96 * revScale) + ' 万' },
        { name: '港联贸易', value: Math.round(88 * revScale) + ' 万' }
      ].slice(0, topN));
    }
    if (typeId === 'FIN_CARGO_TOPN') {
      return rankAnswer(title, typeId, line, [
        { name: '粮食', value: Math.round(486 * revScale) + ' 万' },
        { name: '煤炭', value: Math.round(128 * revScale) + ' 万' },
        { name: '铁矿石', value: Math.round(98 * revScale) + ' 万' },
        { name: '钢材', value: Math.round(88 * revScale) + ' 万' },
        { name: '木片', value: Math.round(62 * revScale) + ' 万' }
      ].slice(0, topN));
    }
    if (typeId === 'FIN_CUST_ONE') {
      return moneyAns(title, typeId, line, '客户=' + e.customer + ' · 期间营收（示意）', hashNum(e.customer + 'rev' + period, 40, 350), '万元');
    }

    if (typeId === 'RECV_TOTAL' || typeId === 'RECV_REMAINING') {
      return moneyAns(title, typeId, line, '结算 − 回款 · 开累', s.baseRecv != null ? s.baseRecv : 1975, '万元');
    }
    if (typeId === 'RECV_OVERDUE') {
      return moneyAns(title, typeId, line, '合同应付日已过 · 开累', s.overdue != null ? s.overdue : 1185, '万元');
    }
    if (typeId === 'RECV_AGING') {
      return head(title, typeId, line) +
        '<ul class="list-disc pl-4 space-y-1 text-sm">' +
        '<li>0–30 天：约 18%</li><li>31–60 天：约 28%</li><li>61–90 天：约 22%</li><li>90 天以上：约 32%</li>' +
        '</ul>';
    }
    if (typeId === 'RECV_CUST_TOPN') {
      return rankAnswer(title, typeId, line, [
        { name: '中谷物流', value: '340 万' },
        { name: '远洋货运', value: '310 万' },
        { name: '中粮储运', value: '260 万' },
        { name: '港机粮贸', value: '220 万' },
        { name: '港联贸易', value: '130 万' }
      ].slice(0, topN));
    }
    if (typeId === 'RECV_CUST_ONE') {
      var recvMap = { '中谷物流': 340, '远洋货运': 310, '中粮储运': 260, '港机粮贸': 220, '港联贸易': 130 };
      var rv = recvMap[e.customer] != null ? recvMap[e.customer] : hashNum(e.customer + 'recv', 20, 200);
      return moneyAns(title, typeId, line, '客户=' + e.customer + ' · 应收=结算−回款', rv, '万元');
    }
    if (typeId === 'RECV_OVERDUE_LIST') {
      return rankAnswer(title, typeId, line, [
        { name: '中谷物流', value: '超期 42 天 · 340 万' },
        { name: '远洋货运', value: '超期 56 天 · 310 万' },
        { name: '港机粮贸', value: '超期 148 天 · 220 万' },
        { name: '中粮储运', value: '超期 57 天 · 180 万' },
        { name: '港联贸易', value: '超期 37 天 · 130 万' }
      ]);
    }
    if (typeId === 'RECV_URGE') {
      return head(title, typeId, line) +
        '<ol class="list-none space-y-1.5 text-sm">' +
        '<li><span class="text-red-600 font-medium">P0</span> 港机粮贸 · 超期 148 天 · 220 万 — 建议今日催收</li>' +
        '<li><span class="text-red-600 font-medium">P0</span> 远洋货运 · 超期 56 天 · 310 万 — 建议今日催收</li>' +
        '<li><span class="text-amber-600 font-medium">P1</span> 中谷物流 · 超期 42 天 · 340 万 — 本周跟进</li>' +
        '<li><span class="text-amber-600 font-medium">P1</span> 中粮储运 · 超期 57 天 · 180 万 — 本周跟进</li>' +
        '</ol><p class="text-xs text-slate-500 mt-2">可跳转：回款管理 / 应收台账。</p>';
    }
    if (typeId === 'RECV_GROUP') {
      return rankAnswer(title, typeId, line, [
        { name: '散货潜力', value: '600 万' },
        { name: '船东重点', value: '310 万' },
        { name: '未分组', value: '220 万' },
        { name: '战略钢厂', value: '130 万' }
      ]);
    }
    if (typeId === 'RECV_FOCUS_READ') {
      return head(title, typeId, line) +
        '<p class="text-sm leading-relaxed">超期应收约占应收总额 <strong>60%</strong>，压力集中在中谷物流、远洋货运、港机粮贸。建议优先处理超期 &gt;90 天客户，并核对合同付款条件。</p>' +
        '<p class="text-xs text-slate-500 mt-2">⚠️ 辅助解读，不构成考核依据。</p>';
    }

    return rejectHtml();
  }

  function defaultAnswer(q, forcedTypeId) {
    var ctx = ctxFromPage();
    var snap = snapFromPage();
    var hit = forcedTypeId && TYPE_DEFS[forcedTypeId]
      ? { id: forcedTypeId, def: TYPE_DEFS[forcedTypeId] }
      : matchType(q);
    if (!hit) return rejectHtml();
    return answerType(hit.id, q, ctx, snap);
  }

  function loadMine() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') || []; } catch (e) { return []; }
  }
  function saveMine(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list || [])); } catch (e) { /* ignore */ }
  }

  function ensureShell() {
    if (document.getElementById('ovAskDrawer')) return;
    if (!document.getElementById('bms-ov-ask-style')) {
      var style = document.createElement('style');
      style.id = 'bms-ov-ask-style';
      style.textContent = [
        '.fab-ov-ask{position:fixed;right:24px;bottom:24px;z-index:60;min-width:88px;height:76px;padding:0 12px;border-radius:20px;background:#0f766e;color:#fff;box-shadow:0 8px 24px rgba(15,118,110,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;transition:transform .15s,background .15s;border:3px solid #99f6e4}',
        '.fab-ov-ask:hover{background:#0d9488;transform:translateY(-4px)}',
        '.fab-ov-ask i{font-size:20px}.fab-ov-ask span{font-size:11px;font-weight:600;letter-spacing:.02em;white-space:nowrap}',
        '.ov-ask-drawer{position:fixed;top:0;right:0;width:440px;max-width:100%;height:100vh;background:#fff;z-index:70;box-shadow:0 12px 40px rgba(0,0,0,.12);display:none;flex-direction:column}',
        '.ov-ask-drawer.open{display:flex;animation:ovAskFade .2s ease}',
        '.ov-ask-drawer.fullscreen{width:100vw;left:0;right:0}',
        '.ov-ask-mask{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:65;display:none}',
        '.ov-ask-mask.open{display:block}',
        '@keyframes ovAskFade{from{opacity:.6;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}',
        '.ov-ask-chip{border-radius:999px;border:1px solid #e2e8f0;padding:6px 12px;font-size:12px;background:#f8fafc;cursor:pointer;display:inline-flex;align-items:center;gap:6px}',
        '.ov-ask-chip:hover{border-color:#0f766e;color:#0f766e}',
        '.ov-ask-chip .chip-edit{color:#94a3b8}.ov-ask-chip .chip-edit:hover{color:#0f766e}',
        '.ov-ask-preset-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}',
        '.ov-ask-preset-tab{border:1px solid #e2e8f0;background:#fff;color:#64748b;border-radius:999px;padding:5px 12px;font-size:12px;cursor:pointer;line-height:1.2}',
        '.ov-ask-preset-tab:hover{border-color:#99f6e4;color:#0f766e}',
        '.ov-ask-preset-tab.is-active{border-color:#0f766e;background:#f0fdfa;color:#0f766e;font-weight:600}',
        '.ov-bubble-user{background:#0f766e;color:#fff;border-radius:1rem 1rem .25rem 1rem}',
        '.ov-bubble-bot{background:#f8fafc;border:1px solid #e2e8f0;color:#334155;border-radius:1rem 1rem 1rem .25rem}',
        '.ov-ask-header-btn{display:inline-flex;align-items:center;gap:.35rem;font-size:12px;padding:.4rem .75rem;border-radius:.75rem;border:1px solid #99f6e4;background:#f0fdfa;color:#0f766e;cursor:pointer}',
        '.ov-ask-header-btn:hover{background:#ccfbf1}'
      ].join('');
      document.head.appendChild(style);
    }

    var mask = document.createElement('div');
    mask.id = 'ovAskMask';
    mask.className = 'ov-ask-mask';
    mask.onclick = function () { closeAsk(); };
    document.body.appendChild(mask);

    var aside = document.createElement('aside');
    aside.id = 'ovAskDrawer';
    aside.className = 'ov-ask-drawer';
    aside.innerHTML =
      '<div class="px-4 py-4 border-b border-slate-200 flex items-center justify-between gap-2">' +
        '<div class="min-w-0">' +
          '<div class="font-semibold flex items-center gap-2"><i class="fa-solid fa-robot text-teal-700"></i>经营智能机器人</div>' +
          '<div class="text-xs text-slate-500">枚举问句匹配 · 期间筛选 · 图表解读 · 支持全屏</div>' +
        '</div>' +
        '<div class="flex items-center gap-2 shrink-0">' +
          '<button type="button" id="ovAskFullBtn" class="border border-slate-200 bg-white px-3 py-1.5 text-xs rounded-lg" title="全屏"><i class="fa-solid fa-expand mr-1"></i>全屏</button>' +
          '<button type="button" id="ovAskCloseBtn" class="text-slate-400 hover:text-slate-600 px-2"><i class="fa-solid fa-xmark text-lg"></i></button>' +
        '</div>' +
      '</div>' +
      '<div id="ovAskContextBanner" class="px-4 py-3 border-b border-slate-100 bg-slate-50"></div>' +
      '<div class="px-4 py-3 border-b border-slate-100 space-y-3">' +
        '<div>' +
          '<div class="text-xs text-slate-500 mb-2">快捷问句模板</div>' +
          '<div class="ov-ask-preset-tabs" id="ovAskPresetTabs" role="tablist" aria-label="快捷问句分类"></div>' +
          '<div class="flex flex-wrap gap-2" id="ovAskChipsPreset"></div>' +
        '</div>' +
        '<div>' +
          '<div class="flex items-center justify-between mb-2">' +
            '<div class="text-xs text-slate-500">我的快捷</div>' +
            '<button type="button" id="ovAskCreateShortcut" class="text-xs text-teal-700 hover:underline"><i class="fa-solid fa-plus mr-1"></i>创建快捷</button>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2" id="ovAskChipsMine"></div>' +
        '</div>' +
      '</div>' +
      '<div id="ovAskChat" class="flex-1 overflow-y-auto p-4 space-y-3 text-sm"></div>' +
      '<div class="p-4 border-t border-slate-200 space-y-2">' +
        '<div class="flex gap-2">' +
          '<button type="button" id="ovAskSaveShortcut" class="border border-slate-200 bg-white px-3 py-2 text-xs rounded-lg"><i class="fa-solid fa-bookmark mr-1"></i>将上次问法存为快捷</button>' +
        '</div>' +
        '<form id="ovAskForm" class="flex gap-2">' +
          '<input id="ovAskInput" class="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm" placeholder="例如：期间吞吐量；客户营收 Top5；超期应收多少" />' +
          '<button type="submit" class="bg-teal-700 text-white px-4 py-2 text-sm rounded-xl">发送</button>' +
        '</form>' +
      '</div>';
    document.body.appendChild(aside);

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'fab-ov-ask';
    fab.title = '打开经营智能机器人';
    fab.innerHTML = '<i class="fa-solid fa-robot"></i><span>智能机器人</span>';
    fab.onclick = function () { openAsk(); };
    document.body.appendChild(fab);

    var modal = document.createElement('div');
    modal.id = 'ovShortcutModal';
    modal.style.cssText = 'display:none;position:fixed;inset:0;z-index:80;align-items:center;justify-content:center;background:rgba(15,23,42,.4)';
    modal.innerHTML =
      '<div class="bg-white rounded-2xl shadow-xl w-[min(420px,92vw)] p-5">' +
        '<div class="font-semibold text-slate-800 mb-3" id="ovShortcutModalTitle">创建快捷查询</div>' +
        '<label class="block text-xs text-slate-500 mb-1">快捷名称</label>' +
        '<input id="ovShortcutName" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mb-3" />' +
        '<label class="block text-xs text-slate-500 mb-1">查询问法</label>' +
        '<input id="ovShortcutQuery" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mb-4" />' +
        '<div class="flex justify-end gap-2">' +
          '<button type="button" id="ovShortcutCancel" class="px-3 py-2 text-sm border border-slate-200 rounded-xl">取消</button>' +
          '<button type="button" id="ovShortcutOk" class="px-3 py-2 text-sm bg-teal-700 text-white rounded-xl">保存</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    document.getElementById('ovAskFullBtn').onclick = toggleAskFullscreen;
    document.getElementById('ovAskCloseBtn').onclick = closeAsk;
    document.getElementById('ovAskCreateShortcut').onclick = function () { openShortcutEditor(); };
    document.getElementById('ovAskSaveShortcut').onclick = saveCurrentAsShortcut;
    document.getElementById('ovAskForm').onsubmit = sendAsk;
    document.getElementById('ovShortcutCancel').onclick = closeShortcutEditor;
    document.getElementById('ovShortcutOk').onclick = commitShortcut;
    modal.addEventListener('click', function (ev) { if (ev.target === modal) closeShortcutEditor(); });

    injectHeaderBtn();
  }

  function injectHeaderBtn() {
    if (document.getElementById('ovAskHeaderBtn')) return;
    var header = document.querySelector('header') || document.querySelector('.flex.items-center.justify-between');
    var right = header && header.querySelector('.flex.items-center.gap-2, .flex.items-center.gap-3');
    if (!right) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'ovAskHeaderBtn';
    btn.className = 'ov-ask-header-btn';
    btn.innerHTML = '<i class="fa-solid fa-robot"></i>智能机器人';
    btn.onclick = function () { openAsk(); };
    right.insertBefore(btn, right.firstChild);
  }

  function refreshContextBanner() {
    var box = document.getElementById('ovAskContextBanner');
    if (!box) return;
    var ctx = ctxFromPage();
    var keys = Object.keys(ctx);
    var lis = keys.map(function (k) {
      return '<li><span class="text-slate-400">' + esc(k) + '：</span>' + esc(ctx[k]) + '</li>';
    }).join('');
    box.innerHTML =
      '<div class="text-xs font-medium text-slate-700 mb-1">当前筛选上下文</div>' +
      '<ul class="text-xs text-slate-600 space-y-0.5">' + lis + '</ul>' +
      '<div class="mt-2 text-[11px] text-teal-800 bg-teal-50 rounded-lg px-2 py-1.5">' +
      '助手可答三册问句（作业量 / 营收财务 / 回款催收），命中枚举即可作答。例：期间吞吐量；客户应收 Top5。' +
      '</div>';
  }

  function renderPresetTabs() {
    var tabs = document.getElementById('ovAskPresetTabs');
    if (!tabs) return;
    var items = [
      { key: 'volume', label: '作业量' },
      { key: 'finance', label: '营收财务' },
      { key: 'recv', label: '回款催收' }
    ];
    var cur = global.__ovAskPresetTab || 'volume';
    tabs.innerHTML = items.map(function (it) {
      return '<button type="button" class="ov-ask-preset-tab' + (it.key === cur ? ' is-active' : '') + '" data-tab="' + it.key + '">' + it.label + '</button>';
    }).join('');
    tabs.querySelectorAll('.ov-ask-preset-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.__ovAskPresetTab = btn.getAttribute('data-tab');
        renderPresetTabs();
        renderPresetChips();
      });
    });
  }

  function renderPresetChips() {
    var box = document.getElementById('ovAskChipsPreset');
    if (!box) return;
    var tab = global.__ovAskPresetTab || 'volume';
    var list = PAGE_PRESETS[tab] || [];
    box.innerHTML = list.map(function (item) {
      return '<button type="button" class="ov-ask-chip" data-q="' + esc(item.q) + '" data-typeid="' + esc(item.typeId || '') + '">' + esc(item.label) + '</button>';
    }).join('');
    box.querySelectorAll('.ov-ask-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        runQuery(btn.getAttribute('data-q'), btn.getAttribute('data-typeid') || '');
      });
    });
  }

  function renderMyShortcuts() {
    var box = document.getElementById('ovAskChipsMine');
    if (!box) return;
    var mine = loadMine();
    box.innerHTML = '';
    if (!mine.length) {
      box.innerHTML = '<span class="text-xs text-slate-400">暂无，可将已成功匹配的问法存为快捷</span>';
      return;
    }
    mine.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ov-ask-chip';
      btn.innerHTML = '<span class="chip-run">' + esc(item.name) + '</span><span class="chip-edit" title="修改"><i class="fa-solid fa-pen"></i></span>';
      btn.querySelector('.chip-run').addEventListener('click', function (ev) { ev.stopPropagation(); runQuery(item.query); });
      btn.querySelector('.chip-edit').addEventListener('click', function (ev) { ev.stopPropagation(); openShortcutEditor(item.id); });
      box.appendChild(btn);
    });
  }

  function appendUser(text) {
    var chat = document.getElementById('ovAskChat');
    if (!chat) return;
    var div = document.createElement('div');
    div.className = 'flex justify-end';
    div.innerHTML = '<div class="ov-bubble-user px-3 py-2 text-sm max-w-[90%]">' + esc(text) + '</div>';
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
  }
  function appendBot(html) {
    var chat = document.getElementById('ovAskChat');
    if (!chat) return;
    var div = document.createElement('div');
    div.className = 'flex justify-start';
    div.innerHTML = '<div class="ov-bubble-bot px-3 py-2 text-sm max-w-[95%] leading-relaxed">' + html + '</div>';
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
  }

  function runQuery(q, typeId) {
    q = (q || '').trim();
    if (!q) return;
    global.__ovAskLastQ = q;
    refreshContextBanner();
    appendUser(q);
    setTimeout(function () { appendBot(defaultAnswer(q, typeId || '')); }, 260);
  }

  function openAsk(prefill) {
    ensureShell();
    document.getElementById('ovAskMask').classList.add('open');
    document.getElementById('ovAskDrawer').classList.add('open');
    if (!global.__ovAskPresetTab) global.__ovAskPresetTab = 'volume';
    refreshContextBanner();
    renderPresetTabs();
    renderPresetChips();
    renderMyShortcuts();
    var chat = document.getElementById('ovAskChat');
    if (chat && !chat.dataset.inited) {
      chat.dataset.inited = '1';
      appendBot(
        '你好，我是<strong>经营智能机器人</strong>。快捷问句按「作业量 / 营收财务 / 回款催收」页签浏览，命中枚举即可作答。' +
        '<div class="text-[11px] text-slate-500 mt-2">示例：期间吞吐量；客户营收 Top5；超期应收多少；本周最该催谁回款</div>'
      );
    }
    if (prefill) runQuery(prefill);
  }

  function closeAsk() {
    var mask = document.getElementById('ovAskMask');
    var drawer = document.getElementById('ovAskDrawer');
    if (mask) mask.classList.remove('open');
    if (drawer) {
      drawer.classList.remove('open');
      drawer.classList.remove('fullscreen');
    }
    global.__ovAskFullscreen = false;
    var btn = document.getElementById('ovAskFullBtn');
    if (btn) btn.innerHTML = '<i class="fa-solid fa-expand mr-1"></i>全屏';
  }

  function toggleAskFullscreen() {
    var drawer = document.getElementById('ovAskDrawer');
    if (!drawer) return;
    global.__ovAskFullscreen = !global.__ovAskFullscreen;
    drawer.classList.toggle('fullscreen', !!global.__ovAskFullscreen);
    var btn = document.getElementById('ovAskFullBtn');
    if (btn) {
      btn.innerHTML = global.__ovAskFullscreen
        ? '<i class="fa-solid fa-compress mr-1"></i>退出全屏'
        : '<i class="fa-solid fa-expand mr-1"></i>全屏';
    }
  }

  function sendAsk(e) {
    if (e && e.preventDefault) e.preventDefault();
    var input = document.getElementById('ovAskInput');
    var q = (input && input.value || '').trim();
    if (!q) return false;
    if (input) input.value = '';
    runQuery(q);
    return false;
  }

  function openShortcutEditor(id) {
    global.__ovShortcutEditId = id || null;
    var modal = document.getElementById('ovShortcutModal');
    if (!modal) return;
    modal.style.display = 'flex';
    var title = document.getElementById('ovShortcutModalTitle');
    var nameEl = document.getElementById('ovShortcutName');
    var queryEl = document.getElementById('ovShortcutQuery');
    var mine = loadMine();
    if (id) {
      var item = mine.find(function (x) { return x.id === id; });
      title.textContent = '修改快捷名称';
      nameEl.value = item ? item.name : '';
      queryEl.value = item ? item.query : '';
      queryEl.readOnly = true;
      queryEl.classList.add('bg-slate-50');
    } else {
      title.textContent = '创建快捷查询';
      nameEl.value = '';
      queryEl.value = global.__ovAskLastQ || '';
      queryEl.readOnly = false;
      queryEl.classList.remove('bg-slate-50');
    }
    nameEl.focus();
  }

  function closeShortcutEditor() {
    var modal = document.getElementById('ovShortcutModal');
    if (modal) modal.style.display = 'none';
    global.__ovShortcutEditId = null;
  }

  function toast(msg, type) {
    if (global.BMS && typeof BMS.toast === 'function') BMS.toast(msg, type === 'err' ? 'error' : type);
  }

  function commitShortcut() {
    var name = (document.getElementById('ovShortcutName').value || '').trim();
    var query = (document.getElementById('ovShortcutQuery').value || '').trim();
    if (!name) { toast('请填写快捷名称', 'err'); return; }
    if (!query) { toast('请填写查询问法', 'err'); return; }
    if (!matchType(query)) { toast('该问法未命中枚举类型，无法保存', 'err'); return; }
    var mine = loadMine();
    if (global.__ovShortcutEditId) {
      mine = mine.map(function (x) {
        if (x.id === global.__ovShortcutEditId) return { id: x.id, name: name, query: x.query };
        return x;
      });
      toast('快捷名称已更新');
    } else {
      if (mine.some(function (x) { return x.name === name; })) { toast('名称已存在，请更换', 'err'); return; }
      mine.push({ id: 's' + Date.now(), name: name, query: query });
      toast('快捷已创建');
    }
    saveMine(mine);
    renderMyShortcuts();
    closeShortcutEditor();
  }

  function saveCurrentAsShortcut() {
    if (!global.__ovAskLastQ) { toast('请先发起一次问数', 'err'); return; }
    if (!matchType(global.__ovAskLastQ)) { toast('上次问法未命中类型，不能存快捷', 'err'); return; }
    openShortcutEditor();
    document.getElementById('ovShortcutQuery').value = global.__ovAskLastQ;
  }

  function mount() {
    ensureShell();
    refreshContextBanner();
    renderPresetTabs();
    renderPresetChips();
    renderMyShortcuts();
  }

  global.OverviewAgent = {
    openAsk: openAsk, closeAsk: closeAsk, toggleAskFullscreen: toggleAskFullscreen,
    sendAsk: sendAsk, runQuery: runQuery, refreshContextBanner: refreshContextBanner,
    mount: mount, matchType: matchType
  };
  global.openOverviewAsk = openAsk;
  global.closeOverviewAsk = closeAsk;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(mount, 80); });
  } else {
    setTimeout(mount, 80);
  }
})(window);
