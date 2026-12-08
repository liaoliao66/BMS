/* CRM 弹窗工具：模板打开 / Toast / 页脚 */
(function (global) {
  function ensureHost() {
    let host = document.getElementById("crm-modal-host");
    if (host) return host;
    host = document.createElement("div");
    host.id = "crm-modal-host";
    document.body.appendChild(host);
    return host;
  }

  function showToast(msg, type) {
    if (global.BMS && typeof BMS.toast === "function") {
      BMS.toast(msg, type === "error" ? "error" : type === "warn" ? "warn" : "info");
      return;
    }
    const el = document.createElement("div");
    el.className = "fixed top-4 right-4 z-[100] px-4 py-2.5 rounded-xl text-sm text-white shadow-lg " +
      (type === "error" ? "bg-rose-600" : type === "warn" ? "bg-amber-600" : "bg-slate-800");
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2200);
  }

  function modalFooter(cancelText, okText, okClass, okAction) {
    const cls = okClass || "bg-teal-600 hover:bg-teal-700 text-white";
    return '<button type="button" data-close-modal class="px-5 py-2.5 border border-slate-200 rounded-xl text-sm hover:bg-white">' +
      (cancelText || "取消") + "</button>" +
      '<button type="button" class="px-5 py-2.5 rounded-xl text-sm ' + cls + '" onclick="' + (okAction || "") + '">' +
      (okText || "保存") + "</button>";
  }

  function closeModal() {
    const host = document.getElementById("crm-modal-host");
    if (host) host.innerHTML = "";
  }

  function openModalFromTemplate(tplId, opts) {
    opts = opts || {};
    const tpl = document.getElementById(tplId);
    if (!tpl) {
      showToast("弹窗模板不存在：" + tplId, "error");
      return;
    }
    const sizeMap = { sm: "max-w-md", md: "max-w-xl", lg: "max-w-3xl", xl: "max-w-4xl" };
    const size = sizeMap[opts.size] || sizeMap.lg;
    const host = ensureHost();
    const wrap = document.createElement("div");
    wrap.id = "crm-dynamic-modal";
    wrap.setAttribute("data-modal", "");
    wrap.className = "fixed inset-0 z-50 flex items-center justify-center p-4";
    wrap.innerHTML =
      '<div class="absolute inset-0 bg-slate-900/40" data-close-modal></div>' +
      '<div class="relative bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] w-full ' + size +
      ' max-h-[90vh] overflow-hidden flex flex-col">' +
      '<div class="shrink-0 px-6 py-4 border-b flex justify-between items-center">' +
      '<h3 class="text-lg font-semibold">' + (opts.title || "") + "</h3>" +
      '<button type="button" data-close-modal class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400"><i class="fa-solid fa-xmark"></i></button>' +
      "</div>" +
      '<div class="flex-1 overflow-y-auto px-6 py-5 crm-modal-body"></div>' +
      (opts.footer
        ? '<div class="shrink-0 px-6 py-4 border-t flex flex-wrap gap-2 justify-end bg-slate-50/80">' + opts.footer + "</div>"
        : "") +
      "</div>";
    host.innerHTML = "";
    host.appendChild(wrap);
    const body = wrap.querySelector(".crm-modal-body");
    body.appendChild(tpl.content.cloneNode(true));
    wrap.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", closeModal);
    });
    if (global.BMS && typeof BMS.enhanceModal === "function") {
      try { BMS.enhanceModal(wrap); } catch (e) { /* ignore */ }
    }
  }

  // 样式：表单字段
  if (!document.getElementById("crm-modal-style")) {
    const style = document.createElement("style");
    style.id = "crm-modal-style";
    style.textContent =
      ".crm-field{display:flex;flex-direction:column;gap:4px}" +
      ".crm-label{font-size:12px;color:#64748b}" +
      ".crm-req{color:#e11d48}" +
      ".crm-field input,.crm-field select,.crm-field textarea{" +
      "border:1px solid #e2e8f0;border-radius:0.75rem;padding:0.55rem 0.75rem;font-size:13px;outline:none;background:#fff}" +
      ".crm-field input:focus,.crm-field select:focus,.crm-field textarea:focus{" +
      "border-color:#99f6e4;box-shadow:0 0 0 3px rgba(15,118,110,.12)}";
    document.head.appendChild(style);
  }

  global.showToast = showToast;
  global.modalFooter = modalFooter;
  global.closeModal = closeModal;
  global.openModalFromTemplate = openModalFromTemplate;
})(window);
