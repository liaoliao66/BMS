/* v4.2.0 PC 壳 · 四角色菜单（计划管理员=全菜单管理员；含企微推送） */
(function () {
  const NAV = {
    总经理: [
      {
        group: "工作台",
        items: [{ id: "cockpit", name: "落实驾驶舱", href: "落实驾驶舱_page.html", icon: "fa-gauge-high" }],
      },
      {
        group: "经营主表",
        items: [
          { id: "companyPlan", name: "公司计划表", href: "经营总台账_page.html", icon: "fa-building-columns" },
          { id: "deptPlans", name: "部门计划表", href: "部门计划表_page.html", icon: "fa-diagram-project" },
          { id: "allTasks", name: "整体任务表", href: "整体计划_任务监督_page.html", icon: "fa-list" },
        ],
      },
      {
        group: "经营闭环",
        items: [
          { id: "taskWeekReport", name: "任务周报", href: "任务周报_page.html", icon: "fa-calendar-week" },
          { id: "taskMonthReport", name: "任务月报", href: "任务月报_page.html", icon: "fa-calendar" },
          { id: "appraisal", name: "绩效考核", href: "绩效考核_page.html", icon: "fa-ranking-star" },
          { id: "supervise", name: "任务督办", href: "任务督办_page.html", icon: "fa-clipboard-check" },
          { id: "meetingMinutes", name: "会议纪要", href: "会议纪要_page.html", icon: "fa-file-lines" },
        ],
      },
      {
        group: "系统",
        items: [
          { id: "basicConfig", name: "基础配置", href: "基础配置_page.html", icon: "fa-sliders" },
          { id: "wecomChannel", name: "企微通道", href: "企微机器人配置_page.html", icon: "fa-comments" },
          { id: "wecomTpl", name: "消息模板", href: "推送消息模板_page.html", icon: "fa-file-lines" },
        ],
      },
      // 经营一表 / 数据分析：本期不做，全角色菜单不展示
    ],
    /** 计划管理员 = 系统管理员：同页同名，靠权限控功能与数据范围 */
    计划管理员: [
      {
        group: "工作台",
        items: [
          { id: "cockpit", name: "落实驾驶舱", href: "落实驾驶舱_page.html", icon: "fa-gauge-high" },
          { id: "todo", name: "我的待办", href: "工作台_待办_page.html", icon: "fa-inbox" },
        ],
      },
      {
        group: "计划任务",
        items: [
          { id: "plans", name: "计划管理", href: "计划管理_page.html", icon: "fa-sitemap" },
          { id: "mine", name: "任务管理", href: "任务管理_page.html", icon: "fa-list-check" },
          { id: "basicConfig", name: "基础配置", href: "基础配置_page.html", icon: "fa-sliders" },
          { id: "wecomChannel", name: "企微通道", href: "企微机器人配置_page.html", icon: "fa-comments" },
          { id: "wecomTpl", name: "消息模板", href: "推送消息模板_page.html", icon: "fa-file-lines" },
        ],
        // 计划/任务导入：不进侧栏，入口在对应管理页（仅计划管理员可见）
      },
      {
        group: "经营主表",
        items: [
          { id: "companyPlan", name: "公司计划表", href: "经营总台账_page.html", icon: "fa-building-columns" },
          { id: "deptPlans", name: "部门计划表", href: "部门计划表_page.html", icon: "fa-diagram-project" },
          { id: "allTasks", name: "整体任务表", href: "整体计划_任务监督_page.html", icon: "fa-list" },
        ],
      },
      {
        group: "经营闭环",
        items: [
          { id: "taskWeekReport", name: "任务周报", href: "任务周报_page.html", icon: "fa-calendar-week" },
          { id: "taskMonthReport", name: "任务月报", href: "任务月报_page.html", icon: "fa-calendar" },
          { id: "appraisal", name: "绩效考核", href: "绩效考核_page.html", icon: "fa-ranking-star" },
          { id: "supervise", name: "任务督办", href: "任务督办_page.html", icon: "fa-clipboard-check" },
          { id: "meetingMinutes", name: "会议纪要", href: "会议纪要_page.html", icon: "fa-file-lines" },
        ],
      },
      // 经营一表 / 数据分析：本期不做，菜单不展示（页面文件可保留）
    ],
    部门长: [
      { group: "工作台", items: [{ id: "todo", name: "我的待办", href: "工作台_待办_page.html", icon: "fa-inbox" }] },
      {
        group: "本部门",
        items: [
          { id: "plans", name: "计划管理", href: "计划管理_page.html", icon: "fa-sitemap" },
          { id: "deptPlans", name: "部门计划表", href: "部门计划表_page.html", icon: "fa-diagram-project" },
          { id: "mine", name: "任务管理", href: "任务管理_page.html", icon: "fa-list-check" },
        ],
      },
      {
        group: "填报",
        items: [
          { id: "taskWeekReport", name: "任务周报", href: "任务周报_page.html", icon: "fa-calendar-week" },
          { id: "taskMonthReport", name: "任务月报", href: "任务月报_page.html", icon: "fa-calendar" },
          { id: "supervise", name: "任务督办", href: "任务督办_page.html", icon: "fa-clipboard-check" },
        ],
      },
      {
        group: "查看",
        items: [{ id: "meetingMinutes", name: "会议纪要", href: "会议纪要_page.html", icon: "fa-file-lines" }],
      },
    ],
    员工: [
      { group: "工作台", items: [{ id: "todo", name: "我的待办", href: "工作台_待办_page.html", icon: "fa-inbox" }] },
      {
        group: "执行",
        items: [
          { id: "plans", name: "计划管理", href: "计划管理_page.html", icon: "fa-sitemap" },
          { id: "mine", name: "任务管理", href: "任务管理_page.html", icon: "fa-list-check" },
        ],
      },
      {
        group: "查看",
        items: [
          { id: "taskWeekReport", name: "任务周报", href: "任务周报_page.html", icon: "fa-calendar-week" },
          { id: "taskMonthReport", name: "任务月报", href: "任务月报_page.html", icon: "fa-calendar" },
          { id: "meetingMinutes", name: "会议纪要", href: "会议纪要_page.html", icon: "fa-file-lines" },
        ],
      },
    ],
  };

  const pageId = document.body.getAttribute("data-page") || "";
  const title = document.body.getAttribute("data-title") || "经营管理系统";

  function statusBadge(st) {
    const map = {
      正常: "bg-emerald-50 text-emerald-700 border-emerald-100",
      进行中: "bg-sky-50 text-sky-700 border-sky-100",
      关注: "bg-amber-50 text-amber-700 border-amber-100",
      临期: "bg-amber-50 text-amber-700 border-amber-100",
      延期: "bg-rose-50 text-rose-700 border-rose-100",
      逾期: "bg-rose-50 text-rose-700 border-rose-100",
      已完成: "bg-emerald-50 text-emerald-700 border-emerald-100",
      已关闭: "bg-slate-100 text-slate-500 border-slate-200",
      未开始: "bg-slate-50 text-slate-500 border-slate-200",
      待办: "bg-violet-50 text-violet-700 border-violet-100",
      待回复: "bg-rose-50 text-rose-700 border-rose-100",
      已回复: "bg-amber-50 text-amber-700 border-amber-100",
      已闭环: "bg-emerald-50 text-emerald-700 border-emerald-100",
    };
    const cls = map[st] || "bg-slate-50 text-slate-600 border-slate-200";
    return `<span class="inline-flex px-2 py-0.5 rounded-full text-xs border ${cls}">${st}</span>`;
  }

  /** 计划详情：公司计划 id 如 cp1；部门计划 id 如 a_p1（大弹窗，不跳页） */
  function resolvePlanKind(id) {
    if (!id) return null;
    if (typeof BMS4 !== "undefined") {
      if (BMS4.COMPANY_PLANS && BMS4.COMPANY_PLANS.some((c) => c.id === id)) return "company";
      if (BMS4.planById && BMS4.planById(id)) return "dept";
    }
    if (String(id).indexOf("cp") === 0) return "company";
    return "dept";
  }

  function escapeAttr(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeHtmlLite(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** @deprecated 兼容旧调用；请用 openPlanDetail / planNameLink */
  function planDetailHref(id, kind) {
    if (!id) return "javascript:void(0)";
    const k = kind || resolvePlanKind(id) || "dept";
    return (
      "javascript:void(BMSUI.openPlanDetail('" +
      String(id).replace(/'/g, "\\'") +
      "','" +
      String(k).replace(/'/g, "\\'") +
      "'))"
    );
  }

  /**
   * 可点击计划名称 → 大弹窗详情
   * opts: { id, kind?, className?, title? }
   */
  function planNameLink(text, opts) {
    opts = opts || {};
    const id = opts.id;
    if (!id) return escapeHtmlLite(text == null ? "—" : text);
    const k = opts.kind || resolvePlanKind(id) || "dept";
    const cls =
      opts.className ||
      "plan-name-link text-teal-700 hover:underline cursor-pointer font-medium leading-snug";
    const title = opts.title != null ? opts.title : "查看计划详情";
    return (
      `<a href="javascript:void(0)" role="button" class="${cls}" title="${escapeAttr(title)}" ` +
      `data-plan-detail="${escapeAttr(id)}" data-plan-kind="${escapeAttr(k)}" ` +
      `onclick="event.preventDefault();event.stopPropagation();BMSUI.openPlanDetail(this.getAttribute('data-plan-detail'),this.getAttribute('data-plan-kind'))">` +
      `${escapeHtmlLite(text == null ? "—" : text)}</a>`
    );
  }

  let _pdTimelineTab = "urge"; // urge | log
  let _pdCtx = { kind: "", id: "", roots: [] };

  function ensureModalFsStyles() {
    if (document.getElementById("bms4-modal-fs-style")) return;
    const st = document.createElement("style");
    st.id = "bms4-modal-fs-style";
    st.textContent = `
      .bms4-modal-panel.is-modal-fs {
        position: fixed !important; inset: 0 !important; width: 100% !important; max-width: none !important;
        height: 100% !important; max-height: none !important; border-radius: 0 !important; margin: 0 !important;
      }
      .bms4-modal-overlay.is-modal-fs-host { padding: 0 !important; align-items: stretch !important; }
      .bms4-tl-dot { width: 10px; height: 10px; border-radius: 999px; background: #0f766e; box-shadow: 0 0 0 3px rgba(15,118,110,0.15); margin-top: 4px; flex-shrink: 0; }
      .bms4-tl-dot.warn { background: #e37400; box-shadow: 0 0 0 3px rgba(227,116,0,0.15); }
      .bms4-tl-dot.mute { background: #94a3b8; box-shadow: 0 0 0 3px rgba(148,163,184,0.18); }
      .bms4-tl-line { width: 1px; flex: 1; background: #e2e8f0; margin: 4px 0; min-height: 12px; }
      .bms4-tab { font-size: 12px; padding: 6px 10px; border-radius: 999px; border: 1px solid #e2e8f0; background: #fff; color: #64748b; }
      .bms4-tab.active { background: #0f766e; border-color: #0f766e; color: #fff; }
    `;
    document.head.appendChild(st);
  }

  function wireModalFullscreen(overlay, panel) {
    ensureModalFsStyles();
    if (!overlay || !panel || panel.dataset.fsWired === "1") return;
    panel.dataset.fsWired = "1";
    panel.classList.add("bms4-modal-panel");
    overlay.classList.add("bms4-modal-overlay");
    let btn = panel.querySelector("[data-bms4-modal-fs]");
    if (!btn) {
      const headerBtns = panel.querySelector(".border-b.flex, .border-b.flex.items-start, .border-b.flex.items-center, [class*='border-b']");
      const closeBtn =
        panel.querySelector("[data-plan-detail-close], [data-task-detail-close], button .fa-xmark, button[onclick*='closeModal']") &&
        (panel.querySelector("button[data-plan-detail-close]") ||
          panel.querySelector("button[data-task-detail-close]") ||
          Array.from(panel.querySelectorAll("button")).find((b) => b.querySelector(".fa-xmark")));
      btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-bms4-modal-fs", "1");
      btn.className = "w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600 shrink-0";
      btn.title = "全屏展示";
      btn.innerHTML = '<i class="fa-solid fa-expand"></i>';
      if (closeBtn && closeBtn.parentElement) {
        closeBtn.parentElement.insertBefore(btn, closeBtn);
      } else if (headerBtns) {
        headerBtns.appendChild(btn);
      } else {
        panel.style.position = panel.style.position || "relative";
        btn.style.position = "absolute";
        btn.style.top = "12px";
        btn.style.right = "48px";
        btn.style.zIndex = "5";
        panel.appendChild(btn);
      }
    }
    const sync = () => {
      const on = panel.classList.contains("is-modal-fs");
      overlay.classList.toggle("is-modal-fs-host", on);
      const icon = btn.querySelector("i");
      if (icon) icon.className = on ? "fa-solid fa-compress" : "fa-solid fa-expand";
      btn.title = on ? "退出全屏（Esc）" : "全屏展示";
    };
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      panel.classList.toggle("is-modal-fs");
      sync();
    };
    sync();
  }

  function exitModalFullscreen(overlay) {
    if (!overlay) return;
    const panel = overlay.querySelector(".bms4-modal-panel, :scope > .relative");
    if (panel) panel.classList.remove("is-modal-fs");
    overlay.classList.remove("is-modal-fs-host");
    const btn = overlay.querySelector("[data-bms4-modal-fs]");
    if (btn) {
      const icon = btn.querySelector("i");
      if (icon) icon.className = "fa-solid fa-expand";
      btn.title = "全屏展示";
    }
  }

  function ensurePlanDetailModal() {
    ensureModalFsStyles();
    let root = document.getElementById("bms4-plan-detail-modal");
    if (root && !document.getElementById("bms4-pd-timeline")) {
      root.remove();
      root = null;
    }
    if (root) return root;
    root = document.createElement("div");
    root.id = "bms4-plan-detail-modal";
    root.className = "fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-6 bms4-modal-overlay";
    root.innerHTML = `
      <div class="absolute inset-0 bg-slate-900/45" data-plan-detail-close></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 bms4-modal-panel">
        <div class="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0">
          <div class="min-w-0">
            <div class="text-[11px] text-slate-400" id="bms4-pd-bread"></div>
            <h3 class="text-lg font-semibold text-slate-900 leading-snug mt-0.5" id="bms4-pd-title">计划详情</h3>
            <p class="text-xs text-slate-500 mt-1" id="bms4-pd-sub"></p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-bms4-modal-fs title="全屏展示">
              <i class="fa-solid fa-expand"></i>
            </button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-plan-detail-close title="关闭">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
        <div class="px-5 py-2 border-b border-slate-50 flex flex-wrap gap-2 shrink-0" id="bms4-pd-actions"></div>
        <div class="flex-1 min-h-0 overflow-y-auto">
          <div class="flex flex-col lg:flex-row min-h-[280px]">
            <div class="flex-1 px-5 py-4 space-y-4 min-w-0 border-b lg:border-b-0 lg:border-r border-slate-100" id="bms4-pd-body"></div>
            <aside class="w-full lg:w-[360px] shrink-0 bg-slate-50/70 flex flex-col min-h-[240px]" id="bms4-pd-side">
              <div class="px-4 py-3 border-b border-slate-200 shrink-0 flex flex-wrap items-center justify-between gap-2">
                <div class="inline-flex gap-1.5" id="bms4-pd-tabs">
                  <button type="button" class="bms4-tab active" data-pd-tab="urge">催办来往</button>
                  <button type="button" class="bms4-tab" data-pd-tab="log">操作日志</button>
                </div>
                <div class="text-[11px] text-slate-400" id="bms4-pd-side-hint">默认催办来源</div>
              </div>
              <div class="flex-1 overflow-y-auto px-4 py-3" id="bms4-pd-timeline"></div>
            </aside>
          </div>
          <div class="border-t border-slate-200 px-5 py-4 bg-white" id="bms4-pd-follow-wrap">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <div class="text-sm font-semibold text-slate-800">跟进记录</div>
                <div class="text-[11px] text-slate-400 mt-0.5" id="bms4-pd-follow-hint">手工追加 · 每条带时间</div>
              </div>
            </div>
            <div id="bms4-pd-follow"></div>
          </div>
        </div>
        <div class="px-5 py-3 border-t border-slate-100 flex justify-end shrink-0 bg-slate-50/80">
          <button type="button" class="text-sm px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-600" data-plan-detail-close>关闭</button>
        </div>
      </div>`;
    document.body.appendChild(root);
    const panel = root.querySelector(".bms4-modal-panel");
    wireModalFullscreen(root, panel);
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-plan-detail-close]")) closePlanDetail();
      const tab = e.target.closest("[data-pd-tab]");
      if (tab) {
        _pdTimelineTab = tab.getAttribute("data-pd-tab") || "urge";
        renderPlanDetailSide();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || root.classList.contains("hidden")) return;
      if (panel && panel.classList.contains("is-modal-fs")) {
        exitModalFullscreen(root);
        e.stopPropagation();
        return;
      }
      closePlanDetail();
    });
    return root;
  }

  function metaItem(label, val, editAttrs) {
    const body = editAttrs ? wrapDetailEditHit(val, editAttrs) : val;
    return `<div><div class="text-[11px] text-slate-400">${label}</div><div class="text-sm text-slate-800 mt-0.5">${body}</div></div>`;
  }

  function renderPlanDetailTasks(tasks) {
    const sorted = (tasks || []).slice().sort((a, b) => {
      const la = BMS4.isTaskOverdue(a) ? 2 : BMS4.isTaskNearDue(a) ? 1 : 0;
      const lb = BMS4.isTaskOverdue(b) ? 2 : BMS4.isTaskNearDue(b) ? 1 : 0;
      return lb - la;
    });
    const rows = sorted.length
      ? sorted
          .map((t) => {
            const u = BMS4.userById(t.ownerId);
            const flag = BMS4.isTaskOverdue(t) ? "延期" : BMS4.isTaskNearDue(t) ? "临期" : "";
            return `<tr class="border-t border-slate-100">
              <td class="px-3 py-2">${escapeHtmlLite(t.name)}${
                flag ? ` <span class="text-[11px] text-rose-600">[${flag}]</span>` : ""
              }</td>
              <td class="px-3 py-2 whitespace-nowrap">${u ? escapeHtmlLite(u.name) : "—"}</td>
              <td class="px-3 py-2">${statusBadge(t.status)}</td>
              <td class="px-3 py-2">${escapeHtmlLite(t.priority || "—")}</td>
              <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(t.deadline || t.endDate || "—")}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="5" class="px-3 py-8 text-center text-slate-400">暂无关联任务</td></tr>`;
    return `<div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
        <span>关联任务</span><span class="text-xs text-slate-400 font-normal">共 ${sorted.length} 条</span>
      </div>
      <div class="overflow-auto max-h-56">
        <table class="w-full text-sm"><thead class="text-xs text-slate-500 bg-white sticky top-0">
          <tr><th class="px-3 py-2 text-left">任务</th><th class="px-3 py-2 text-left">处理人</th>
          <th class="px-3 py-2 text-left">状态</th><th class="px-3 py-2 text-left">优先级</th>
          <th class="px-3 py-2 text-left">截止</th></tr></thead>
          <tbody>${rows}</tbody></table>
      </div>
    </div>`;
  }

  function renderPlanDetailChildren(title, list) {
    const rows = list.length
      ? list
          .map((p) => {
            const owner = BMS4.userById(p.ownerId);
            const st = BMS4.resolvePlanStatus(p);
            return `<tr class="border-t border-slate-100">
              <td class="px-3 py-2">${planNameLink(p.name, { id: p.id, kind: "dept" })}</td>
              <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(p.dept || "—")}</td>
              <td class="px-3 py-2 whitespace-nowrap">${owner ? escapeHtmlLite(owner.name) : "—"}</td>
              <td class="px-3 py-2">${statusBadge(st)}</td>
              <td class="px-3 py-2 text-right tabular-nums">${BMS4.clampPct(p.progressPct)}%</td>
              <td class="px-3 py-2 text-xs text-slate-600 whitespace-nowrap">${escapeHtmlLite(p.startDate || "—")} ~ ${escapeHtmlLite(
                p.endDate || "—"
              )}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="6" class="px-3 py-8 text-center text-slate-400">暂无</td></tr>`;
    return `<div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
        <span>${title}</span><span class="text-xs text-slate-400 font-normal">共 ${list.length} 条</span>
      </div>
      <div class="overflow-auto max-h-52">
        <table class="w-full text-sm"><thead class="text-xs text-slate-500 bg-white sticky top-0">
          <tr><th class="px-3 py-2 text-left">计划名称</th><th class="px-3 py-2 text-left">部门</th>
          <th class="px-3 py-2 text-left">责任人</th><th class="px-3 py-2 text-left">状态</th>
          <th class="px-3 py-2 text-right">进度</th><th class="px-3 py-2 text-left">起止</th></tr></thead>
          <tbody>${rows}</tbody></table>
      </div>
    </div>`;
  }

  function timelineItemHtml(opts) {
    const o = opts || {};
    const isLast = !!o.isLast;
    const dot = o.tone === "warn" ? "warn" : o.tone === "mute" ? "mute" : "";
    return `<div class="flex gap-3">
      <div class="flex flex-col items-center shrink-0">
        <span class="bms4-tl-dot ${dot}"></span>
        ${isLast ? "" : '<span class="bms4-tl-line"></span>'}
      </div>
      <div class="pb-4 min-w-0 flex-1 ${isLast ? "pb-1" : ""}">
        <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <div class="text-sm font-medium text-slate-800">${o.title || ""}</div>
          <div class="text-[11px] text-slate-400 whitespace-nowrap">${escapeHtmlLite(o.at || "")}</div>
        </div>
        ${o.meta ? `<div class="text-[11px] text-slate-500 mt-0.5">${o.meta}</div>` : ""}
        ${o.body ? `<div class="text-xs text-slate-600 mt-1.5 leading-relaxed whitespace-pre-wrap">${o.body}</div>` : ""}
      </div>
    </div>`;
  }

  function buildUrgeTimelineNodes(urgeList) {
    const nodes = [];
    (urgeList || []).forEach((u) => {
      const creator = BMS4.userById(u.createdBy);
      const target = BMS4.userById(u.targetUserId);
      nodes.push({
        at: u.createdAt || "",
        sortAt: u.createdAt || "",
        title: escapeHtmlLite(u.title || "发起催办"),
        meta:
          statusBadge(u.status || "—") +
          ` <span class="text-slate-400">·</span> 发起 ${escapeHtmlLite((creator && creator.name) || "—")}` +
          ` · 对象 ${escapeHtmlLite((target && target.name) || "—")}` +
          (u.expectReplyDate ? ` · 期望回复 ${escapeHtmlLite(u.expectReplyDate)}` : ""),
        body: escapeHtmlLite(u.note || ""),
        tone: u.status === "待回复" ? "warn" : "",
      });
      (u.noteHistory || []).forEach((h) => {
        const by = BMS4.userById(h.by);
        nodes.push({
          at: h.at || "",
          sortAt: h.at || "",
          title: "再次催办 / 补充说明",
          meta: escapeHtmlLite((by && by.name) || "—"),
          body: escapeHtmlLite(h.text || ""),
          tone: "warn",
        });
      });
      if (u.repliedAt) {
        nodes.push({
          at: u.repliedAt,
          sortAt: u.repliedAt,
          title: "催办回复",
          meta: escapeHtmlLite((target && target.name) || "—") + (u.replyPromiseDate ? ` · 承诺日 ${escapeHtmlLite(u.replyPromiseDate)}` : ""),
          body: escapeHtmlLite(
            ["原因：" + (u.replyReason || "—"), "措施：" + (u.replyRemedy || "—")].join("\n")
          ),
          tone: "",
        });
      }
      if (u.rejectNote) {
        nodes.push({
          at: u.repliedAt || u.createdAt || "",
          sortAt: (u.repliedAt || u.createdAt || "") + "_z",
          title: "退回重办",
          meta: "",
          body: escapeHtmlLite(u.rejectNote),
          tone: "warn",
        });
      }
      if (u.status === "已闭环") {
        nodes.push({
          at: u.closedAt || u.repliedAt || "",
          sortAt: (u.closedAt || u.repliedAt || "") + "_zz",
          title: "催办闭环",
          meta: "",
          body: "",
          tone: "mute",
        });
      }
    });
    nodes.sort((a, b) => String(b.sortAt || "").localeCompare(String(a.sortAt || "")));
    return nodes;
  }

  function buildLogTimelineNodes(refId) {
    const logs =
      BMS4.getPlanChangeLogs && typeof BMS4.getPlanChangeLogs === "function"
        ? BMS4.getPlanChangeLogs(refId)
        : [];
    return (logs || []).map((l) => ({
      at: l.at || "",
      sortAt: l.at || "",
      title: escapeHtmlLite(l.field || "变更"),
      meta:
        escapeHtmlLite(l.operator || "—") +
        ` · <span class="text-slate-500">${escapeHtmlLite(l.from || "—")}</span> → <span class="font-medium text-slate-800">${escapeHtmlLite(
          l.to || "—"
        )}</span>`,
      body: escapeHtmlLite(l.note || ""),
      tone: "mute",
    }));
  }

  function renderPlanDetailSide() {
    const box = document.getElementById("bms4-pd-timeline");
    const hint = document.getElementById("bms4-pd-side-hint");
    const tabs = document.getElementById("bms4-pd-tabs");
    if (!box) return;
    if (tabs) {
      tabs.querySelectorAll("[data-pd-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-pd-tab") === _pdTimelineTab);
      });
    }
    if (hint) {
      hint.textContent = _pdTimelineTab === "urge" ? "默认催办来源 · 时间树" : "关键节点变更 · 时间树";
    }
    let nodes = [];
    if (_pdTimelineTab === "log") {
      nodes = buildLogTimelineNodes(_pdCtx.id);
    } else {
      const list =
        BMS4.listUrgesForPlanRef && typeof BMS4.listUrgesForPlanRef === "function"
          ? BMS4.listUrgesForPlanRef(_pdCtx.id, _pdCtx.kind)
          : [];
      nodes = buildUrgeTimelineNodes(list);
    }
    if (!nodes.length) {
      box.innerHTML =
        _pdTimelineTab === "urge"
          ? `<div class="py-10 text-center text-sm text-slate-400 leading-relaxed">暂无催办来往<br/><span class="text-[11px] text-slate-300">可从部门计划表发起催办后在此查看</span></div>`
          : `<div class="py-10 text-center text-sm text-slate-400">暂无操作日志</div>`;
      return;
    }
    box.innerHTML = nodes
      .map((n, i) =>
        timelineItemHtml({
          title: n.title,
          at: n.at,
          meta: n.meta,
          body: n.body,
          tone: n.tone,
          isLast: i === nodes.length - 1,
        })
      )
      .join("");
  }

  let _pdFollowCtx = { kind: "", id: "", composing: false };

  function canEditFollowNow() {
    try {
      const u = BMS4.getRoleUser && BMS4.getRoleUser();
      return !!(u && BMS4.canEditPlans && BMS4.canEditPlans(u));
    } catch (e) {
      return false;
    }
  }

  function followAuthorName(uid) {
    const u = uid && BMS4.userById ? BMS4.userById(uid) : null;
    return u ? u.name : "—";
  }

  function followCardHtml(fu, extraTitle) {
    const time = fu.createdAt || fu.updatedAt || "—";
    const who = followAuthorName(fu.createdBy || fu.updatedBy);
    const text = fu.followText || "";
    return `<div class="rounded-xl border border-slate-200 bg-white p-3 mb-2">
      <div class="flex items-start justify-between gap-2">
        <div class="text-xs font-semibold text-teal-800 tabular-nums">${escapeHtmlLite(time)}</div>
        <div class="text-[11px] text-slate-400 shrink-0">${escapeHtmlLite(who)}</div>
      </div>
      ${extraTitle ? `<div class="text-[11px] text-slate-500 mt-1 truncate">${escapeHtmlLite(extraTitle)}</div>` : ""}
      <div class="text-sm text-slate-700 mt-2 whitespace-pre-wrap leading-relaxed">${escapeHtmlLite(text)}</div>
    </div>`;
  }

  function bindFollowCompose(planId) {
    const btnAdd = document.getElementById("bms4-pd-follow-add");
    if (btnAdd) {
      btnAdd.onclick = () => {
        _pdFollowCtx.composing = true;
        renderFollowAside({ kind: "dept", id: planId });
      };
    }
    const btnCancel = document.getElementById("bms4-pd-follow-cancel");
    if (btnCancel) {
      btnCancel.onclick = () => {
        _pdFollowCtx.composing = false;
        renderFollowAside({ kind: "dept", id: planId });
      };
    }
    const btnSave = document.getElementById("bms4-pd-follow-save");
    if (btnSave) {
      btnSave.onclick = () => {
        const ta = document.getElementById("bms4-pd-follow-text");
        const text = ta ? ta.value.trim() : "";
        if (!text) return toast("请填写跟进内容", false);
        const u = BMS4.getRoleUser && BMS4.getRoleUser();
        if (!BMS4.addPlanFollowUp) return toast("跟进能力未就绪", false);
        BMS4.addPlanFollowUp(planId, text, u && u.id);
        _pdFollowCtx.composing = false;
        toast("已新增跟进");
        renderFollowAside({ kind: "dept", id: planId });
      };
    }
  }

  function renderFollowAside(opts) {
    const o = opts || {};
    const box = document.getElementById("bms4-pd-follow");
    const hint = document.getElementById("bms4-pd-follow-hint");
    if (!box) return;
    _pdFollowCtx.kind = o.kind || "";
    _pdFollowCtx.id = o.id || "";
    if (hint) {
      hint.textContent =
        o.kind === "company" ? "下属一级部门计划跟进汇总（只读）" : "每条跟进均记录时间；可多次新增";
    }

    if (o.kind === "company") {
      const roots = (o.roots || []).slice();
      const cards = [];
      roots.forEach((p) => {
        const list = BMS4.listPlanFollowUps ? BMS4.listPlanFollowUps(p.id) : [];
        list.forEach((fu) => {
          cards.push({ fu, title: (p.dept || "") + " · " + p.name, at: fu.createdAt || "" });
        });
      });
      cards.sort((a, b) => String(b.at).localeCompare(String(a.at)));
      box.innerHTML = cards.length
        ? cards.map((c) => followCardHtml(c.fu, c.title)).join("")
        : `<div class="text-sm text-slate-400 py-8 text-center leading-relaxed">下属部门计划暂无跟进记录<br/>请打开具体部门计划新增</div>`;
      return;
    }

    const planId = o.id;
    const list = BMS4.listPlanFollowUps ? BMS4.listPlanFollowUps(planId) : [];
    const editable = canEditFollowNow();
    const composing = !!_pdFollowCtx.composing && editable;

    let head = "";
    if (editable) {
      head = composing
        ? `<div class="rounded-xl border border-teal-200 bg-white p-3 mb-3">
            <div class="text-xs font-medium text-slate-700 mb-2">新增跟进</div>
            <textarea id="bms4-pd-follow-text" class="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-white min-h-[110px] resize-y" placeholder="填写本次跟进内容…"></textarea>
            <div class="flex gap-2 mt-2">
              <button type="button" id="bms4-pd-follow-save" class="flex-1 text-sm px-3 py-2 rounded-xl text-white" style="background:#0f766e">确认新增</button>
              <button type="button" id="bms4-pd-follow-cancel" class="text-sm px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600">取消</button>
            </div>
          </div>`
        : `<button type="button" id="bms4-pd-follow-add" class="w-full mb-3 text-sm px-3 py-2.5 rounded-xl border border-dashed border-teal-300 bg-teal-50/60 text-teal-800 hover:bg-teal-50 inline-flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-plus text-[11px]"></i>新增跟进
          </button>`;
    }

    const body = list.length
      ? list.map((fu) => followCardHtml(fu)).join("")
      : `<div class="rounded-xl border border-dashed border-slate-200 bg-white px-3 py-8 text-center">
          <div class="text-sm text-slate-400">暂无跟进记录</div>
          ${
            editable && !composing
              ? `<button type="button" id="bms4-pd-follow-add-empty" class="mt-3 text-sm text-teal-700 hover:underline">点击新增第一条</button>`
              : !editable
                ? `<div class="text-[11px] text-slate-300 mt-1">无编辑权限</div>`
                : ""
          }
        </div>`;

    box.innerHTML = head + body;
    bindFollowCompose(planId);
    const emptyAdd = document.getElementById("bms4-pd-follow-add-empty");
    if (emptyAdd) {
      emptyAdd.onclick = () => {
        _pdFollowCtx.composing = true;
        renderFollowAside({ kind: "dept", id: planId });
      };
    }
  }

  function bindPlanDetailEditHits(kind, id) {
    const root = document.getElementById("bms4-plan-detail-modal");
    if (!root) return;
    const goEdit = () => {
      closePlanDetail();
      requestEditPlan(id, kind);
    };
    root.querySelectorAll("[data-pd-edit]").forEach((el) => {
      el.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        goEdit();
      };
    });
    const titleEl = document.getElementById("bms4-pd-title");
    if (titleEl) {
      titleEl.classList.add("detail-edit-hit");
      titleEl.title = "点击编辑";
      titleEl.style.display = "inline-block";
      titleEl.onclick = (e) => {
        e.stopPropagation();
        goEdit();
      };
    }
  }

  function fillCompanyPlanDetail(cp) {
    ensureRowOpsStyles();
    const plans = BMS4.PLAN_ITEMS.filter((p) => p.companyPlanId === cp.id);
    const roots = plans.filter((p) => !p.parentId);
    const planIds = new Set(plans.map((p) => p.id));
    const tasks = BMS4.taskItems.filter((t) => planIds.has(t.annualId));
    const done = tasks.filter((t) => t.status === "已完成" || t.status === "已关闭").length;
    const pct = BMS4.clampPct(cp.progressPct);
    const hit = 'data-pd-edit="1"';
    document.getElementById("bms4-pd-bread").textContent = "公司计划";
    document.getElementById("bms4-pd-title").textContent = cp.name;
    document.getElementById("bms4-pd-sub").textContent =
      "手填整体进度 " + pct + "% · 关联任务完成 " + done + "/" + tasks.length + " · 点击字段可编辑";
    document.getElementById("bms4-pd-actions").innerHTML = "";
    document.getElementById("bms4-pd-body").innerHTML = `
      <div class="rounded-xl border border-slate-200 p-4">
        <div class="text-sm font-medium text-slate-800 mb-3">基本信息</div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          ${metaItem("类型", '<span class="inline-flex px-2 py-0.5 rounded text-xs border bg-sky-50 text-sky-700 border-sky-100">年度</span>')}
          ${metaItem("优先级", escapeHtmlLite(cp.priority || "—"), hit)}
          ${metaItem("状态", statusBadge(cp.status || "—"), hit)}
          ${metaItem("责任人", escapeHtmlLite(cp.owner || "—"), hit)}
          ${metaItem("开始日", escapeHtmlLite(cp.startDate || "—"), hit)}
          ${metaItem("结束日", escapeHtmlLite(cp.endDate || "—"), hit)}
          ${metaItem("整体进度", `<span class="font-semibold tabular-nums">${pct}%</span>`, hit)}
          ${metaItem("承接部门计划", roots.length + " 条一级 / 共 " + plans.length + " 条")}
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100">
          <div class="text-[11px] text-slate-400">进展说明</div>
          <div class="text-sm text-slate-800 mt-1 whitespace-pre-wrap leading-relaxed detail-edit-hit" data-pd-edit="1" title="点击编辑">${escapeHtmlLite(
            cp.progress || "—"
          )}</div>
        </div>
      </div>
      ${renderPlanDetailChildren("部门计划（一级）", roots)}
      ${renderPlanDetailTasks(tasks)}`;
    _pdCtx = { kind: "company", id: cp.id, roots: roots };
    _pdTimelineTab = "urge";
    _pdFollowCtx.composing = false;
    renderPlanDetailSide();
    renderFollowAside({ kind: "company", id: cp.id, roots: roots });
    bindPlanDetailEditHits("company", cp.id);
  }

  function fillDeptPlanDetail(p) {
    ensureRowOpsStyles();
    const cp = BMS4.COMPANY_PLANS.find((c) => c.id === p.companyPlanId);
    const parent = p.parentId ? BMS4.planById(p.parentId) : null;
    const kids = BMS4.planChildren(p.id);
    const underIds = BMS4.planDescendantIds(p.id);
    const tasks = BMS4.taskItems.filter((t) => t.annualId === p.id || underIds.includes(t.annualId));
    const directTasks = BMS4.taskItems.filter((t) => t.annualId === p.id);
    const done = tasks.filter((t) => t.status === "已完成" || t.status === "已关闭").length;
    const owner = BMS4.userById(p.ownerId);
    const helpers = (p.helperIds || [])
      .map((id) => {
        const u = BMS4.userById(id);
        return u ? u.name : "";
      })
      .filter(Boolean);
    const st = BMS4.resolvePlanStatus(p);
    const pct = BMS4.clampPct(p.progressPct);
    const path = BMS4.planPathLabel(p.id) || p.name;
    const hit = 'data-pd-edit="1"';
    document.getElementById("bms4-pd-bread").innerHTML =
      (cp
        ? planNameLink(cp.name, {
            id: cp.id,
            kind: "company",
            className: "text-teal-700 hover:underline",
          })
        : "公司计划") +
      (parent
        ? ' <span class="text-slate-300">/</span> ' +
          planNameLink(parent.name, {
            id: parent.id,
            kind: "dept",
            className: "text-teal-700 hover:underline",
          })
        : "") +
      ' <span class="text-slate-300">/</span> 当前';
    document.getElementById("bms4-pd-title").textContent = p.name;
    document.getElementById("bms4-pd-sub").textContent =
      (p.dept || "") + " · 路径 " + path + " · 任务完成 " + done + "/" + tasks.length + " · 点击字段可编辑";
    document.getElementById("bms4-pd-actions").innerHTML = "";
    document.getElementById("bms4-pd-body").innerHTML = `
      <div class="rounded-xl border border-slate-200 p-4">
        <div class="text-sm font-medium text-slate-800 mb-3">基本信息</div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          ${metaItem("类型", '<span class="inline-flex px-2 py-0.5 rounded text-xs border bg-slate-50 text-slate-600 border-slate-200">部门计划</span>')}
          ${metaItem("归属公司计划", cp ? planNameLink(cp.name, { id: cp.id, kind: "company" }) : "—")}
          ${metaItem("上级计划", parent ? planNameLink(parent.name, { id: parent.id, kind: "dept" }) : "（一级）")}
          ${metaItem("部门", escapeHtmlLite(p.dept || "—"), hit)}
          ${metaItem("优先级", escapeHtmlLite(p.priority || "—"), hit)}
          ${metaItem("状态", statusBadge(st), hit)}
          ${metaItem("责任人", owner ? escapeHtmlLite(owner.name) : "—", hit)}
          ${metaItem("配合人", helpers.length ? escapeHtmlLite(helpers.join("、")) : "—", hit)}
          ${metaItem("开始日", escapeHtmlLite(p.startDate || "—"), hit)}
          ${metaItem("结束日", escapeHtmlLite(p.endDate || "—"), hit)}
          ${metaItem("进度", `<span class="font-semibold tabular-nums">${pct}%</span>`, hit)}
          ${metaItem("直属任务", directTasks.length + " 条（含下级共 " + tasks.length + "）")}
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100">
          <div class="text-[11px] text-slate-400">进展说明</div>
          <div class="text-sm text-slate-800 mt-1 whitespace-pre-wrap leading-relaxed detail-edit-hit" data-pd-edit="1" title="点击编辑">${escapeHtmlLite(
            p.progress || "—"
          )}</div>
        </div>
      </div>
      ${renderPlanDetailChildren("下级计划", kids)}
      ${renderPlanDetailTasks(tasks)}`;
    _pdCtx = { kind: "dept", id: p.id, roots: [] };
    _pdTimelineTab = "urge";
    _pdFollowCtx.composing = false;
    renderPlanDetailSide();
    renderFollowAside({ kind: "dept", id: p.id });
    bindPlanDetailEditHits("dept", p.id);
  }

  function openPlanDetail(id, kind) {
    if (!id || typeof BMS4 === "undefined") return;
    const root = ensurePlanDetailModal();
    let type = kind || resolvePlanKind(id);
    if (type === "company") {
      const cp = BMS4.COMPANY_PLANS.find((c) => c.id === id);
      if (!cp) {
        toast("未找到该公司计划", false);
        return;
      }
      fillCompanyPlanDetail(cp);
    } else {
      const p = BMS4.planById(id);
      if (!p) {
        const cp = BMS4.COMPANY_PLANS.find((c) => c.id === id);
        if (cp) fillCompanyPlanDetail(cp);
        else {
          toast("未找到该计划", false);
          return;
        }
      } else fillDeptPlanDetail(p);
    }
    exitModalFullscreen(root);
    root.classList.remove("hidden");
    root.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closePlanDetail() {
    const root = document.getElementById("bms4-plan-detail-modal");
    if (!root) return;
    exitModalFullscreen(root);
    root.classList.add("hidden");
    root.classList.remove("flex");
    document.body.style.overflow = "";
  }

  function ensureTaskDetailModal() {
    let root = document.getElementById("bms4-task-detail-modal");
    if (root) return root;
    root = document.createElement("div");
    ensureModalFsStyles();
    root.id = "bms4-task-detail-modal";
    root.className = "fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-6 bms4-modal-overlay";
    root.innerHTML = `
      <div class="absolute inset-0 bg-slate-900/45" data-task-detail-close></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 bms4-modal-panel">
        <div class="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0">
          <div class="min-w-0">
            <div class="text-[11px] text-slate-400" id="bms4-td-bread"></div>
            <h3 class="text-lg font-semibold text-slate-900 leading-snug mt-0.5" id="bms4-td-title">任务详情</h3>
            <p class="text-xs text-slate-500 mt-1" id="bms4-td-sub"></p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-bms4-modal-fs title="全屏展示">
              <i class="fa-solid fa-expand"></i>
            </button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-task-detail-close title="关闭">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
        <div class="px-5 py-2 border-b border-slate-50 flex flex-wrap gap-2 shrink-0" id="bms4-td-actions"></div>
        <div class="flex-1 overflow-y-auto px-5 py-4 space-y-4" id="bms4-td-body"></div>
        <div class="px-5 py-3 border-t border-slate-100 flex justify-end shrink-0 bg-slate-50/80">
          <button type="button" class="text-sm px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-600" data-task-detail-close>关闭</button>
        </div>
      </div>`;
    document.body.appendChild(root);
    wireModalFullscreen(root, root.querySelector(".bms4-modal-panel"));
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-task-detail-close]")) closeTaskDetail();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || root.classList.contains("hidden")) return;
      const panel = root.querySelector(".bms4-modal-panel");
      if (panel && panel.classList.contains("is-modal-fs")) {
        exitModalFullscreen(root);
        return;
      }
      closeTaskDetail();
    });
    return root;
  }

  function taskMetaItem(label, val, editAttrs) {
    const body = editAttrs ? wrapDetailEditHit(val, editAttrs) : val;
    return `<div><div class="text-[11px] text-slate-400">${label}</div><div class="text-sm text-slate-800 mt-0.5">${body}</div></div>`;
  }

  function renderTaskOpLogsLite(taskId) {
    const logs =
      BMS4.getTaskChangeLogs && typeof BMS4.getTaskChangeLogs === "function"
        ? BMS4.getTaskChangeLogs(taskId)
        : [];
    const body = logs.length
      ? logs
          .map((l, i) => {
            const isLast = i === logs.length - 1;
            return `<div class="flex gap-3">
              <div class="flex flex-col items-center shrink-0 w-3">
                <span class="w-2.5 h-2.5 rounded-full bg-teal-600 mt-1.5 ring-2 ring-teal-100"></span>
                ${isLast ? "" : '<span class="flex-1 w-px bg-slate-200 my-1"></span>'}
              </div>
              <div class="pb-4 min-w-0 flex-1">
                <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <div class="text-sm text-slate-800">
                    <span class="font-medium">${escapeHtmlLite(l.field || "变更")}</span>
                    <span class="text-slate-400 mx-1">·</span>
                    <span class="text-slate-500">${escapeHtmlLite(l.from || "—")}</span>
                    <span class="text-slate-400 mx-1">→</span>
                    <span class="text-slate-800 font-medium">${escapeHtmlLite(l.to || "—")}</span>
                  </div>
                  <div class="text-[11px] text-slate-400 whitespace-nowrap">${escapeHtmlLite(l.at || "")} · ${escapeHtmlLite(
              l.operator || "—"
            )}</div>
                </div>
                ${
                  l.note
                    ? `<div class="text-xs text-slate-500 mt-1 leading-relaxed">${escapeHtmlLite(l.note)}</div>`
                    : ""
                }
              </div>
            </div>`;
          })
          .join("")
      : `<div class="px-1 py-6 text-center text-sm text-slate-400">暂无操作记录</div>`;
    return `<div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between items-center gap-2">
        <span>操作记录</span>
        <span class="text-xs text-slate-400 font-normal">共 ${logs.length} 条 · 只读</span>
      </div>
      <div class="px-4 pt-3 max-h-64 overflow-y-auto">${body}</div>
    </div>`;
  }

  function fillTaskDetail(t, opts) {
    opts = opts || {};
    ensureRowOpsStyles();
    const isTemp = BMS4.isTempTask ? BMS4.isTempTask(t) : !t.annualId;
    const ou = BMS4.userById(t.ownerId);
    const plan = !isTemp && t.annualId ? BMS4.planById(t.annualId) : null;
    const parent = t.parentId ? BMS4.taskItems.find((x) => x.id === t.parentId) : null;
    const kids = BMS4.taskItems.filter((x) => x.parentId === t.id);
    const atts = Array.isArray(t.attachments) ? t.attachments : [];
    const hours = BMS4.taskWorkHours ? BMS4.taskWorkHours(t) : 0;
    const canEdit = typeof opts.onEdit === "function";
    const hit = canEdit ? 'data-td-edit="1"' : "";
    document.getElementById("bms4-td-bread").textContent = isTemp ? "临时任务" : "关联计划任务";
    document.getElementById("bms4-td-title").textContent = t.name;
    document.getElementById("bms4-td-sub").textContent =
      (t.dept || "") +
      " · " +
      (ou ? ou.name : "—") +
      " · " +
      (t.status || "—") +
      (canEdit ? " · 点击字段可编辑" : "");

    let actions = "";
    if (typeof opts.onDelete === "function") {
      actions += `<button type="button" class="text-sm px-3 py-1.5 rounded-xl border border-rose-100 bg-white text-rose-600" id="bms4-td-del"><i class="fa-regular fa-trash-can mr-1"></i>删除</button>`;
    }
    if (!canEdit) {
      actions += `<a href="任务管理_page.html" class="text-sm px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-teal-700">去任务管理</a>`;
    }
    document.getElementById("bms4-td-actions").innerHTML = actions;

    document.getElementById("bms4-td-body").innerHTML = `
      <div class="rounded-xl border border-slate-200 p-4">
        <div class="text-sm font-medium text-slate-800 mb-3">基本信息</div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          ${taskMetaItem(
            "类别",
            isTemp
              ? '<span class="inline-flex px-2 py-0.5 rounded text-xs border bg-slate-50 text-slate-600 border-slate-200">临时</span>'
              : '<span class="inline-flex px-2 py-0.5 rounded text-xs border bg-slate-50 text-slate-600 border-slate-200">关联计划</span>'
          )}
          ${taskMetaItem(
            "关联计划",
            plan ? planNameLink(plan.name, { id: plan.id, kind: "dept" }) : "—",
            hit
          )}
          ${taskMetaItem("上级任务", parent ? escapeHtmlLite(parent.name) : "—", hit)}
          ${taskMetaItem("任务类型", escapeHtmlLite(t.taskType || "其他"), hit)}
          ${taskMetaItem("优先级", escapeHtmlLite(t.priority || "—"), hit)}
          ${taskMetaItem("状态", statusBadge(t.status), hit)}
          ${taskMetaItem("处理人", ou ? escapeHtmlLite(ou.name) : "—", hit)}
          ${taskMetaItem("来源", escapeHtmlLite(t.source || "—"), hit)}
          ${taskMetaItem(
            "开始日",
            escapeHtmlLite((BMS4.taskStartDate && BMS4.taskStartDate(t)) || t.startDate || "—"),
            hit
          )}
          ${taskMetaItem(
            "结束日",
            escapeHtmlLite((BMS4.taskEndDate && BMS4.taskEndDate(t)) || t.endDate || t.deadline || "—"),
            hit
          )}
          ${taskMetaItem("耗费工时", hours ? hours + "h" : "—")}
          ${taskMetaItem("创建时间", escapeHtmlLite(t.createdAt || "—"))}
          ${taskMetaItem("子任务", kids.length + " 条")}
          ${taskMetaItem("部门", escapeHtmlLite(t.dept || "—"), hit)}
        </div>
      </div>
      <div class="rounded-xl border border-slate-200 p-4">
        <div class="text-sm font-medium text-slate-800 mb-2">完成情况说明</div>
        <div class="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed${
          canEdit ? " detail-edit-hit" : ""
        }" ${canEdit ? 'data-td-edit="1" title="点击编辑"' : ""}>${escapeHtmlLite(t.completionNote || "—")}</div>
      </div>
      <div class="rounded-xl border border-slate-200 p-4">
        <div class="text-sm font-medium text-slate-800 mb-2">备注</div>
        <div class="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed${
          canEdit ? " detail-edit-hit" : ""
        }" ${canEdit ? 'data-td-edit="1" title="点击编辑"' : ""}>${escapeHtmlLite(t.remark || "—")}</div>
      </div>
      <div class="rounded-xl border border-slate-200 overflow-hidden">
        <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
          <span>附件</span><span class="text-xs text-slate-400 font-normal">共 ${atts.length} 个 · 仅文件名</span>
        </div>
        <div class="px-4 py-3">
          ${
            atts.length
              ? `<ul class="space-y-2 text-sm text-slate-700">${atts
                  .map(
                    (a) =>
                      `<li class="flex items-center gap-2"><i class="fa-regular fa-file text-slate-400"></i><span>${escapeHtmlLite(
                        a.name || a
                      )}</span></li>`
                  )
                  .join("")}</ul>`
              : '<div class="text-sm text-slate-400 py-4 text-center">暂无附件</div>'
          }
        </div>
      </div>
      ${renderTaskOpLogsLite(t.id)}`;

    const goEdit = () => {
      closeTaskDetail();
      if (typeof opts.onEdit === "function") opts.onEdit(t.id);
      else requestEditTask(t.id);
    };
    const root = document.getElementById("bms4-task-detail-modal");
    if (canEdit && root) {
      const titleEl = document.getElementById("bms4-td-title");
      if (titleEl) {
        titleEl.classList.add("detail-edit-hit");
        titleEl.title = "点击编辑";
        titleEl.style.display = "inline-block";
        titleEl.onclick = (e) => {
          e.stopPropagation();
          goEdit();
        };
      }
      root.querySelectorAll("[data-td-edit]").forEach((el) => {
        el.onclick = (e) => {
          if (e.target.closest("a")) return;
          e.preventDefault();
          e.stopPropagation();
          goEdit();
        };
      });
    }
    const delBtn = document.getElementById("bms4-td-del");
    if (delBtn && typeof opts.onDelete === "function") {
      delBtn.onclick = () => opts.onDelete(t.id);
    }
  }

  /** 任务详情大弹窗；opts: { onEdit?, onDelete? } */
  function openTaskDetail(id, opts) {
    if (!id || typeof BMS4 === "undefined") return;
    const t = BMS4.taskItems.find((x) => x.id === id);
    if (!t) {
      toast("未找到该任务", false);
      return;
    }
    const root = ensureTaskDetailModal();
    fillTaskDetail(t, opts || {});
    exitModalFullscreen(root);
    root.classList.remove("hidden");
    root.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeTaskDetail() {
    const root = document.getElementById("bms4-task-detail-modal");
    if (!root) return;
    exitModalFullscreen(root);
    root.classList.add("hidden");
    root.classList.remove("flex");
    document.body.style.overflow = "";
  }

  /** 可点击任务名称 → 大弹窗详情 */
  function taskNameLink(text, opts) {
    opts = opts || {};
    const id = opts.id;
    if (!id) return escapeHtmlLite(text == null ? "—" : text);
    const cls =
      opts.className || "text-teal-700 hover:underline cursor-pointer font-medium leading-snug";
    const title = opts.title != null ? opts.title : "查看任务详情";
    return (
      `<a href="javascript:void(0)" role="button" class="${cls}" title="${escapeAttr(title)}" ` +
      `data-task-detail="${escapeAttr(id)}" ` +
      `onclick="event.preventDefault();event.stopPropagation();BMSUI.openTaskDetail(this.getAttribute('data-task-detail'))">` +
      `${escapeHtmlLite(text == null ? "—" : text)}</a>`
    );
  }

  function toast(msg, ok) {
    let el = document.getElementById("bms4-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "bms4-toast";
      el.className =
        "fixed top-4 right-4 z-[100] hidden px-4 py-3 rounded-xl text-sm text-white shadow-lg";
      document.body.appendChild(el);
    }
    el.style.background = ok === false ? "#ef4444" : "#0f766e";
    el.textContent = msg;
    el.classList.remove("hidden");
    setTimeout(() => el.classList.add("hidden"), 2200);
  }

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    const panel =
      m.querySelector(":scope > .relative") ||
      m.querySelector(".relative.bg-white") ||
      m.querySelector(".bg-white.rounded-2xl");
    if (panel) wireModalFullscreen(m, panel);
    exitModalFullscreen(m);
    m.classList.remove("hidden");
    m.classList.add("flex");
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    exitModalFullscreen(m);
    m.classList.add("hidden");
    m.classList.remove("flex");
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const openFs = document.querySelector(".bms4-modal-panel.is-modal-fs");
    if (!openFs) return;
    const host = openFs.closest(".bms4-modal-overlay, .fixed.inset-0");
    if (host && !host.classList.contains("hidden")) {
      exitModalFullscreen(host);
      e.stopPropagation();
    }
  });

  /** 优先打开本版本目录内自包含 prd.html（与 docs 同步）；pages 下用 ../prd.html */
  function prdDocHref() {
    const p = String(location.pathname || location.href || "").replace(/\\/g, "/");
    if (/\/pages\//i.test(p)) return "../prd.html";
    return "prd.html";
  }

  function mount() {
    const user = BMS4.getRoleUser();
    const nav = NAV[user.role] || NAV["员工"];
    const main = document.getElementById("page-main");
    const root = document.getElementById("app-root");
    if (!root || !main) return;

    let navHtml = "";
    nav.forEach((g) => {
      navHtml += `<div class="px-4 pt-4 pb-1 text-[11px] uppercase tracking-wider text-slate-500">${g.group}</div>`;
      g.items.forEach((it) => {
        const active = it.id === pageId;
        navHtml += `<a href="${it.href}" class="mx-2 mb-1 flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm ${
          active ? "bg-teal-700 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }"><i class="fa-solid ${it.icon} w-4 text-center opacity-80"></i><span>${it.name}</span></a>`;
      });
    });

    const opts = BMS4.USERS.map(
      (u) =>
        `<option value="${u.id}" ${u.id === user.id ? "selected" : ""}>${u.role} · ${u.name}（${u.dept}）</option>`
    ).join("");

    root.innerHTML = `
      <div class="min-h-screen flex bg-slate-50 text-slate-800">
        <aside class="w-60 shrink-0 bg-slate-900 text-slate-200 flex flex-col">
          <div class="px-4 py-5 border-b border-slate-800">
            <div class="text-white font-semibold text-sm">经营管理系统</div>
            <div class="text-xs text-slate-400 mt-1">v4.2.0 · PC 原型</div>
          </div>
          <nav class="flex-1 overflow-y-auto pb-4">${navHtml}</nav>
          <div class="mt-auto border-t border-slate-800 px-3 py-3 space-y-1">
            <a href="${prdDocHref()}" target="_blank" rel="noopener"
              class="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-teal-300 hover:bg-slate-800 hover:text-teal-200">
              <i class="fa-solid fa-book-open w-4 text-center opacity-80"></i><span>本版 PRD</span>
            </a>
            <a href="../index.html" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-400 hover:bg-slate-800 hover:text-white">
              <i class="fa-solid fa-arrow-left w-4 text-center opacity-80"></i><span>返回版本入口</span>
            </a>
          </div>
        </aside>
        <div class="flex-1 min-w-0 flex flex-col">
          <header class="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 gap-4">
            <div class="text-sm font-medium text-slate-900">${title}</div>
            <div class="flex items-center gap-3">
              <button type="button" id="btnResetDemo" class="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-teal-700 hover:border-teal-200 bg-white" title="清除本机演示改动，恢复初始种子数据">恢复演示种子</button>
              <label class="text-xs text-slate-500">视角切换</label>
              <select id="roleSwitch" class="text-sm border border-slate-200 rounded-xl px-3 py-1.5 bg-white max-w-xs">${opts}</select>
            </div>
          </header>
          <main class="flex-1 overflow-auto">
            <div class="max-w-7xl mx-auto px-6 py-6" id="shell-content"></div>
          </main>
        </div>
      </div>`;

    const shell = document.getElementById("shell-content");
    shell.appendChild(main);
    main.classList.remove("hidden");

    document.getElementById("roleSwitch").addEventListener("change", (e) => {
      BMS4.setRoleUser(e.target.value);
      location.reload();
    });
    const btnReset = document.getElementById("btnResetDemo");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        if (!confirm("确认恢复演示种子？本机已编辑的演示数据将被清除。")) return;
        if (BMS4.resetDemoData) BMS4.resetDemoData();
        toast("已恢复演示种子");
        setTimeout(() => location.reload(), 400);
      });
    }
  }

  /** 表尾行操作样式（注入一次）：右侧三点菜单 */
  function ensureRowOpsStyles() {
    if (document.getElementById("bms4-row-ops-style")) return;
    const style = document.createElement("style");
    style.id = "bms4-row-ops-style";
    style.textContent = `
      .row-ops { display: inline-flex; align-items: center; white-space: nowrap; position: relative; vertical-align: middle; margin-left: 2px; }
      .row-ops-more { position: relative; display: inline-flex; align-items: center; }
      .row-ops-toggle {
        width: 22px; height: 22px; border: none; border-radius: 6px; background: transparent;
        color: #94a3b8; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
        font-size: 13px; line-height: 1; padding: 0; vertical-align: middle;
      }
      .row-ops-toggle:hover { background: #f1f5f9; color: #0f766e; }
      .row-ops-more.is-open .row-ops-toggle { background: #ecfdf5; color: #0f766e; }
      .row-ops-menu {
        position: absolute; left: 0; top: calc(100% + 4px); z-index: 50; min-width: 140px;
        background: #fff; border: 1px solid #e8eaed; border-radius: 10px;
        box-shadow: 0 8px 24px rgba(15,23,42,0.12); padding: 6px; display: none;
      }
      .row-ops-more.is-open .row-ops-menu { display: block; }
      .row-ops-menu-item {
        width: 100%; text-align: left; border: none; background: transparent; border-radius: 8px;
        padding: 8px 10px; font-size: 13px; color: #334155; cursor: pointer; display: block;
      }
      .row-ops-menu-item:hover { background: #f1f5f9; }
      .row-ops-menu-item.is-danger { color: #c5221f; }
      .row-ops-menu-item.is-danger:hover { background: #fef2f2; }
      .detail-edit-hit {
        cursor: pointer; border-radius: 6px; padding: 2px 4px; margin: -2px -4px;
        transition: background 0.12s ease;
      }
      .detail-edit-hit:hover { background: #f0fdfa; box-shadow: inset 0 0 0 1px #99f6e4; }
      .detail-edit-hit::after {
        content: "\\f303"; font-family: "Font Awesome 6 Free"; font-weight: 900;
        font-size: 10px; color: #94a3b8; margin-left: 6px; opacity: 0;
      }
      .detail-edit-hit:hover::after { opacity: 1; color: #0f766e; }
    `;
    document.head.appendChild(style);
    if (!window.__bms4RowOpsDocBound) {
      window.__bms4RowOpsDocBound = true;
      document.addEventListener("click", () => {
        document.querySelectorAll(".row-ops-more.is-open").forEach((el) => el.classList.remove("is-open"));
      });
    }
  }

  /**
   * 表尾行操作：右侧三点 ⋯，点击展开菜单（不含「查看」）
   * items: [{ label, attrs?, danger? }]
   */
  function rowOpsHtml(items) {
    ensureRowOpsStyles();
    const list = (items || []).filter((it) => it && it.label && String(it.label).trim() !== "查看");
    if (!list.length) return "";
    const menuItems = list
      .map((it) => {
        const danger = it.danger ? " is-danger" : "";
        return `<button type="button" class="row-ops-menu-item${danger}" ${it.attrs || ""}>${escapeHtmlLite(
          it.label
        )}</button>`;
      })
      .join("");
    return `<div class="row-ops"><span class="row-ops-more" data-ops-more>
      <button type="button" class="row-ops-toggle" data-ops-toggle title="更多操作" aria-label="更多操作">
        <i class="fa-solid fa-ellipsis"></i>
      </button>
      <div class="row-ops-menu">${menuItems}</div>
    </span></div>`;
  }

  function bindRowOps(root) {
    ensureRowOpsStyles();
    const scope = root || document;
    scope.querySelectorAll("[data-ops-toggle]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const wrap = btn.closest("[data-ops-more]");
        if (!wrap) return;
        const open = wrap.classList.contains("is-open");
        document.querySelectorAll(".row-ops-more.is-open").forEach((el) => el.classList.remove("is-open"));
        if (!open) wrap.classList.add("is-open");
      };
    });
    // 菜单项点击后收起
    scope.querySelectorAll(".row-ops-menu-item").forEach((btn) => {
      const prev = btn.onclick;
      btn.addEventListener("click", () => {
        const wrap = btn.closest("[data-ops-more]");
        if (wrap) wrap.classList.remove("is-open");
      });
    });
  }

  function requestEditPlan(id, kind) {
    window.dispatchEvent(
      new CustomEvent("bms4:request-edit-plan", { detail: { id: id, kind: kind || "dept" } })
    );
  }

  function requestEditTask(id) {
    window.dispatchEvent(new CustomEvent("bms4:request-edit-task", { detail: { id: id } }));
  }

  function wrapDetailEditHit(html, attrs) {
    ensureRowOpsStyles();
    return `<span class="detail-edit-hit" ${attrs || ""} title="点击编辑">${html}</span>`;
  }

  window.BMSUI = {
    statusBadge,
    toast,
    openModal,
    closeModal,
    mount,
    resolvePlanKind,
    planDetailHref,
    planNameLink,
    openPlanDetail,
    closePlanDetail,
    taskNameLink,
    openTaskDetail,
    closeTaskDetail,
    rowOpsHtml,
    bindRowOps,
    requestEditPlan,
    requestEditTask,
    wrapDetailEditHit,
    escapeAttr,
    escapeHtml: escapeHtmlLite,
  };

  document.addEventListener("DOMContentLoaded", mount);
})();
