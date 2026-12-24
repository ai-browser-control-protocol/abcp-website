/**
 * "Solutions" chapter copy — the rewrite of the former How-it-works page.
 *
 * The page covers browser environments, the Chromium engine, page reading,
 * action records and reusable scripts.
 *
 * zh and en are authored here. ja/ko currently reuse the English object (the
 * same fallback the homepage uses); the locale team can replace those two
 * objects without touching the components.
 */
import type { Locale } from "./types";

export interface SolutionsCopy {
  seo: { title: string; description: string };
  hero: {
    title: string;
    lead: string;
  };
  environment: {
    kicker: string;
    title: string;
    lead: string;
    bullets: string[];
    chartTitle: string;
    chartBars: { headless: string; adapter: string; webcross: string };
    chartNote: string;
    geoTitle: string;
    pickLabel: string;
    siteSeesTitle: string;
    siteSees: {
      connection: string;
      connectionValue: string;
      city: string;
      cityValue: string;
      timezone: string;
      timezoneValue: string;
      language: string;
      languageValue: string;
    };
  };
  engine: {
    kicker: string;
    title: string;
    lead: string;
    bullets: string[];
    diagramTitle: string;
    /** `hop` is the short label printed on the native execution line. */
    direct: { label: string; sub: string; agent: string; kernel: string; note: string; hop: string };
    shim: { label: string; sub: string; agent: string; adapter: string; protocol: string; kernel: string; note: string };
    speedTitle: string;
    speedRows: { webcross: string; legacy: string };
    speedValues: { webcross: string; legacy: string };
    speedNote: string;
  };
  semantic: {
    kicker: string;
    title: string;
    lead: string;
    bullets: string[];
    panelPills: [string, string, string];
    overview: string;
    overviewCurrent: string;
    scope: string;
    main: string;
    status: string;
    target: string;
    change: string;
    detail: string;
    /** Thumbnail rows of the element-detail card, e.g. 类型/按钮. */
    changeRows: [string, string];
    detailRows: { key: string; value: string }[];
    detailHead: string;
    tokenLabel: string;
    tokenUnit: string;
    tokenNote: string;
    /** Page view vs full-page-DOM compression story (the section's core claim). */
    compression: {
      title: string;
      dom: { label: string; value: string; unit: string };
      tree: { label: string; value: string; unit: string };
      ratioLabel: string;
      ratioValue: string;
      note: string;
      /** Short labels used inside the compressed-tree diagram. */
      diagramDom: string;
      diagramTree: string;
      keptLabel: string;
      droppedLabel: string;
    };
  };
  evidence: {
    mockup: {
      workspace: string;
      windows: string;
      assistant: string;
      system: string;
      settings: string;
      guide: string;
      access: string;
      invite: string;
      disconnected: string;
      available: string;
      login: string;
      back: string;
      open: string;
      publish: string;
      pageSource: string;
      popup: string;
      sourceTab: string;
      searchTabs: string;
      closedTabs: string;
      actions: string;
      navigation: string;
      newest: string;
      oldest: string;
      updated: string;
      done: string;
      workflow: string;
      operations: string;
      details: string;
      readFields: string;
      checkPost: string;
      checkBinding: string;
    };
    kicker: string;
    title: string;
    lead: string;
    bullets: string[];
    imageAlt: string;
    caption: string;
    checkpoint: {
      confirm: string;
      replay: string;
      pending: string;
      resumed: string;
      prompt: string;
      result: string;
    };
    callouts: { title: string; text: string }[];
  };
  script: {
    kicker: string;
    title: string;
    lead: string;
    bullets: string[];
    steps: { title: string; text: string }[];
    flowChain: string[];
    card: {
      enabled: string;
      title: string;
      description: string;
      site: string;
      runBtn: string;
      runningBtn: string;
      rerunBtn: string;
      collapseBtn: string;
      flipToCode: string;
      flipToVisual: string;
      statusDone: string;
      statusRunning: string;
      statusPending: string;
      summaryRunning: string;
      summaryDone: string;
      items: { title: string; text: string }[];
    };
    codeCaption: string;
    codeNote: string;
  };
}

