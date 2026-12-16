/* V4.1.0 企微推送配置：群消息 + 智能机器人；模板可勾选方式；不记流水 */
(function (global) {
  const KEY = "bms_v410_wecom_push_v2";

  const TPL_CODES = ["M01", "M02", "M04", "M05", "M06", "M07", "M08", "M09", "M10", "M11"];

  /** 与消息模板「触发说明」列共用的触发参数（周报/月报/临期） */
  const SCHEDULE_DEFAULT = {
    weekDay: "5",
    weekTime: "17:00",
    monthLastDays: 3,
    nearDueDays: 3,
  };

  const DEFAULT = {
    group: {
      enabled: true,
      name: "催办群机器人",
      webhook: "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=demo-group",
      remark: "群消息：仅配置 Webhook",
    },
    smart: {
      enabled: true,
      name: "催办智能机器人",
      corpId: "",
      agentId: "",
      secret: "",
      remark: "智能机器人：向对应责任人个人发送",
    },
    schedule: Object.assign({}, SCHEDULE_DEFAULT),
    templates: {
      M01: {
        code: "M01",
        name: "催办待回复",
        priority: "P0",
        trigger: "发起/再次催办时",
        triggerKind: "none",
        enabled: true,
        channels: { group: false, smart: true },
        body:
          "【催办】{姓名}，您好：\n{发起人}向您发起催办「{标题}」。\n要求：{要求说明}\n期望回复日：{期望日}\n关联：{关联}\n请尽快在系统中回复未完成原因、纠偏措施与可兑现节点。\n{链接}\n—— 经营管理系统",
      },
      M02: {
        code: "M02",
        name: "催办已回复待复检",
        priority: "P0",
        trigger: "催办回复提交后",
        triggerKind: "none",
        enabled: true,
        channels: { group: false, smart: true },
        body:
          "【催办复检】{姓名}，您好：\n{对象姓名}已回复催办「{标题}」。\n请及时复检（通过/退回）。\n{链接}\n—— 经营管理系统",
      },
      M04: {
        code: "M04",
        name: "周报待填提醒",
        priority: "P0",
        trigger: "每周固定日提醒未提交周报",
        triggerKind: "week",
        enabled: true,
        channels: { group: true, smart: false },
        body:
          "【周报提醒】{姓名}，您好：\n{周次}工作周报尚未提交，请尽快完成填报。\n部门：{部门}\n{链接}\n—— 经营管理系统",
      },
      M05: {
        code: "M05",
        name: "月报待确认提醒",
        priority: "P0",
        trigger: "月末最后几天提醒未确认月报",
        triggerKind: "month",
        enabled: true,
        channels: { group: true, smart: false },
        body:
          "【月报提醒】{姓名}，您好：\n{月份}工作月报待您确认，请在窗口期内完成。\n{链接}\n—— 经营管理系统",
      },
      M06: {
        code: "M06",
        name: "任务临期提醒",
        priority: "P0",
        trigger: "任务进入临期且未闭环",
        triggerKind: "near",
        enabled: true,
        channels: { group: false, smart: true },
        body:
          "【任务临期】{姓名}，您好：\n任务「{标题}」将于 {截止日} 到期（剩余 {剩余天数} 天），当前未闭环，请及时推进。\n关联：{关联}\n{链接}\n—— 经营管理系统",
      },
      M07: {
        code: "M07",
        name: "任务逾期提醒",
        priority: "P0",
        trigger: "任务已逾期且未闭环（超期后触发）",
        triggerKind: "overdue",
        enabled: true,
        channels: { group: false, smart: true },
        body:
          "【任务逾期】{姓名}，您好：\n任务「{标题}」已逾期（截止日 {截止日}），请尽快处理并更新进展。\n关联：{关联}\n{链接}\n—— 经营管理系统",
      },
      M08: {
        code: "M08",
        name: "计划临期提醒",
        priority: "P1",
        trigger: "计划进入临期",
        triggerKind: "near",
        enabled: true,
        channels: { group: false, smart: true },
        body:
          "【计划临期】{姓名}，您好：\n计划「{标题}」将于 {截止日} 结束（剩余 {剩余天数} 天），请关注推进。\n{链接}\n—— 经营管理系统",
      },
      M09: {
        code: "M09",
        name: "督办事项提醒",
        priority: "P1",
        trigger: "督办下达/临期",
        triggerKind: "near",
        enabled: true,
        channels: { group: false, smart: true },
        body:
          "【督办】{姓名}，您好：\n您有督办事项「{标题}」，截止/期望日：{期望日}。\n请及时处理。\n{链接}\n—— 经营管理系统",
      },
      M10: {
        code: "M10",
        name: "催办超时未回复",
        priority: "P1",
        trigger: "期望回复日已过仍待回复",
        triggerKind: "overdue",
        enabled: true,
        channels: { group: false, smart: true },
        body:
          "【催办超时】{姓名}，您好：\n催办「{标题}」已超过期望回复日 {期望日}，仍待回复，请尽快处理。\n{链接}\n—— 经营管理系统",
      },
      M11: {
        code: "M11",
        name: "转派通知",
        priority: "P1",
        trigger: "任务转派成功",
        triggerKind: "none",
        enabled: true,
        channels: { group: false, smart: true },
        body:
          "【任务转派】{姓名}，您好：\n任务「{标题}」已转派给您，请及时接手并推进。\n原责任人：{原责任人}\n{链接}\n—— 经营管理系统",
      },
    },
  };

  function normalizeSchedule(raw) {
    const s = Object.assign({}, SCHEDULE_DEFAULT, raw || {});
    return {
      weekDay: String(s.weekDay != null ? s.weekDay : SCHEDULE_DEFAULT.weekDay),
      weekTime: s.weekTime || SCHEDULE_DEFAULT.weekTime,
      monthLastDays: Math.max(1, Math.min(15, Number(s.monthLastDays) || 3)),
      nearDueDays: Math.max(1, Math.min(30, Number(s.nearDueDays) || 3)),
    };
  }

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT));
      const data = JSON.parse(raw);
      data.group = Object.assign({}, DEFAULT.group, data.group || {});
      data.smart = Object.assign({}, DEFAULT.smart, data.smart || {});
      data.schedule = normalizeSchedule(data.schedule);
      data.templates = Object.assign({}, DEFAULT.templates, data.templates || {});
      TPL_CODES.forEach((code) => {
        const base = DEFAULT.templates[code];
        const t = data.templates[code] || base;
        t.channels = Object.assign({ group: false, smart: false }, base.channels, t.channels || {});
        data.templates[code] = Object.assign({}, base, t, {
          channels: t.channels,
          triggerKind: t.triggerKind || base.triggerKind || "none",
        });
      });
      return data;
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT));
    }
  }

  function write(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  global.BMS410 = {
    KEY,
    TPL_CODES,
    SCHEDULE_DEFAULT,
    get() {
      return read();
    },
    getSchedule() {
      return normalizeSchedule(read().schedule);
    },
    saveGroup(patch) {
      const data = read();
      data.group = Object.assign({}, data.group, patch);
      write(data);
      return data.group;
    },
    saveSmart(patch) {
      const data = read();
      data.smart = Object.assign({}, data.smart, patch);
      write(data);
      return data.smart;
    },
    saveSchedule(patch) {
      const data = read();
      data.schedule = normalizeSchedule(Object.assign({}, data.schedule, patch || {}));
      write(data);
      return data.schedule;
    },
    saveTemplate(code, patch) {
      const data = read();
      if (!data.templates[code]) return null;
      data.templates[code] = Object.assign({}, data.templates[code], patch);
      if (patch.channels) {
        data.templates[code].channels = Object.assign({}, data.templates[code].channels, patch.channels);
      }
      if (patch.schedule) {
        data.schedule = normalizeSchedule(Object.assign({}, data.schedule, patch.schedule));
      }
      write(data);
      return { template: data.templates[code], schedule: data.schedule };
    },
    reset() {
      localStorage.removeItem("bms_v410_wecom_push_v1");
      write(JSON.parse(JSON.stringify(DEFAULT)));
      return read();
    },
    fill(tpl, map) {
      return String(tpl || "").replace(/\{([^}]+)\}/g, (_, k) => (map[k] != null ? String(map[k]) : ""));
    },
  };
})(window);
