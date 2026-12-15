/* v4.2.0 PC 壳 · 企微推送配置（无流水、无演示） */
(function () {
  const NAV = [
    {
      group: "企微推送",
      items: [
        { id: "robot", name: "通道配置", href: "企微机器人配置_page.html", icon: "fa-sliders" },
        { id: "tpl", name: "消息模板", href: "推送消息模板_page.html", icon: "fa-file-lines" },
      ],
    },
  ];

  function toast(msg, type) {
    let el = document.getElementById("bms410-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "bms410-toast";
      el.className =
        "fixed top-4 right-4 z-[100] max-w-sm px-4 py-2.5 rounded-xl text-sm text-white shadow-lg hidden";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.background = type === "error" || type === "warn" ? "#b91c1c" : "#0f766e";
    if (type === "warn") el.style.background = "#b45309";
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function renderShell() {
    const page = document.body.getAttribute("data-page") || "";
    const title = document.body.getAttribute("data-title") || "v4.2.0";
    const root = document.getElementById("app-root");
    const main = document.getElementById("page-main");
    if (!root || !main) return;

    const navHtml = NAV.map((g) => {
      const items = g.items
        .map((it) => {
          const on = it.id === page;
          return `<a href="${it.href}" class="flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${
            on ? "bg-teal-700 text-white" : "text-slate-600 hover:bg-slate-100"
          }"><i class="fa-solid ${it.icon} w-4 text-center opacity-80"></i><span>${it.name}</span></a>`;
        })
        .join("");
      return `<div class="mb-4"><p class="px-3 mb-1 text-[11px] font-medium text-slate-400 uppercase tracking-wide">${g.group}</p>${items}</div>`;
    }).join("");

    root.innerHTML = `
      <div class="min-h-screen flex bg-slate-50 text-slate-800">
        <aside class="w-56 shrink-0 border-r border-slate-200 bg-white flex flex-col">
          <div class="px-4 py-4 border-b border-slate-100">
            <p class="text-xs text-slate-400">v4.2.0</p>
            <p class="text-sm font-semibold text-slate-900 mt-0.5">企微推送</p>
            <p class="text-[11px] text-slate-400 mt-1 leading-relaxed">群消息 · 智能机器人</p>
          </div>
          <nav class="flex-1 overflow-y-auto p-2">${navHtml}</nav>
          <div class="p-3 border-t border-slate-100 space-y-1">
            <a href="../index.html" class="block text-xs text-teal-700 hover:underline px-2 py-1">版本入口</a>
            <a href="../../index.html" class="block text-xs text-slate-500 hover:underline px-2 py-1">返回大厅</a>
          </div>
        </aside>
        <div class="flex-1 min-w-0 flex flex-col">
          <header class="h-14 shrink-0 border-b border-slate-200 bg-white px-6 flex items-center justify-between">
            <h1 class="text-base font-semibold text-slate-900">${title}</h1>
            <span class="text-xs text-slate-400">只提醒 · 不打开企微</span>
          </header>
          <main class="flex-1 overflow-y-auto p-6" id="shell-main"></main>
        </div>
      </div>`;
    document.getElementById("shell-main").appendChild(main);
    main.classList.remove("hidden");
  }

  window.BMSUI = { toast: toast };
  document.addEventListener("DOMContentLoaded", renderShell);
})();