const zh: SolutionsCopy = {
  seo: {
    title: "解决方案",
    description:
      "了解 WebCross 的浏览器环境、Chromium 内核、页面读取、操作记录和可复用脚本。",
  },
  hero: {
    title: "开口就能用，\n更安全、更懂 Agent",
    lead: "告别繁琐脚本与复杂配置，用自然语言交代任务即可开跑。WebCross 原生面向 Agent 设计，精简页面信息、直驱真实浏览器执行；会话与环境数据本地隔离保存，每一步有迹可循、敏感步骤由你确认。",
  },
  environment: {
    kicker: "Isolation",
    title: "每个业务窗口，自带完整的独立运行环境",
    lead: "我们不靠浏览器插件打补丁，而是基于 Chromium 内核原生实现按窗口隔离：每个业务窗口拥有独立的会话、本地存储、语言、时区与网络配置，多账号与多区域任务并行互不干扰。",
    bullets: [
      "自研 Chromium 内核，原生保障标准桌面渲染与接口一致性",
      "每个窗口独立会话与网络配置，多业务账号互不串用",
      "语言、时区与区域设置自动对齐，适配多地区站点运行",
    ],
    chartTitle: "复杂现代网页场景下的兼容与稳定运行率",
    chartBars: {
      headless: "无头模式 (Headless)",
      adapter: "常规浏览器 + 外部适配",
      webcross: "WebCross 独立环境",
    },
    chartNote: "复杂单页应用与动态页面下的参考示意，非特定站点实测；实际表现取决于目标网页结构与任务类型。",
    geoTitle: "多地区环境一致性预览",
    pickLabel: "选择国家 / 地区",
    siteSeesTitle: "网站看到的信息",
    siteSees: {
      connection: "网络",
      connectionValue: "德国 · 标准区域网络",
      city: "城市",
      cityValue: "纽伦堡",
      timezone: "时区",
      timezoneValue: "Europe/Berlin",
      language: "语言",
      languageValue: "de-DE",
    },
  },
  engine: {
    kicker: "Engine",
    title: "定制 Chromium，让浏览器直接听懂 AI",
    lead: "传统方案靠外挂插件和工具在中间反复“翻译”，既慢又容易卡壳。WebCross 将页面读取与操作能力原生内置于浏览器，AI 指令直达，响应更快更稳。",
    bullets: [
      "基于定制 Chromium 内核，把看页面与操作做成浏览器自带能力",
      "常规操作无需外挂插件或调试通道，少绕弯路更稳妥",
      "弹窗、文件选择与下载由浏览器原生感知，复杂页面不易失灵",
    ],
    diagramTitle: "浏览器原生执行 vs 外挂插件 / 工具遥控",
    direct: {
      label: "WebCross",
      sub: "定制 Chromium 内核 · 原生内置",
      agent: "操作指令",
      kernel: "浏览器内核",
      note: "浏览器自带执行能力 · 无需外挂插件或调试通道",
      hop: "原生直达",
    },
    shim: {
      label: "Chrome",
      sub: "+ 外部插件 / 自动化工具",
      agent: "操作指令",
      adapter: "外部插件 / 脚本",
      protocol: "调试协议转接",
      kernel: "Chrome 内核",
      note: "层层转译 · 多轮往返确认，等待更多",
    },
    speedTitle: "同一条任务链 · 耗时示意",
    speedRows: { webcross: "WebCross", legacy: "Chrome + 外挂" },
    speedValues: { webcross: "更短", legacy: "较长" },
    speedNote: "相对耗时示意，仅供参考。减少中间转接环节可明显降低操作等待，实际总耗时仍取决于网页加载、网络环境与任务复杂度。",
  },
  semantic: {
    kicker: "Page Engine",
    title: "自研页面引擎：只把 Agent 需要的信息交给它",
    lead: "整页 DOM 动辄几十万字符，直接交给模型又慢又贵。WebCross 自研页面引擎自动滤掉样式、脚本与隐藏内容，只提炼页面视图——信息量减少 85%，查状态也不用重读整页。",
    bullets: [
      "自动拆分操作与正文视图，过滤多余代码",
      "整页内容精简 85%，大页面按需查阅不占上下文",
      "页面未变直接复用，查局部状态不用重读整页",
    ],
    panelPills: ["页面全景", "页面变化", "元素详情"],
    overview: "页面全景",
    overviewCurrent: "当前页面",
    scope: "页面范围 · 完整",
    main: "主内容",
    status: "状态 · 可见",
    target: "可操作目标",
    change: "页面变化",
    detail: "元素详情",
    changeRows: ["− 状态 · 等待", "+ 状态 · 就绪"],
    detailRows: [
      { key: "类型", value: "按钮" },
      { key: "状态", value: "可见" },
      { key: "操作", value: "点击" },
    ],
    detailHead: "元素详情",
    tokenLabel: "首次探索 vs 复用页面视图",
    tokenUnit: "tokens / 次",
    tokenNote: "复用已沉淀的页面视图与 Workflow，Token 参考量级。",
    compression: {
      title: "页面视图 vs 整页 DOM",
      dom: { label: "整页 DOM", value: "412K", unit: "字符" },
      tree: { label: "页面视图", value: "62K", unit: "字符" },
      ratioLabel: "页面信息剔除",
      ratioValue: "85%",
      note: "压缩后只剩原来的 15%，但足以完成点击、输入与页面判断——被砍掉的那部分，模型本来也用不上。",
      diagramDom: "整页 DOM",
      diagramTree: "页面视图",
      keptLabel: "保留：可操作元素 · 控件状态 · 正文内容",
      droppedLabel: "丢弃：样式 · 脚本 · 隐藏节点",
    },
  },
  evidence: {
    mockup: {
      workspace: "工作区",
      windows: "窗口",
      assistant: "AI 助手",
      system: "系统",
      settings: "设置",
      guide: "指南",
      access: "外部连接",
      invite: "复制连接指令",
      disconnected: "未连接",
      available: "可调用",
      login: "登录",
      back: "返回",
      open: "进入窗口",
      publish: "发布新贴文",
      pageSource: "页面来源",
      popup: "弹窗打开",
      sourceTab: "来自标签页 x.com",
      searchTabs: "搜索标签页",
      closedTabs: "已关闭标签页",
      actions: "动作记录",
      navigation: "导航历史",
      newest: "最新优先",
      oldest: "最早优先",
      updated: "最近更新: 04:44 PM",
      done: "已完成",
      workflow: "执行详情",
      operations: "18 个操作",
      details: "查看详情",
      readFields: "读取页面可见字段，确认为「发布新贴文」编辑区而不是信息流首页",
      checkPost: "确认发布按钮可用：Post 按钮已启用，无禁用遮罩或二次确认",
      checkBinding: "确认绑定页面当前状态（是否 x.com 发布页、是否有未保存草稿/弹窗）",
    },
    kicker: "Audit Trail",
    title: "每一步都有据可查，关键步骤始终在你手里",
    lead: "页面动作按任务与时间串成完整证据链：方法、用途、状态与可审阅的输入、结果、错误摘要都在同一条链上。敏感节点自动暂停请求确认，确认后从断点继续。",
    bullets: [],
    imageAlt: "WebCross 客户端的发布新贴文页面：x.com 页面来源、动作记录列表，以及一条等待人工接管的提示。",
    caption: "WebCross 客户端 · 发布新贴文",
    checkpoint: {
      confirm: "确认并继续", replay: "重新演示", pending: "待确认", resumed: "已恢复",
      prompt: "发布前暂停，等待你确认草稿内容。",
      result: "草稿内容已确认，任务从断点继续。",
    },
    callouts: [
      {
        title: "人工接管卡点",
        text: "敏感节点自动暂停并请求确认，处理完成后从断点继续，任务链条无需重启",
      },
      {
        title: "记录浏览器导航与动作历史",
        text: "页面跳转、方法调用、输入与结果都按时间串在同一条链上，可随时回溯",
      },
      {
        title: "状态可见",
        text: "已完成 / 进行中 / 需确认一眼分辨，关键步骤始终在你手里",
      },
    ],
  },
  script: {
    kicker: "Workflows",
    title: "把重复操作，存成可复用工作流",
    lead: "不用写代码，也不用画流程图。AI 跑通一次即可存成工作流，下次打开网站直接复用。",
    bullets: [],
    steps: [
      { title: "跑通即存", text: "AI 做完一次自动保存，不用写代码。" },
      { title: "按站点复用", text: "打开对应网站即用，页面微调也能自动适配。" },
      { title: "跨页串联", text: "多个网页按顺序连成一条流程，一次跑完。" },
    ],
    flowChain: ["打开发布页", "自动发帖", "写入表格"],
    card: {
      enabled: "已启用",
      title: "发布新贴文",
      description: "打开 x.com 发布页，自动填入内容、提交并回传结果。",
      site: "x.com",
      runBtn: "让 AI 运行",
      runningBtn: "运行中…",
      rerunBtn: "重新运行",
      collapseBtn: "收起",
      flipToCode: "查看代码",
      flipToVisual: "返回卡片",
      statusDone: "已完成",
      statusRunning: "执行中",
      statusPending: "待执行",
      summaryRunning: "按预设步骤自动执行中…",
      summaryDone: "执行完成 · 2.4s",
      items: [
        { title: "打开页面", text: "前往发布页并等待就绪" },
        { title: "填写内容", text: "自动填入贴文正文" },
        { title: "点击发布", text: "点击「发布」按钮提交" },
        { title: "收回结果", text: "读取已发布内容传给下一步" },
      ],
    },
    codeCaption: "post-to-x/src/main.js",
    codeNote: "",
  },
};

const en: SolutionsCopy = {
  seo: {
    title: "Solutions",
    description:
      "Explore browser environments, the Chromium engine, page reading, action history and reusable scripts in WebCross.",
  },
  hero: {
    title: "Just say what you need.\nSafer, built for agents.",
    lead: "Skip brittle scripts and heavy setup—describe your task in plain language and go. Built natively for agents, WebCross trims page noise and drives a real desktop browser directly, keeping session and profile data isolated locally with full history and human approval on sensitive steps.",
  },
  environment: {
    kicker: "Isolation",
    title: "Every workspace window runs in its own isolated environment",
    lead: "No fragile browser extensions. We build on Chromium to isolate sessions, storage, locale, timezone, and network configuration per window so multi-account and multi-region workflows stay cleanly separated.",
    bullets: [
      "Custom Chromium engine for standard desktop rendering and API consistency",
      "Dedicated session storage and network configuration per window",
      "Automatic locale, timezone, and region alignment for localized web apps",
    ],
    chartTitle: "Task stability across complex modern web apps",
    chartBars: {
      headless: "Headless mode",
      adapter: "Stock browser + external adapter",
      webcross: "WebCross isolated window",
    },
    chartNote: "Illustrative reference across complex dynamic web pages, not a site-specific benchmark; actual results depend on page structure and task design.",
    geoTitle: "Regional environment alignment preview",
    pickLabel: "Select a country or region",
    siteSeesTitle: "What the site sees",
    siteSees: {
      connection: "Connection",
      connectionValue: "DE · regional network",
      city: "City",
      cityValue: "Nuremberg",
      timezone: "Timezone",
      timezoneValue: "Europe/Berlin",
      language: "Language",
      languageValue: "de-DE",
    },
  },
  engine: {
    kicker: "Engine",
    title: "Custom Chromium built to understand AI",
    lead: "Traditional tools translate every step through external plugins, adding lag and friction. WebCross builds page reading and actions straight into the browser — fewer detours, faster and steadier runs.",
    bullets: [
      "Built on a custom Chromium engine with page reading and actions built in",
      "Routine tasks need no external extensions or debug bridges",
      "Popups, file pickers, and downloads are handled natively on complex pages",
    ],
    diagramTitle: "Native browser execution vs external plugins & tools",
    direct: {
      label: "WebCross",
      sub: "Custom Chromium · built-in",
      agent: "Action",
      kernel: "Browser Engine",
      note: "Built-in execution · no external plugin or debug bridge",
      hop: "Native",
    },
    shim: {
      label: "Chrome",
      sub: "+ External plugin / tool",
      agent: "Action",
      adapter: "Plugin / Script",
      protocol: "Debug Bridge",
      kernel: "Chrome Engine",
      note: "Extra translation layers · more round trips and waiting",
    },
    speedTitle: "Time illustration for the same task",
    speedRows: { webcross: "WebCross", legacy: "Chrome + Plugin" },
    speedValues: { webcross: "Shorter", legacy: "Longer" },
    speedNote: "Relative timing illustration for reference only. Cutting out extra translation layers reduces action overhead, while total task time still depends on page loading, network conditions, and task complexity.",
  },
  semantic: {
    kicker: "Page Engine",
    title: "Custom Page Engine: send your agent only what it needs",
    lead: "A full DOM can run to hundreds of thousands of characters, making models slow and costly. WebCross’s custom page engine filters out styles, scripts, and hidden markup into a compact page view — cutting 85% of page data, with no need to re-read the whole page just to check state.",
    bullets: [
      "Splits controls and reading text into clean views, dropping extra markup",
      "Cuts page data by 85%, with on-demand reading for large pages",
      "Reuses unchanged views and checks control state without re-reading the page",
    ],
    panelPills: ["Page overview", "Page changes", "Element detail"],
    overview: "Page overview",
    overviewCurrent: "Current page",
    scope: "Page scope · complete",
    main: "Main content",
    status: "Status · visible",
    target: "Ready to act",
    change: "Page changes",
    detail: "Element detail",
    changeRows: ["− status · waiting", "+ status · ready"],
    detailRows: [
      { key: "Type", value: "Button" },
      { key: "Status", value: "Visible" },
      { key: "Action", value: "Click" },
    ],
    detailHead: "Element detail",
    tokenLabel: "First exploration vs reused page view",
    tokenUnit: "tokens / run",
    tokenNote: "Order-of-magnitude reference when reusing a saved page view and workflow.",
    compression: {
      title: "Page view vs. full-page DOM",
      dom: { label: "Full-page DOM", value: "412K", unit: "chars" },
      tree: { label: "Page view", value: "62K", unit: "chars" },
      ratioLabel: "Page info removed",
      ratioValue: "85%",
      note: "What survives is 15% of the original size — enough to click, type and judge the page. The part that was cut is the part the model never needed.",
      diagramDom: "Full DOM",
      diagramTree: "Page View",
      keptLabel: "Kept: interactive controls · state · readable content",
      droppedLabel: "Dropped: styles · scripts · hidden nodes",
    },
  },
  evidence: {
    mockup: {
      workspace: "Workspace",
      windows: "Windows",
      assistant: "AI assistant",
      system: "System",
      settings: "Settings",
      guide: "Guide",
      access: "Connections",
      invite: "Copy command",
      disconnected: "Disconnected",
      available: "Ready",
      login: "Sign in",
      back: "Back",
      open: "Open window",
      publish: "Compose a post",
      pageSource: "Page origin",
      popup: "Opened by popup",
      sourceTab: "From tab x.com",
      searchTabs: "Search tabs",
      closedTabs: "Closed tabs",
      actions: "Action log",
      navigation: "Navigation history",
      newest: "Newest first",
      oldest: "Oldest first",
      updated: "Updated at 4:44 PM",
      done: "Completed",
      workflow: "Execution details",
      operations: "18 actions",
      details: "View details",
      readFields: "Read the visible fields and confirmed the new-post composer is open",
      checkPost: "Confirmed the Post button is enabled and no overlay or extra confirmation is blocking it",
      checkBinding: "Checked the linked page for the x.com composer, unsaved drafts, and pop-ups",
    },
    kicker: "Audit Trail",
    title: "Review every action and approve key steps",
    lead: "Page actions are chained by task and time: method, purpose, status, plus reviewable input, result and error summaries in one evidence chain. Sensitive checkpoints pause for a human, then resume from the breakpoint.",
    bullets: [],
    imageAlt: "The WebCross client publish-post view on x.com: page source, the action-record list, and a human-takeover prompt.",
    caption: "WebCross client · Publish post",
    checkpoint: {
      confirm: "Confirm and resume", replay: "Replay demo", pending: "Awaiting review", resumed: "Resumed",
      prompt: "Paused before publishing so you can review the draft.",
      result: "Draft confirmed. The task resumed at the checkpoint.",
    },
    callouts: [
      {
        title: "Human checkpoint",
        text: "Sensitive steps pause and ask for confirmation, then resume from the breakpoint without restarting the chain",
      },
      {
        title: "Navigation and action history",
        text: "Page transitions, method calls, inputs and results are chained by time and can be traced back at any point",
      },
      {
        title: "Visible status",
        text: "Done / running / needs review at a glance — critical steps stay yours",
      },
    ],
  },
  script: {
    kicker: "Workflows",
    title: "Turn repeat tasks into reusable workflows",
    lead: "No coding and no flowcharts. Let AI finish a task once, save it as a workflow, and reuse it whenever you open the site.",
    bullets: [],
    steps: [
      { title: "Save after one run", text: "Saved automatically once AI completes it — no coding needed." },
      { title: "Reuse by site", text: "Ready as soon as the site opens, and adapts to small page changes." },
      { title: "Chain across pages", text: "Connect multiple sites in order to finish the full task in one run." },
    ],
    flowChain: ["Open composer", "Publish post", "Log to sheet"],
    card: {
      enabled: "Enabled",
      title: "Publish new post",
      description: "Opens the x.com composer, fills the draft, publishes, and returns the result.",
      site: "x.com",
      runBtn: "Run with AI",
      runningBtn: "Running…",
      rerunBtn: "Run again",
      collapseBtn: "Collapse",
      flipToCode: "View code",
      flipToVisual: "Back to card",
      statusDone: "Done",
      statusRunning: "Running",
      statusPending: "Queued",
      summaryRunning: "Running saved steps…",
      summaryDone: "Completed · 2.4s",
      items: [
        { title: "Open page", text: "Go to composer and wait until ready" },
        { title: "Fill content", text: "Enter the post draft automatically" },
        { title: "Click publish", text: "Click the Post button to submit" },
        { title: "Capture result", text: "Read the published post for the next step" },
      ],
    },
    codeCaption: "post-to-x/src/main.js",
    codeNote: "",
  },
};

const ja: SolutionsCopy = {
  seo: {
    title: "ソリューション",
    description:
      "WebCross のブラウザー環境、Chromium エンジン、ページの読み取り、操作履歴、再利用できるスクリプトをご紹介します。",
  },
  hero: {
    title: "自然な言葉で動かせる、\n安全でエージェントに最適",
    lead: "面倒なスクリプトや複雑な設定は不要です。自然な言葉でタスクを伝えるだけで動き出します。エージェント向けに設計された WebCross は、必要なページ情報だけを抽出して実ブラウザーを直接操作。セッションと環境データはローカルに分離保存され、すべての履歴を追跡でき、重要な手順はあなたが確認できます。",
  },
  environment: {
    kicker: "Isolation",
    title: "ウィンドウごとに完結する独立した実行環境",
    lead: "拡張機能による場当たり的な調整に頼らず、Chromium エンジン層でセッション、ローカルストレージ、言語、タイムゾーン、ネットワーク設定をウィンドウ単位で分離します。",
    bullets: [
      "独自の Chromium エンジンで標準的なデスクトップ互換性を確保",
      "ウィンドウごとに独立したセッションとネットワーク設定を保持",
      "言語・タイムゾーン・地域設定を揃え、多地域サイトでも安定動作",
    ],
    chartTitle: "複雑なモダン Web アプリでの安定動作率",
    chartBars: {
      headless: "ヘッドレスモード",
      adapter: "通常ブラウザー + 外部アダプター",
      webcross: "WebCross 独立環境",
    },
    chartNote: "複雑な動的 Web ページにおける参考イメージです。実際の結果は対象サイトの構成やタスク内容によって異なります。",
    geoTitle: "多地域環境の整合性プレビュー",
    pickLabel: "国・地域を選択",
    siteSeesTitle: "サイトから見える情報",
    siteSees: {
      connection: "接続回線",
      connectionValue: "ドイツ · 地域ネットワーク",
      city: "都市",
      cityValue: "ニュルンベルク",
      timezone: "タイムゾーン",
      timezoneValue: "Europe/Berlin",
      language: "言語",
      languageValue: "de-DE",
    },
  },
  engine: {
    kicker: "Engine",
    title: "カスタム Chromium で AI をそのまま理解",
    lead: "従来の方式は外部拡張やツールが間に入って翻訳を繰り返すため、遅く止まりがちです。WebCross はページ読み取りと操作をブラウザに標準内蔵し、AI の指示をそのまま速く安定して実行します。",
    bullets: [
      "カスタム Chromium をベースに、ページ読み取りと操作を標準内蔵",
      "通常操作に外部拡張機能やデバッグ接続は不要",
      "ポップアップ・ファイル選択・ダウンロードもブラウザ側で確実に把握",
    ],
    diagramTitle: "ブラウザ内蔵実行 vs 外部拡張・ツール連携",
    direct: {
      label: "WebCross",
      sub: "カスタム Chromium · 標準内蔵",
      agent: "操作指示",
      kernel: "ブラウザエンジン",
      note: "ブラウザ内蔵の実行機能 · 外部拡張やデバッグ接続なし",
      hop: "ネイティブ",
    },
    shim: {
      label: "Chrome",
      sub: "+ 外部拡張 / 自動化ツール",
      agent: "操作指示",
      adapter: "外部拡張 / スクリプト",
      protocol: "デバッグ中継",
      kernel: "Chrome エンジン",
      note: "多段の中継と往復確認 · 待ち時間が増加",
    },
    speedTitle: "同じタスクの流れ · 所要時間イメージ",
    speedRows: { webcross: "WebCross", legacy: "Chrome + 外部拡張" },
    speedValues: { webcross: "短め", legacy: "長め" },
    speedNote: "相対的な所要時間のイメージです。中継を減らすことで操作の待ち時間を抑えられますが、実際の全体時間はページ読み込み・通信環境・タスクの複雑さに左右されます。",
  },
  semantic: {
    kicker: "Page Engine",
    title: "独自ページエンジンで必要な情報だけを読み取る",
    lead: "ページ全体の DOM は数十万文字に及ぶため、そのままモデルに渡すと遅く高コストになります。WebCross の独自ページエンジンはスタイルやスクリプト、非表示要素を除いてページビューに要約し、情報量を 85% 削減。状態確認のたびにページ全体を読み直す必要もありません。",
    bullets: [
      "操作要素と本文のビューを分けて抽出し、余分なコードを除外",
      "ページ情報を 85% 削減し、大きなページも必要な部分だけ参照",
      "変更がなければ既存ビューを再利用し、局所的な状態確認も全体再読込なし",
    ],
    panelPills: ["ページの全体像", "ページの変更点", "要素の詳細"],
    overview: "ページの全体像",
    overviewCurrent: "現在のページ",
    scope: "対象範囲 · ページ全体",
    main: "メインコンテンツ",
    status: "状態 · 表示中",
    target: "操作対象",
    change: "ページの変更点",
    detail: "要素の詳細",
    changeRows: ["− 状態 · 待機中", "+ 状態 · 準備完了"],
    detailRows: [
      { key: "種類", value: "ボタン" },
      { key: "状態", value: "表示中" },
      { key: "操作", value: "クリック" },
    ],
    detailHead: "要素の詳細",
    tokenLabel: "初回の探索とページビュー再利用の比較",
    tokenUnit: "トークン / 回",
    tokenNote: "記録したページビューとワークフローを再利用した場合の、おおよそのトークン使用量です。",
    compression: {
      title: "ページビューとページ全体の DOM を比較",
      dom: { label: "ページ全体の DOM", value: "412K", unit: "文字" },
      tree: { label: "ページビュー", value: "62K", unit: "文字" },
      ratioLabel: "削減されたページ情報",
      ratioValue: "85%",
      note: "情報量は元の 15% まで減ります。クリックや入力、ページの状態判断に必要な情報は残ります。",
      diagramDom: "ページ全体の DOM",
      diagramTree: "ページビュー",
      keptLabel: "保持 · 操作対象、コントロール状態、本文コンテンツ",
      droppedLabel: "除外 · スタイル、スクリプト、非表示ノード",
    },
  },
  evidence: {
    mockup: {
      workspace: "ワークスペース",
      windows: "ウィンドウ",
      assistant: "AI アシスタント",
      system: "システム",
      settings: "設定",
      guide: "ガイド",
      access: "外部接続",
      invite: "接続コマンド",
      disconnected: "未接続",
      available: "利用可能",
      login: "ログイン",
      back: "戻る",
      open: "ウィンドウを開く",
      publish: "新規投稿",
      pageSource: "ページの作成元",
      popup: "ポップアップで開く",
      sourceTab: "元のタブ x.com",
      searchTabs: "タブを検索",
      closedTabs: "閉じたタブ",
      actions: "操作ログ",
      navigation: "ナビゲーション履歴",
      newest: "新しい順",
      oldest: "古い順",
      updated: "最終更新 16:44",
      done: "完了",
      workflow: "実行の詳細",
      operations: "18 件の操作",
      details: "詳細を見る",
      readFields: "表示中の項目を読み、新規投稿の入力画面であることを確認",
      checkPost: "投稿ボタンが有効で、操作を妨げる表示や追加確認がないことを確認",
      checkBinding: "接続先が x.com の投稿画面かを確認し、未保存の下書きとポップアップを点検",
    },
    kicker: "Audit Trail",
    title: "すべての操作を記録し、重要な手順は自分で承認",
    lead: "ページ上の操作をタスクごとに時系列で記録します。操作メソッド、目的、状態に加え、入力、結果、エラーの概要を確認できます。慎重な判断が必要なステップで自動停止し、確認後にその場から再開します。",
    bullets: [],
    imageAlt: "WebCross クライアントの新規投稿画面。x.com のページ情報、操作履歴、ユーザーの操作を待つ通知が表示されています。",
    caption: "WebCross クライアント · 新規投稿",
    checkpoint: {
      confirm: "確認して続行", replay: "デモを再生", pending: "確認待ち", resumed: "再開済み",
      prompt: "投稿前に一時停止しました。下書きを確認してください。",
      result: "下書きの確認が完了し、一時停止したところから再開しました。",
    },
    callouts: [
      {
        title: "承認が必要な手順で一時停止",
        text: "慎重な判断が必要な場面では自動で停止し、確認を求めます。対応後はタスクの最初に戻らず、その場から続けられます。",
      },
      {
        title: "ページ遷移と操作の履歴",
        text: "ページ遷移、メソッド呼び出し、入力、結果を時系列で確認できます。",
      },
      {
        title: "ひと目でわかる進行状況",
        text: "完了、進行中、確認待ちがひと目でわかり、大切なステップは自分で判断できます。",
      },
    ],
  },
  script: {
    kicker: "Workflows",
    title: "繰り返し作業を、再利用できるワークフローに",
    lead: "コード作成もフロー図も不要。AI が一度完了した手順をワークフロー保存し、次からはサイトを開くだけで再利用できます。",
    bullets: [],
    steps: [
      { title: "一度動けば保存", text: "AI が完了した操作を自動で保存。コードを書く必要はありません。" },
      { title: "サイトごとに再利用", text: "対象サイトを開けばすぐ使え、画面の小さな変化にも自動対応します。" },
      { title: "複数ページを連結", text: "複数サイトの操作を順番につなぎ、ひと続きで完了します。" },
    ],
    flowChain: ["投稿画面を開く", "自動投稿", "シートに記録"],
    card: {
      enabled: "有効",
      title: "新規投稿を公開",
      description: "x.com の投稿画面を開き、本文入力から公開・結果取得まで自動で完了します。",
      site: "x.com",
      runBtn: "AI で実行",
      runningBtn: "実行中…",
      rerunBtn: "もう一度実行",
      collapseBtn: "閉じる",
      flipToCode: "コードを見る",
      flipToVisual: "カードに戻る",
      statusDone: "完了",
      statusRunning: "実行中",
      statusPending: "待機中",
      summaryRunning: "保存済みの手順を実行中…",
      summaryDone: "実行完了 · 2.4s",
      items: [
        { title: "ページを開く", text: "投稿画面を開いて準備完了を待機" },
        { title: "本文を入力", text: "投稿テキストを自動で入力" },
        { title: "公開をクリック", text: "「投稿」ボタンを押して送信" },
        { title: "結果を取得", text: "公開済みテキストを次の工程へ渡す" },
      ],
    },
    codeCaption: "post-to-x/src/main.js",
    codeNote: "",
  },
};

const ko: SolutionsCopy = {
  seo: {
    title: "솔루션",
    description:
      "WebCross의 브라우저 환경, Chromium 엔진, 페이지 읽기, 작업 기록, 재사용 가능한 스크립트를 살펴보세요.",
  },
  hero: {
    title: "말 한마디로 시작하는\n더 안전한 에이전트 브라우저",
    lead: "복잡한 스크립트와 설정 없이 자연어로 작업을 지시하면 바로 실행됩니다. 에이전트를 위해 설계된 WebCross는 꼭 필요한 페이지 정보만 추려 실제 데스크톱 브라우저를 직접 구동합니다. 세션과 환경 데이터는 로컬에 격리 저장되며, 모든 단계를 추적하고 민감한 작업은 직접 승인할 수 있습니다.",
  },
  environment: {
    kicker: "Isolation",
    title: "업무 창마다 완결된 독립 실행 환경 제공",
    lead: "확장 프로그램에 의존하지 않고 Chromium 엔진 계층에서 창 단위로 세션, 로컬 저장소, 언어, 시간대, 네트워크 설정을 분리해 여러 계정과 지역 업무가 서로 간섭하지 않도록 합니다.",
    bullets: [
      "자체 Chromium 엔진으로 표준 데스크톱 렌더링과 호환성 유지",
      "창별 독립 세션과 네트워크 설정으로 계정 간 혼선 방지",
      "언어·시간대·지역 설정 자동 정렬로 다지역 웹 서비스 대응",
    ],
    chartTitle: "복잡한 모던 웹 앱에서의 안정적 실행률",
    chartBars: {
      headless: "헤드리스 모드",
      adapter: "일반 브라우저 + 외부 어댑터",
      webcross: "WebCross 독립 환경",
    },
    chartNote: "복잡한 동적 웹 페이지에서의 참고 예시입니다. 실제 결과는 대상 페이지 구조와 작업 유형에 따라 달라집니다.",
    geoTitle: "다지역 환경 일관성 미리보기",
    pickLabel: "국가 또는 지역 선택",
    siteSeesTitle: "사이트에 표시되는 정보",
    siteSees: {
      connection: "네트워크",
      connectionValue: "독일 · 지역 네트워크",
      city: "도시",
      cityValue: "뉘른베르크",
      timezone: "시간대",
      timezoneValue: "Europe/Berlin",
      language: "언어",
      languageValue: "de-DE",
    },
  },
  engine: {
    kicker: "Engine",
    title: "커스텀 Chromium으로 AI를 바로 이해",
    lead: "기존 방식은 외부 확장과 도구가 중간에서 반복 번역해 느리고 자주 멈춥니다. WebCross는 페이지 읽기와 조작 기능을 브라우저에 기본 내장해 AI 지시를 더 빠르고 안정적으로 실행합니다.",
    bullets: [
      "커스텀 Chromium 엔진에 페이지 읽기와 조작 기능을 기본 내장",
      "일반 작업에 외부 확장 프로그램이나 디버그 연결이 필요 없음",
      "팝업·파일 선택·다운로드를 브라우저가 직접 감지해 복잡한 페이지에서도 안정적",
    ],
    diagramTitle: "브라우저 기본 내장 실행 vs 외부 확장 · 도구 제어",
    direct: {
      label: "WebCross",
      sub: "커스텀 Chromium · 기본 내장",
      agent: "작업 지시",
      kernel: "브라우저 엔진",
      note: "브라우저 자체 실행 · 외부 확장이나 디버그 연결 없음",
      hop: "네이티브",
    },
    shim: {
      label: "Chrome",
      sub: "+ 외부 확장 / 자동화 도구",
      agent: "작업 지시",
      adapter: "외부 확장 / 스크립트",
      protocol: "디버그 중계",
      kernel: "Chrome 엔진",
      note: "다단계 변환 · 반복 확인으로 대기 시간 증가",
    },
    speedTitle: "같은 작업 흐름 · 소요 시간 예시",
    speedRows: { webcross: "WebCross", legacy: "Chrome + 확장" },
    speedValues: { webcross: "더 짧음", legacy: "더 긺" },
    speedNote: "상대적인 소요 시간 예시입니다. 중간 중계 단계를 줄여 조작 대기 시간을 낮출 수 있으며, 실제 전체 시간은 페이지 로딩·네트워크 환경·작업 복잡도에 따라 달라집니다.",
  },
  semantic: {
    kicker: "Page Engine",
    title: "자체 페이지 엔진으로 필요한 정보만 읽기",
    lead: "전체 DOM은 수십만 자에 달해 모델에 그대로 넘기면 느리고 비용이 큽니다. WebCross의 자체 페이지 엔진은 스타일, 스크립트, 숨겨진 요소를 걸러 페이지 뷰로 압축해 정보량을 85% 줄이며, 상태를 확인할 때마다 페이지를 다시 읽지 않습니다.",
    bullets: [
      "조작 요소와 본문 뷰를 분리해 추출하고 불필요한 코드 제거",
      "페이지 정보량 85% 절감, 큰 페이지도 필요한 부분만 조회",
      "변경이 없으면 기존 뷰 재사용, 부분 상태 확인도 전체 재읽기 불필요",
    ],
    panelPills: ["페이지 개요", "페이지 변경 내용", "요소 세부 정보"],
    overview: "페이지 개요",
    overviewCurrent: "현재 페이지",
    scope: "범위 · 페이지 전체",
    main: "주요 콘텐츠",
    status: "상태 · 표시됨",
    target: "조작 대상",
    change: "페이지 변경 내용",
    detail: "요소 세부 정보",
    changeRows: ["− 상태 · 대기 중", "+ 상태 · 준비 완료"],
    detailRows: [
      { key: "유형", value: "버튼" },
      { key: "상태", value: "표시됨" },
      { key: "작업", value: "클릭" },
    ],
    detailHead: "요소 세부 정보",
    tokenLabel: "처음 탐색할 때와 페이지 뷰를 재사용할 때 비교",
    tokenUnit: "토큰 / 회",
    tokenNote: "기존 페이지 뷰와 워크플로를 재사용할 때의 대략적인 토큰 사용량입니다.",
    compression: {
      title: "페이지 뷰와 전체 페이지 DOM 비교",
      dom: { label: "전체 페이지 DOM", value: "412K", unit: "자" },
      tree: { label: "페이지 뷰", value: "62K", unit: "자" },
      ratioLabel: "줄인 페이지 정보량",
      ratioValue: "85%",
      note: "정보량은 원래의 15%로 줄지만 클릭, 입력, 페이지 상태 판단에 필요한 정보는 남습니다.",
      diagramDom: "전체 페이지 DOM",
      diagramTree: "페이지 뷰",
      keptLabel: "유지 · 조작 요소, 컨트롤 상태, 본문 콘텐츠",
      droppedLabel: "제외 · 스타일, 스크립트, 숨겨진 노드",
    },
  },
  evidence: {
    mockup: {
      workspace: "작업 공간",
      windows: "창",
      assistant: "AI 어시스턴트",
      system: "시스템",
      settings: "설정",
      guide: "가이드",
      access: "외부 연결",
      invite: "연결 명령",
      disconnected: "연결 안 됨",
      available: "준비됨",
      login: "로그인",
      back: "뒤로",
      open: "창 열기",
      publish: "새 게시물 작성",
      pageSource: "페이지 생성 출처",
      popup: "팝업으로 열림",
      sourceTab: "원본 탭 x.com",
      searchTabs: "탭 검색",
      closedTabs: "닫힌 탭",
      actions: "동작 로그",
      navigation: "탐색 기록",
      newest: "최신순",
      oldest: "오래된 순",
      updated: "최근 업데이트 오후 4:44",
      done: "완료",
      workflow: "실행 세부 정보",
      operations: "작업 18개",
      details: "세부 정보 보기",
      readFields: "보이는 항목을 읽고 새 게시물 작성 화면임을 확인",
      checkPost: "게시 버튼이 활성화되어 있고 방해하는 오버레이나 추가 확인이 없는지 확인",
      checkBinding: "연결된 페이지가 x.com 작성 화면인지 확인하고 저장되지 않은 초안과 팝업을 점검",
    },
    kicker: "Audit Trail",
    title: "모든 동작을 기록하고 중요한 단계는 직접 승인",
    lead: "페이지 작업을 작업별, 시간순으로 기록합니다. 메서드, 목적, 상태는 물론 입력, 결과, 오류 요약도 확인할 수 있습니다. 민감한 단계에서는 자동으로 멈춰 확인을 요청하고, 확인하면 그 지점에서 이어갑니다.",
    bullets: [],
    imageAlt: "WebCross 클라이언트의 새 게시물 작성 화면. x.com 페이지 정보, 작업 기록과 사용자 개입 요청이 표시됩니다.",
    caption: "WebCross 클라이언트 · 새 게시물 작성",
    checkpoint: {
      confirm: "확인 후 계속", replay: "다시 재생", pending: "확인 대기 중", resumed: "재개됨",
      prompt: "게시 전에 일시 중지했습니다. 초안을 확인해 주세요.",
      result: "초안 확인이 완료되어 중단한 지점부터 작업을 재개했습니다.",
    },
    callouts: [
      {
        title: "승인이 필요할 때 일시 정지",
        text: "민감한 단계에서는 자동으로 멈춰 확인을 요청합니다. 필요한 조치를 마치면 작업을 처음부터 다시 시작하지 않고 이어갑니다.",
      },
      {
        title: "페이지 이동 및 작업 기록",
        text: "페이지 이동, 메서드 호출, 입력과 결과를 시간순으로 확인할 수 있습니다.",
      },
      {
        title: "한눈에 확인하는 진행 상태",
        text: "완료, 진행 중, 확인 대기를 한눈에 구분하고 중요한 단계는 직접 결정할 수 있습니다.",
      },
    ],
  },
  script: {
    kicker: "Workflows",
    title: "반복 작업을 재사용 가능한 워크플로로",
    lead: "코딩도 흐름도도 필요 없습니다. AI가 한 번 끝낸 작업을 워크플로로 저장해 두고, 다음에 사이트를 열면 바로 다시 실행합니다.",
    bullets: [],
    steps: [
      { title: "한 번 성공하면 저장", text: "AI가 작업을 마치면 자동 저장되어 코드를 쓸 필요가 없습니다." },
      { title: "사이트별 바로 재사용", text: "해당 사이트를 열면 즉시 준비되며 작은 화면 변화에도 자동 적응합니다." },
      { title: "여러 페이지 연결", text: "여러 사이트 단계를 순서대로 이어 한 번에 끝냅니다." },
    ],
    flowChain: ["작성 화면 열기", "자동 게시", "시트에 기록"],
    card: {
      enabled: "활성화됨",
      title: "새 게시물 올리기",
      description: "x.com 작성 화면을 열어 본문 입력, 게시, 결과 수집까지 자동으로 처리합니다.",
      site: "x.com",
      runBtn: "AI 실행",
      runningBtn: "실행 중…",
      rerunBtn: "다시 실행",
      collapseBtn: "접기",
      flipToCode: "코드 보기",
      flipToVisual: "카드로 돌아가기",
      statusDone: "완료",
      statusRunning: "실행 중",
      statusPending: "대기",
      summaryRunning: "저장된 단계를 실행 중…",
      summaryDone: "실행 완료 · 2.4s",
      items: [
        { title: "페이지 열기", text: "작성 화면으로 이동해 준비될 때까지 대기" },
        { title: "내용 입력", text: "게시할 본문을 자동으로 입력" },
        { title: "게시 클릭", text: "‘게시’ 버튼을 눌러 업로드" },
        { title: "결과 수집", text: "게시된 내용을 읽어 다음 단계로 전달" },
      ],
    },
    codeCaption: "post-to-x/src/main.js",
    codeNote: "",
  },
};

const copies: Record<Locale, SolutionsCopy> = { zh, en, ja, ko };

export function getSolutionsCopy(locale: Locale): SolutionsCopy {
  return copies[locale] ?? copies.zh;
}
