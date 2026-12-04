import type { Locale } from "./types";

export interface ComparisonCell {
  value: string;
  note?: string;
  tone: "good" | "mid" | "bad" | "neutral";
  mark?: "check" | "dash";
}

export type ComparisonFeature = "tokens" | "agents" | "accounts" | "fingerprint" | "parallel" | "foreground" | "code" | "local" | "setup";

export interface WorkflowProfileMeta {
  store: string;
  account: string;
  regionIp: string;
  fingerprint: string;
  badge: string;
}

export interface WorkflowListingScenario {
  tabLabel: string;
  steps: { title: string; description: string }[];
  prompts: [string, string, string];
  storeA: {
    profile: WorkflowProfileMeta;
    url: string;
    platformTitle: string;
    taskTitle: string;
    taskSteps: [string, string, string, string];
    running: string;
    done: string;
    digestArchive: string;
    digestResult: string;
    productTitle: string;
    productSku: string;
    fields: { label: string; value: string }[];
    galleryLabel: string;
    galleryFiles: string[];
    submitLabel: string;
    receiptBadge: string;
    receiptTitle: string;
    receiptId: string;
    receiptNote: string;
  };
  save: {
    headerEyebrow: string;
    workflowName: string;
    generating: string;
    testing: string;
    saved: string;
    planLabel: string;
    plan: { title: string; note: string }[];
    businessAdvice: string;
    files: [string, string, string];
    script: string[];
    deliveryEyebrow: string;
    deliveryCaption: string;
  };
  storeB: {
    profile: WorkflowProfileMeta;
    url: string;
    platformTitle: string;
    skill: string;
    script: string;
    runTitle: string;
    enterHint: string;
    running: string;
    complete: string;
    logLines: [string, string, string];
    steps: [string, string, string, string];
    batchTitle: string;
    batchSubtitle: string;
    batchHeaders: [string, string, string];
    items: {
      sku: string;
      name: string;
      price: string;
      stock: string;
      receipt: string;
      queuedState: string;
      runningState: string;
      doneState: string;
    }[];
    resultTitle: string;
    resultNote: string;
    exportLabel: string;
  };
}

export interface WorkflowSocialScenario {
  sectionTitle: string;
  sectionSubtitle: string;
  tabLabel: string;
  steps: { title: string; description: string }[];
  prompts: [string, string, string];
  profile: WorkflowProfileMeta;
  capture: {
    url: string;
    platforms: [string, string];
    postBadge: string;
    postTitle: string;
    postStats: string;
    taskTitle: string;
    taskSteps: [string, string, string, string];
    running: string;
    done: string;
    digestFound: string;
    digestNext: string;
    skipTag: string;
    comments: {
      author: string;
      handle: string;
      time: string;
      text: string;
      isInquiry: boolean;
      intentTag: string;
    }[];
  };
  drafts: {
    headerEyebrow: string;
    title: string;
    statusGenerating: string;
    statusReady: string;
    taskTitle: string;
    steps: [string, string, string, string];
    guardLabel: string;
    guardNote: string;
    draftBadge: string;
    approvedBadge: string;
    items: {
      handle: string;
      intent: string;
      commentSnippet: string;
      draftReply: string;
    }[];
  };
  dm: {
    url: string;
    skill: string;
    script: string;
    runTitle: string;
    enterHint: string;
    running: string;
    complete: string;
    logLines: [string, string, string];
    steps: [string, string, string, string];
    inboxTitle: string;
    inboxBadge: string;
    linkedContextLabel: string;
    replyStatusDraft: string;
    replyStatusSent: string;
    threads: {
      handle: string;
      name: string;
      tag: string;
      linkedComment: string;
      inboundMessage: string;
      replyMessage: string;
      time: string;
    }[];
    summaryTitle: string;
    summaryNote: string;
    crmBadge: string;
  };
}

export interface WorkflowSeedanceCandidate {
  label: string;
  kind: string;
  image: string;
  approved: boolean;
  approvedTag: string;
  rejectedTag: string;
}

export interface WorkflowSeedanceScenario {
  sectionTitle: string;
  sectionSubtitle: string;
  tabLabel: string;
  steps: { title: string; description: string }[];
  prompts: [string, string, string];
  profile: WorkflowProfileMeta;
  generate: {
    url: string;
    studioName: string;
    modelBadge: string;
    modeTabs: [string, string];
    taskTitle: string;
    taskSteps: [string, string, string, string];
    running: string;
    done: string;
    digestLeft: string;
    digestRight: string;
    promptLabel: string;
    aiPrompt: string;
    candidates: [WorkflowSeedanceCandidate, WorkflowSeedanceCandidate, WorkflowSeedanceCandidate];
    reviewTitle: string;
    reviewAction: string;
    uploadedToast: string;
  };
  save: {
    headerEyebrow: string;
    workflowName: string;
    generating: string;
    testing: string;
    saved: string;
    planLabel: string;
    plan: { title: string; note: string }[];
    businessAdvice: string;
    files: [string, string, string];
    script: string[];
    deliveryEyebrow: string;
    deliveryCaption: string;
  };
  reuse: {
    url: string;
    studioName: string;
    skill: string;
    script: string;
    runTitle: string;
    enterHint: string;
    running: string;
    complete: string;
    logLines: [string, string, string];
    steps: [string, string, string, string];
    flowBadges: [string, string, string, string];
    aiPromptLabel: string;
    aiPrompt: string;
    humanGateWaiting: string;
    humanGateApproved: string;
    candidates: [WorkflowSeedanceCandidate, WorkflowSeedanceCandidate, WorkflowSeedanceCandidate];
    resultTitle: string;
    resultNote: string;
    uploadSummary: string;
  };
}

export interface HeroPreviewCard {
  id: "listing" | "social" | "seedance" | "publish";
  targetId: string;
  badge: string;
  title: string;
  liveStatus: string;
  ctaLabel: string;
}

export interface PublishPlatformPost {
  platform: "facebook" | "x" | "instagram" | "threads" | "pinterest";
  name: string;
  handle: string;
  formatTag: string;
  headline: string;
  body: string;
  hashtags: string;
  publishedMetric: string;
}

export interface WorkflowPublishScenario {
  sectionTitleAccent: string;
  sectionTitle: string;
  sectionSubtitle: string;
  moreCasesLabel: string;
  tabLabel: string;
  steps: { title: string; description: string }[];
  prompts: [string, string, string];
  run: {
    assetLabel: string;
    assetTitle: string;
    assetMeta: string;
    assetImage: string;
    aiStatusWriting: string;
    aiStatusDone: string;
    posts: [
      PublishPlatformPost,
      PublishPlatformPost,
      PublishPlatformPost,
      PublishPlatformPost,
      PublishPlatformPost,
    ];
  };
  save: {
    headerEyebrow: string;
    workflowName: string;
    generating: string;
    testing: string;
    saved: string;
    planLabel: string;
    plan: { title: string; note: string }[];
    businessAdvice: string;
    files: [string, string, string];
    script: string[];
    deliveryEyebrow: string;
    deliveryCaption: string;
  };
  reuse: {
    skill: string;
    script: string;
    assetLabel: string;
    assetTitle: string;
    assetMeta: string;
    assetImage: string;
    aiStatusRunning: string;
    aiStatusDone: string;
    posts: [
      PublishPlatformPost,
      PublishPlatformPost,
      PublishPlatformPost,
      PublishPlatformPost,
      PublishPlatformPost,
    ];
    summaryTitle: string;
    summaryNote: string;
  };
}

export interface AccountIsolationStageCopy {
  ordinaryChrome: string;
  ordinaryBadge: string;
  ordinaryInterruptTitle: string;
  ordinaryInterruptNote: string;
  ordinaryQueueLabel: string;
  ordinaryBlockedBadge: string;
  ordinarySingleOnly: string;
  webcrossPoolBadge: string;
  webcrossDispatchLabel: string;
  webcrossSyncedBadge: string;
  beatCaptions: [string, string, string, string];
  profiles: {
    name: string;
    account: string;
    regionIp: string;
    fingerprint: string;
    task: string;
    result: string;
  }[];
}

export interface HomeCopy {
  navHow: string;
  common: {
    download: string;
    guide: string;
    how: string;
    replay: string;
    pause: string;
    play: string;
    next: string;
    input: string;
    action: string;
    output: string;
  };
  hero: {
    titleA: string;
    titleB: string;
    tagline: string;
    scrollHint: string;
    previewCards: [HeroPreviewCard, HeroPreviewCard, HeroPreviewCard, HeroPreviewCard];
  };
  workflow: {
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
    product: string;
    productMeta: string;
    nextProduct: string;
    fields: { label: string; value: string }[];
    platform: string;
    platformNote: string;
    workflowName: string;
    workflowFile: string;
    runLog: string[];
    result: string;
    demo: {
      labels: {
        composerMode: string;
        delivery: string;
      };
      history: string;
      newChat: string;
      tabs: string[];
      workspace: string;
      window: string;
      assistant: string;
      system: string;
      settings: string;
      guide: string;
      access: string;
      composer: string;
      floatingCmd: {
        placeholder: string;
        ctaLabel: string;
        nextHint: string;
        sceneBadges: [string, string, string, string];
      };
      scenarios: {
        listing: WorkflowListingScenario;
        social: WorkflowSocialScenario;
        seedance: WorkflowSeedanceScenario;
        publish: WorkflowPublishScenario;
      };
    };
  };
  /** Multi-account comparison: one pair of headline claims per lane. */
  background: {
    title: string;
    description: string;
    ordinaryTitle: string;
    ordinaryItems: string[];
    webcrossTitle: string;
    ordinaryScope: string;
    webcrossScope: string;
    comparisonRows: { ordinary: string; webcross: string }[];
    accounts: { name: string; task: string; status: string }[];
    stage: AccountIsolationStageCopy;
  };
  cases: {
    title: string;
    description: string;
    items: {
      tab: string;
      title: string;
      description: string;
      input: string;
      action: string;
      output: string;
      visualTitle: string;
      rows: { label: string; value: string; state: string }[];
    }[];
  };
  environment: {
    title: string;
    description: string;
    agentsTitle: string;
    agentsText: string;
    agents: string[];
    accountsTitle: string;
    accountsText: string;
    accountLabels: { login: string; session: string; network: string; fingerprint: string };
    accounts: { name: string; account: string; session: string; region: string; ip: string; fingerprint: string }[];
    localTitle: string;
    localNotice: string;
    localLines: string[];
    localFlow: {
      task: string;
      taskMeta: string;
      harness: string;
      harnessMeta: string;
      gate: string;
      gateMeta: string;
      browser: string;
      browserMeta: string;
      sites: string[];
      sitesLabel: string;
    };
  };
  marketplace: {
    eyebrow: string;
    title: string;
    description: string;
    comingSoon: string;
    sidebarTitle: string;
    searchPlaceholder: string;
    creatorAction: string;
    creatorTitle: string;
    creatorText: string;
    footerNote: string;
    categories: {
      id: string;
      name: string;
      cards: {
        title: string;
        description: string;
        kind: "skill" | "script";
      }[];
    }[];
  };
  comparison: {
    dimension: string;
    supported: string;
    unsupported: string;
    title: string;
    description: string;
    promo: string;
    note: string;
    columns: { name: string; meta: string }[];
    dimensions: { feature: ComparisonFeature; label: string; webcross: ComparisonCell; values: ComparisonCell[] }[];
  };
  faq: {
    title: string;
    description: string;
    items: { q: string; a: string }[];
    firstTitle: string;
    firstText: string;
    firstSteps: string[];
  };
  closing: { title: string; titleAccent: string; description: string; secondary: string };
  tech: TechCopy;
}

export interface TechCopy {
  title: string;
  description: string;
  back: string;
  architectureTitle: string;
  architecture: { title: string; text: string; items: string[] }[];
  engineTitle: string;
  engineDescription: string;
  engineLayers: { title: string; text: string }[];
  observationTitle: string;
  observationText: string;
  flowTitle: string;
  flowDescription: string;
  flow: { title: string; text: string }[];
  workflowTitle: string;
  workflowDescription: string;
  workflowStages: { title: string; text: string }[];
  recordsTitle: string;
  recordsDescription: string;
  records: string[];
  benchmarkTitle: string;
  benchmarkDescription: string;
  benchmarkHeaders: string[];
  benchmarkRows: string[][];
  benchmarkNote: string;
  dataTitle: string;
  dataDescription: string;
  data: { title: string; text: string }[];
}

const zh: HomeCopy = {
  navHow: "工作原理",
  common: { download: "免费下载 WebCross", guide: "使用指南", how: "了解技术原理", replay: "重新演示", pause: "暂停", play: "播放", next: "下一步", input: "你提供", action: "实际执行", output: "最终得到" },
  hero: {
    titleA: "把重复工作交给 WebCross，",
    titleB: "把时间还给生活",
    tagline: "专为 AI 设计的下一代浏览器",
    scrollHint: "向下滑动，体验 4 大真实自动化工作流",
    previewCards: [
      {
        id: "listing",
        targetId: "workflow",
        badge: "Amazon Seller",
        title: "跨店商品自动上架",
        liveStatus: "店铺 B · 3 款新品批量入库中",
        ctaLabel: "查看流程",
      },
      {
        id: "social",
        targetId: "workflow-social",
        badge: "Instagram",
        title: "评论识别与主动私信",
        liveStatus: "已识别 3 条购买咨询 · 2 条私信待跟进",
        ctaLabel: "查看流程",
      },
      {
        id: "seedance",
        targetId: "workflow-seedance",
        badge: "Seedance2.5",
        title: "AI 出图与人工验收复用",
        liveStatus: "已验收 2/3 视觉 · 直传电商后台",
        ctaLabel: "查看流程",
      },
      {
        id: "publish",
        targetId: "workflow-publish",
        badge: "5 Platforms",
        title: "跨社媒五端自动发布",
        liveStatus: "FB · X · IG · Threads · Pinterest",
        ctaLabel: "查看流程",
      },
    ],
  },
  workflow: {
    title: "完成一次任务，下次不必从零开始",
    subtitle: "让 AI 将验证后的任务封装为可复用的脚本与 Skill，告别手动编写RPA的烦恼。",
    steps: [
      { title: "店铺 A 跑通上架", description: "" },
      { title: "保存已验证步骤", description: "" },
      { title: "店铺 B 批量处理", description: "" },
    ],
    product: "Harbor Goods 陶瓷杯",
    productMeta: "HRB-MUG-500 · 500ml · 商品图片 6 张",
    nextProduct: "Harbor Goods 保温杯 · HRB-BOTTLE-750",
    fields: [{ label: "商品标题", value: "Harbor 500ml Ceramic Mug" }, { label: "价格", value: "$29.00" }, { label: "库存", value: "120" }, { label: "商品主图", value: "harbor-mug-01.jpg" }],
    platform: "Amazon Seller Central · 商品上架",
    platformNote: "平台反馈：已接收，处理中。前台是否可见需单独确认。",
    workflowName: "跨店商品上架流程",
    workflowFile: "product-listing.workflow.json",
    runLog: ["读取 HRB-BOTTLE-750 新资料", "载入商品上架流程", "连续执行已验证步骤", "汇总完成项与异常项"],
    result: "新商品已复用同一流程；具体节省取决于任务与复用次数。",
    demo: {
      labels: {
        composerMode: "工作区内修改⌄",
        delivery: "UI 执行路径 · JavaScript · Skill package",
      },
      history: "历史",
      newChat: "新建会话",
      tabs: ["会话", "任务", "自动化"],
      workspace: "工作区",
      window: "窗口",
      assistant: "AI 助手",
      system: "系统",
      settings: "设置",
      guide: "指南",
      access: "接入",
      composer: "描述你的任务，Agent 将接管浏览器并实时汇报进度",
      floatingCmd: {
        placeholder: "输入你的想法，立即生成工作流",
        ctaLabel: "免费下载",
        nextHint: "前往下载",
        sceneBadges: ["Amazon Seller", "Instagram", "Seedance2.5", "5 Platforms"],
      },
      scenarios: {
        listing: {
          tabLabel: "01 跨店商品上架",
          steps: [
            { title: "店铺 A 跑通上架", description: "" },
            { title: "保存已验证步骤", description: "" },
            { title: "店铺 B 批量处理", description: "" },
          ],
          prompts: [
            "在店铺 A 的独立环境里上架这款 Harbor 500ml 陶瓷杯：填写标题、类目与价格，上传 6 张商品图并提交，记录平台回执。",
            "把刚才在店铺 A 跑通的商品上架流程封装为可复用脚本与 Skill，在真实环境里验证每一步，确认无误后保存。",
            "切换到店铺 B 的独立账号环境，调用刚保存的上架 Skill，批量处理 next-batch-uk.csv 里的 3 款新商品并导出回执表。",
          ],
          storeA: {
            profile: {
              store: "店铺 A · 美国站",
              account: "ops•••@harbor.com",
              regionIp: "US · 34.212.•••.128",
              fingerprint: "Chrome 143 · macOS 15",
              badge: "已隔离",
            },
            url: "sellercentral.amazon.com/catalog/add-product",
            platformTitle: "Amazon Seller Central · 新增商品",
            taskTitle: "店铺 A 商品上架执行",
            taskSteps: [
              "填入商品标题与 SKU 规格",
              "配置售价、库存与配送模板",
              "上传 6 张商品主图与细节图",
              "提交表单并读取平台回执",
            ],
            running: "正在操作店铺 A 后台完成首款商品上架",
            done: "店铺 A 首款上架跑通 · 已记录完整回执",
            digestArchive: "6 个字段 + 6 张图片已校验",
            digestResult: "回执 #AMZ-8421",
            productTitle: "Harbor 500ml 哑光陶瓷杯",
            productSku: "HRB-MUG-500 · 家居厨具 · 6 张图片",
            fields: [
              { label: "商品标题", value: "Harbor 500ml Matte Ceramic Mug · 礼盒装" },
              { label: "SKU / 类目", value: "HRB-MUG-500 · Home & Kitchen" },
              { label: "售价 / 库存", value: "$29.00 · 120 件 · FBA 配送" },
              { label: "五点卖点", value: "食品级釉面 / 380g 稳重手感 / 洗碗机可用" },
            ],
            galleryLabel: "商品主图与细节图 (6/6)",
            galleryFiles: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
            submitLabel: "提交上架申请",
            receiptBadge: "已接收",
            receiptTitle: "店铺 A 上架提交已受理",
            receiptId: "回执编号 #AMZ-8421 · 处理中",
            receiptNote: "所有字段、图片和类目校验步骤已记录，可直接封装复用。",
          },
          save: {
            headerEyebrow: "自动化 / WORKFLOW BUILDER",
            workflowName: "跨店商品上架工作流",
            generating: "正在生成可复用脚本",
            testing: "真实环境复核每一步",
            saved: "验证通过 · Skill 已保存",
            planLabel: "封装与验证步骤",
            plan: [
              { title: "提取店铺 A 验证路径", note: "保留已通过校验的表单控件与图片上传顺序" },
              { title: "编写跨店铺 JS 脚本", note: "将账号环境参数化，支持指定目标店铺实例" },
              { title: "在隔离环境中回放校验", note: "确认字段映射、图片队列与回执捕获稳定" },
              { title: "打包交付 Skill 资产", note: "保存 store-listing.js 与 skill.md" },
            ],
            businessAdvice: "经验沉淀：固定上架动作编译为 JS 脚本，复跑 0 Token 消耗；仅在类目突变或异常弹窗时唤起 AI 判断。",
            files: ["listing.workflow.ts", "store-listing.js", "skill.md"],
            script: [
              'import { WebCross } from "@webcross/sdk";',
              'export async function run(storeProfile, batch) {',
              '  const browser = await WebCross.useProfile(storeProfile);',
              '  for (const item of batch) {',
              '    await browser.fillListing(item.fields);',
              '    await browser.uploadGallery(item.images);',
              '    await browser.submitAndLogReceipt(item.sku);',
              '  }',
              '}',
              'export const skill = WebCross.toSkill("store-product-listing");',
            ],
            deliveryEyebrow: "已保存 · 随时跨店铺调用",
            deliveryCaption: "独立账号隔离 · 可重复执行 · JavaScript + Skill",
          },
          storeB: {
            profile: {
              store: "店铺 B · 英国站",
              account: "uk•••@harbor.com",
              regionIp: "UK · 51.140.•••.42",
              fingerprint: "Chrome 143 · Windows 11",
              badge: "独立环境",
            },
            url: "sellercentral.amazon.co.uk/catalog/batch-upload",
            platformTitle: "Amazon UK · 下一批商品处理",
            skill: "store-product-listing",
            script: "store-listing.js",
            runTitle: "自动化 / 店铺 B 批量上架",
            enterHint: "按 Enter 启动跨店复用",
            running: "正在店铺 B 独立环境中连续执行上架步骤",
            complete: "3 款商品已全部提交 · 报告已导出",
            logLines: [
              "$ webcross run store-listing.js --profile=store-b-uk",
              "› 环境：店铺 B · 英国住宅 IP 51.140.•••.42 · 会话免重登",
              "› 输入：next-batch-uk.csv (3 个待上架 SKU)",
            ],
            steps: [
              "切换至店铺 B 独立会话",
              "载入已验证的上架 Skill",
              "按序填入 3 款商品资料与图片",
              "汇总提交回执并导出 CSV",
            ],
            batchTitle: "店铺 B 本批待处理商品",
            batchSubtitle: "next-batch-uk.csv · 3 SKU",
            batchHeaders: ["商品 / SKU", "售价 · 库存", "执行状态"],
            items: [
              {
                sku: "HRB-BOTTLE-750",
                name: "Harbor 750ml 双层保温杯",
                price: "£32.00",
                stock: "90 件",
                receipt: "#UK-3102",
                queuedState: "排队中",
                runningState: "填写与传图中",
                doneState: "已提交 #UK-3102",
              },
              {
                sku: "HRB-CARAFE-1000",
                name: "Harbor 1L 冷萃玻璃壶",
                price: "£38.00",
                stock: "64 件",
                receipt: "#UK-3103",
                queuedState: "排队中",
                runningState: "填写与传图中",
                doneState: "已提交 #UK-3103",
              },
              {
                sku: "HRB-COASTER-04",
                name: "Harbor 硅藻土杯垫 4 件套",
                price: "£16.00",
                stock: "180 件",
                receipt: "#UK-3104",
                queuedState: "排队中",
                runningState: "填写与传图中",
                doneState: "已提交 #UK-3104",
              },
            ],
            resultTitle: "store-b-batch-report.csv",
            resultNote: "店铺 B 3 款商品回执与耗时已归档",
            exportLabel: "已保存店铺 B 批量回执",
          },
        },
        social: {
          sectionTitle: "社媒评论与私信，不错过每一条购买咨询",
          sectionSubtitle: "自动在 Instagram 扫描评论识别购买意向，生成待确认回复草稿，并持续跟进主动发来的私信。",
          tabLabel: "02 社媒评论与私信",
          steps: [
            { title: "识别评论购买咨询", description: "" },
            { title: "生成回复草稿", description: "" },
            { title: "跟进主动私信", description: "" },
          ],
          prompts: [
            "抓取新品贴下面的最新评论，识别出有明确购买咨询、问价格或批量采购意向的用户，自动跳过纯赞美评论。",
            "基于刚才筛选出的购买咨询和店铺库存规则，为每条评论生成贴合语气的公开回复草稿，发送前先给我确认。",
            "监控这批潜在买家主动发来的私信，自动关联原评论诉求并发送商品链接或报价跟进，同步写入线索表。",
          ],
          profile: {
            store: "品牌官号 · @harbor.studio",
            account: "social•••@harbor.com",
            regionIp: "US · 34.212.•••.128",
            fingerprint: "Chrome 143 · macOS 15",
            badge: "独立环境",
          },
          capture: {
            url: "instagram.com/p/harbor-ceramic-drop/comments",
            platforms: ["Instagram", "TikTok"],
            postBadge: "新品贴 · 184 条评论",
            postTitle: "Harbor 哑光陶瓷系列秋季补货上线",
            postStats: "2,410 赞 · 184 评论 · 67 收藏",
            taskTitle: "评论区抓取与购买意向识别",
            taskSteps: [
              "滚动加载帖子全部可见评论",
              "识别价格、库存与包邮咨询",
              "过滤普通点赞夸赞评论",
              "提取 3 条高意向购买线索",
            ],
            running: "正在扫描评论区并标注购买意向",
            done: "识别完成 · 发现 3 条购买咨询",
            digestFound: "已识别 3 条购买咨询",
            digestNext: "准备生成回复草稿",
            skipTag: "普通夸赞 · 跳过",
            comments: [
              {
                author: "Claire M.",
                handle: "@claire.home",
                time: "4 分钟前",
                text: "这个哑光白太好看了！请问英国站点有货吗？能发下单链接吗？",
                isInquiry: true,
                intentTag: "购买咨询 · 问链接/地区",
              },
              {
                author: "Cafe Milo",
                handle: "@cafe.milo",
                time: "11 分钟前",
                text: "我们咖啡馆想首批订 30 个做门店陈列，批量拿货怎么报价？",
                isInquiry: true,
                intentTag: "批量采购 · 询报价",
              },
              {
                author: "Leo",
                handle: "@leodaily",
                time: "18 分钟前",
                text: "配色很高级，拍照绝了！",
                isInquiry: false,
                intentTag: "",
              },
              {
                author: "Sora",
                handle: "@sora.desk",
                time: "25 分钟前",
                text: "750ml 保温款本周补货吗？想一起下单凑包邮。",
                isInquiry: true,
                intentTag: "库存咨询 · 问补货",
              },
            ],
          },
          drafts: {
            headerEyebrow: "回复工作台 / REPLY DRAFTS",
            title: "基于意图自动生成评论回复草稿",
            statusGenerating: "正在匹配商品库生成草稿",
            statusReady: "3 条草稿已就绪 · 待确认",
            taskTitle: "回复草稿生成与人工把关",
            steps: [
              "读取商品库存与地区发货规则",
              "为 3 位咨询用户定制回复话术",
              "附带引导私信获取专属链接",
              "锁定敏感发布动作等待确认",
            ],
            guardLabel: "发帖前人工确认",
            guardNote: "所有公开评论回复均先停在草稿态，确认无误后再由浏览器发布。",
            draftBadge: "草稿已生成",
            approvedBadge: "已备好发送",
            items: [
              {
                handle: "@claire.home",
                intent: "英国现货 · 下单链接",
                commentSnippet: "请问英国站点有货吗？能发下单链接吗？",
                draftReply: "Hi Claire！英国站已有现货，支持 48h 发出。已为你备好专属直达链接，欢迎查看私信或戳主页链接下单～",
              },
              {
                handle: "@cafe.milo",
                intent: "30 件批量采购",
                commentSnippet: "想首批订 30 个做门店陈列，批量拿货怎么报价？",
                draftReply: "感谢喜欢！30 件起支持门店团购阶梯价与定制印标，已发私信附上 B2B 报价单，请查收。",
              },
              {
                handle: "@sora.desk",
                intent: "750ml 补货时间",
                commentSnippet: "750ml 保温款本周补货吗？想一起下单凑包邮。",
                draftReply: "750ml 款周五上午 10 点准时补货上线！现在满 £50 即可免邮，届时可两款一起加入购物车。",
              },
            ],
          },
          dm: {
            url: "instagram.com/direct/inbox",
            skill: "social-lead-followup",
            script: "dm-followup.js",
            runTitle: "自动化 / 主动私信自动跟进",
            enterHint: "按 Enter 启动私信跟进",
            running: "正在关联评论上下文并跟进主动私信",
            complete: "2 位客户私信已跟进 · 线索已同步",
            logLines: [
              "$ webcross run dm-followup.js --profile=brand-ig",
              "› 监听收件箱：发现 2 条来自评论区的主动私信",
              "› 自动关联原评论意图，生成个性化成交回复",
            ],
            steps: [
              "打开品牌号独立私信收件箱",
              "匹配发信人与原评论购买意向",
              "携带商品链接与报价单回复私信",
              "同步高意向买家到线索表",
            ],
            inboxTitle: "品牌私信收件箱",
            inboxBadge: "2 条主动私信",
            linkedContextLabel: "关联原评论",
            replyStatusDraft: "AI 拟定回复中",
            replyStatusSent: "已发送跟进",
            threads: [
              {
                handle: "@claire.home",
                name: "Claire M.",
                tag: "源自评论 · 英国直购",
                linkedComment: "“请问英国站点有货吗？能发下单链接吗？”",
                inboundMessage: "你好！刚在评论区问了哑光白陶瓷杯，方便直接把英国站的链接发我吗？",
                replyMessage: "Hi Claire，这是英国站直达链接：harbor.shop/uk/mug-500（今日下单含礼品盒，满 £50 包邮）✨",
                time: "刚刚",
              },
              {
                handle: "@cafe.milo",
                name: "Cafe Milo",
                tag: "源自评论 · 30件团购",
                linkedComment: "“想首批订 30 个，批量拿货怎么报价？”",
                inboundMessage: "你好，我们店在伦敦，30 个陶瓷杯大概多久能到货？",
                replyMessage: "伦敦门店 3 个工作日内直达！30 件可享 82 折企业价，附件已发您报价单与样品申请入口。",
                time: "2 分钟前",
              },
            ],
            summaryTitle: "social-inquiries-leads.csv",
            summaryNote: "已记录 3 条评论咨询与 2 条私信跟进进度",
            crmBadge: "已同步线索表",
          },
        },
        seedance: {
          sectionTitle: "批量驱动 Seedance 生成素材，封装后随时复用",
          sectionSubtitle: "AI 撰写出图 Prompt、批量驱动Seedance 生成候选图与视频，由你验收后上传电商平台；复用时 AI 自动写词、人工把关效果。",
          tabLabel: "03 Seedance 批量生图",
          steps: [
            { title: "Seedance 出图与验收上传", description: "" },
            { title: "封装为可复用工作流", description: "" },
            { title: "复用：AI 写Prompt + 人工确认", description: "" },
          ],
          prompts: [
            "根据 Harbor 500ml 哑光陶瓷杯的电商卖点撰写图片 Prompt，驱动字节 Seedance 生成 3 组候选素材，等我验收选中后再上传到 Amazon 商品图库。",
            "把刚才「AI 写 Prompt → 驱动 Seedance 批量出图 → 人工验收确认 → 自动上传电商平台」的整套步骤封装为工作流与 Skill，保留人工验收卡点。",
            "复用刚保存的 Seedance 工作流处理新品「Harbor 750ml 保温杯」：由 AI 根据卖点撰写新 Prompt 批量出图，暂停等我确认效果后再自动上传店铺。",
          ],
          profile: {
            store: "创意工作台 · Seedance2.5",
            account: "studio•••@harbor.com",
            regionIp: "CN · 独立创意会话",
            fingerprint: "Chrome 143 · macOS 15",
            badge: "已登录",
          },
          generate: {
            url: "seedance.volcengine.com/studio/generate",
            studioName: "Dreamina AI · Seedance2.5",
            modelBadge: "Seedance2.5 Pro · 4:5 电商视觉",
            modeTabs: ["电商文生图", "图生商品视频"],
            taskTitle: "编写 Prompt 并驱动 Seedance 出图",
            taskSteps: [
              "根据商品卖点撰写电商出图 Prompt",
              "驱动字节 Seedance 生成 3 组候选图",
              "暂停等待用户验收并挑选满意版本",
              "将通过验收的素材上传至 Amazon 后台",
            ],
            running: "正在驱动 Seedance 批量出图并准备验收",
            done: "用户已验收 2 组素材 · 已自动上传至 Amazon",
            digestLeft: "3 组候选已生成 · 2 组通过验收",
            digestRight: "已传 Amazon 图库",
            promptLabel: "AI 编写电商 Prompt",
            aiPrompt: "北欧晨光橡木桌面，Harbor 500ml 哑光奶白陶瓷杯，温润釉面与咖啡热气微距特写，极简柔和自然影，高转化电商主图，8K 棚拍质感",
            candidates: [
              {
                label: "方案 01 · 晨光木桌场景",
                kind: "IMAGE · 4:5",
                image: "/demo/mug-lifestyle.webp",
                approved: true,
                approvedTag: "已验收 · 主图 1",
                rejectedTag: "已跳过",
              },
              {
                label: "方案 02 · 纯白棚拍主图",
                kind: "IMAGE · 1:1",
                image: "/demo/mug-packshot.webp",
                approved: true,
                approvedTag: "已验收 · 主图 2",
                rejectedTag: "已跳过",
              },
              {
                label: "方案 03 · 咖啡蒸汽动态",
                kind: "VIDEO · 5s",
                image: "/demo/mug-steam.webp",
                approved: false,
                approvedTag: "已验收",
                rejectedTag: "备选未选",
              },
            ],
            reviewTitle: "人工验收确认 · 已选中 2 组满意效果",
            reviewAction: "确认通过并上传至 Amazon",
            uploadedToast: "已自动上传 2 组验收素材至 Amazon Seller Central 图库",
          },
          save: {
            headerEyebrow: "自动化 / WORKFLOW BUILDER",
            workflowName: "Seedance 电商视觉生产工作流",
            generating: "正在封装生图与上传流程",
            testing: "校验人工验收卡点与上传路径",
            saved: "验证通过 · 工作流已保存",
            planLabel: "工作流封装步骤",
            plan: [
              { title: "保留 AI 动态写词节点", note: "换新品时由 AI 自动根据卖点撰写新 Prompt" },
              { title: "固化 Seedance 批量出图脚本", note: "自动填词、选比例、生成 3 组候选素材" },
              { title: "绑定「用户确认出图效果」卡点", note: "生图完成自动暂停，由人确认满意版本" },
              { title: "交付可复用 Skill", note: "保存 seedance-visuals.js 与 skill.md" },
            ],
            businessAdvice: "人机分工：Prompt 撰写交给 AI 发挥，效果审美始终由人把关，重复的生图提交与电商传图交给 WebCross 自动跑完。",
            files: ["seedance-ecom.workflow.ts", "seedance-visuals.js", "skill.md"],
            script: [
              'import { WebCross } from "@webcross/sdk";',
              'export async function run(productBrief, targetStore) {',
              '  const prompts = await WebCross.ai.writePrompts(productBrief);',
              '  const studio = await WebCross.open("seedance.volcengine.com");',
              '  const candidates = await studio.generateBatch(prompts, { count: 3 });',
              '  const approved = await WebCross.human.confirmAssets(candidates);',
              '  const seller = await WebCross.useProfile(targetStore);',
              '  await seller.uploadProductGallery(productBrief.sku, approved);',
              '}',
              'export const skill = WebCross.toSkill("seedance-ecom-visuals");',
            ],
            deliveryEyebrow: "已保存 · 含 AI 写词与人工验收节点",
            deliveryCaption: "AI 撰写 Prompt · 人工确认效果 · 自动上传电商",
          },
          reuse: {
            url: "seedance.volcengine.com/studio/generate",
            studioName: "Dreamina AI · Seedance2.5 · 复用运行",
            skill: "seedance-ecom-visuals",
            script: "seedance-visuals.js",
            runTitle: "自动化 / 新品素材批量生产",
            enterHint: "按 Enter 启动工作流复用",
            running: "AI 正在撰写新品 Prompt 并驱动 Seedance 出图",
            complete: "用户已确认 2 张素材 · 已上传至 Amazon",
            logLines: [
              "$ webcross run seedance-visuals.js --sku=HRB-BOTTLE-750",
              "› AI 写词：已基于保温杯卖点生成 3 组新 Prompt",
              "› 卡点：Seedance 3 图就绪，等待人工确认效果",
            ],
            steps: [
              "载入 Seedance 视觉工作流",
              "AI 撰写新品 3 组出图 Prompt",
              "批量出图并暂停待人工确认效果",
              "确认通过，自动上传至电商后台",
            ],
            flowBadges: ["AI 写 Prompt", "Seedance 生成 3 图", "人工确认效果", "上传电商平台"],
            aiPromptLabel: "AI 为新品自动撰写 Prompt · HRB-BOTTLE-750",
            aiPrompt: "极简浅灰洞石展台与户外暖阳，Harbor 750ml 雾霾绿磨砂不锈钢保温杯，自然建筑侧光与柔焦植物阴影，高级电商主图",
            humanGateWaiting: "暂停中 · 请人工确认生图效果",
            humanGateApproved: "人工已确认 2 张 · 自动上传完成",
            candidates: [
              {
                label: "方案 01 · 洞石极简棚拍",
                kind: "IMAGE · 4:5",
                image: "/demo/bottle-studio.webp",
                approved: true,
                approvedTag: "已确认 · 主图 1",
                rejectedTag: "未采用",
              },
              {
                label: "方案 02 · 户外暖阳场景",
                kind: "IMAGE · 4:5",
                image: "/demo/bottle-outdoor.webp",
                approved: true,
                approvedTag: "已确认 · 场景图",
                rejectedTag: "未采用",
              },
              {
                label: "方案 03 · 棚拍白底精修",
                kind: "VIDEO · 5s",
                image: "/demo/bottle-packshot.webp",
                approved: false,
                approvedTag: "已确认",
                rejectedTag: "本次不选",
              },
            ],
            resultTitle: "HRB-BOTTLE-750 · 2 张素材已上传",
            resultNote: "AI 写词 + 人工确认效果 + 自动上传全流程已完成",
            uploadSummary: "已直传 Amazon 店铺商品图库 · HRB-BOTTLE-750",
          },
        },
        publish: {
          sectionTitleAccent: "Omnichannel",
          sectionTitle: "跨社媒多平台，一键自动配文并发布",
          sectionSubtitle: "读取刚验收通过的商品图与视频，AI 自动按平台调性撰写标题、正文与 Hashtag，一次发布至 Facebook、X、Instagram、Threads 与 Pinterest，封装后新品随时复用。",
          moreCasesLabel: "查看更多使用案例",
          tabLabel: "跨社媒自动发布",
          steps: [
            { title: "AI 自动发布多平台", description: "按平台语境自动写标题、正文与标签并发布" },
            { title: "构建为可复用工作流", description: "沉淀五端账号环境与发布节奏为 Skill" },
            { title: "下一次任务复用", description: "换入新素材，五端自动生成文案并同步上线" },
          ],
          prompts: [
            "读取刚验收通过的 Harbor 500ml 陶瓷杯主图与短视频，按各平台风格自动撰写标题、正文和 Hashtag，依次发布到 Facebook、X、Instagram、Threads 和 Pinterest。",
            "把刚才五平台自动配文与跨端发布流程封装成可复用工作流，保留各平台的独立登录会话与 AI 差异化文案节点。",
            "复用跨社媒发布工作流处理新品「Harbor 750ml 保温杯」视觉素材：AI 自动生成五套平台文案与标签并同步发布。",
          ],
          run: {
            assetLabel: "已验收素材输入 · 源自 Seedance",
            assetTitle: "Harbor 500ml 哑光陶瓷杯 · 2 图 + 1 视频",
            assetMeta: "4:5 场景主图 · 1:1 棚拍 · 5s 蒸汽短视频",
            assetImage: "/demo/mug-lifestyle.webp",
            aiStatusWriting: "AI 正在为 5 个社媒平台撰写差异化标题、正文与 Hashtag...",
            aiStatusDone: "5 个社媒平台均已自动配文并完成发布",
            posts: [
              {
                platform: "facebook",
                name: "Facebook",
                handle: "Harbor Goods Official",
                formatTag: "品牌专页长贴 · 附直达链",
                headline: "把早晨第一杯咖啡，装进 380g 温润哑光手感里",
                body: "Harbor 500ml 奶白石釉陶瓷杯秋季现货回归！食品级哑光釉面、支持洗碗机，下单附品牌礼盒装。",
                hashtags: "#HarborGoods #HomeCoffee #CeramicMug",
                publishedMetric: "已发布至专页 · 附带商店链接",
              },
              {
                platform: "x",
                name: "X",
                handle: "@harborgoods",
                formatTag: "精炼种草短推 · 4:5 实拍",
                headline: "为什么一张书桌总缺一只顺手的奶白陶瓷杯？",
                body: "试过 500ml 大容量 + 哑光石釉手感就回不去了。美国 / 英国仓同步补货，评论区直达链接。",
                hashtags: "#DeskSetup #MinimalistHome #CoffeeTime",
                publishedMetric: "已发送主贴 · 自动挂出首评链接",
              },
              {
                platform: "instagram",
                name: "Instagram",
                handle: "@harbor.studio",
                formatTag: "轮播图文 + 5s Reels",
                headline: "Morning light meets matte stone-white.",
                body: "晨光木桌与热气微距双视角呈现，点击主页链接探索 Harbor 秋季器皿系列。",
                hashtags: "#MinimalLiving #CoffeeAesthetic #CeramicDesign #HarborStudio",
                publishedMetric: "已同步 Feed + Reels",
              },
              {
                platform: "threads",
                name: "Threads",
                handle: "@harbor.studio",
                formatTag: "轻松互动话题贴",
                headline: "你们工位上每天用得最多的那只杯子长什么样？",
                body: "我们刚把 Harbor 500ml 哑光奶白款重新补满仓了，放桌上一整天看着都治愈。",
                hashtags: "#工位好物 #日常器皿 #ThreadsCoffee",
                publishedMetric: "已发布 · 开启评论自动巡检",
              },
              {
                platform: "pinterest",
                name: "Pinterest",
                handle: "Harbor Home Boards",
                formatTag: "SEO 灵感 Pin · 绑定商详",
                headline: "Nordic Matte Stone-White Ceramic Coffee Mug 500ml",
                body: "Warm oak desk styling & minimalist kitchen ceramic gift idea — direct product pin linked.",
                hashtags: "#KitchenAesthetic #CeramicMug #NordicHome #GiftIdeas",
                publishedMetric: "已钉入 Autumn Tableware 画板",
              },
            ],
          },
          save: {
            headerEyebrow: "自动化 / WORKFLOW BUILDER",
            workflowName: "omnichannel-social-publish",
            generating: "正在抽象五端配文与发布模板",
            testing: "正在校验五平台独立会话与发布权限",
            saved: "已封装为跨平台分发 Skill",
            planLabel: "沉淀为可复用五端分发链路",
            plan: [
              { title: "读取已验收视觉素材", note: "自动接收图片/短视频并按平台规格裁剪" },
              { title: "AI 分平台撰写标题正文", note: "按 FB / X / IG / Threads / Pin 语境独立成文" },
              { title: "绑定 5 套独立账号环境", note: "各自沿用隔离登录态与住宅 IP，防关联" },
              { title: "导出可复用分发 Skill", note: "下一次换新品图，一键五端自动上线" },
            ],
            businessAdvice: "一套已验收素材经过 AI 分语境改写，避免 5 个平台发一模一样的硬广文案被限流。",
            files: ["omnichannel.ts", "social-publish.js", "skill.md"],
            script: [
              "export async function run(mediaAssets, brief) {",
              "  const platforms = ['facebook', 'x', 'instagram', 'threads', 'pinterest'];",
              "  const copies = await WebCross.ai.adaptCopy(brief, platforms);",
              "  await Promise.all(platforms.map(async (site) => {",
              "    const env = await WebCross.useProfile(`brand-${site}`);",
              "    await env.publishPost({ media: mediaAssets, ...copies[site] });",
              "  }));",
              "}",
              "export const skill = WebCross.toSkill('omnichannel-social-publish');",
            ],
            deliveryEyebrow: "SKILL DELIVERED",
            deliveryCaption: "已保存至技能库 · 下次新品素材可直接五端复用",
          },
          reuse: {
            skill: "omnichannel-social-publish",
            script: "social-publish.js",
            assetLabel: "新品复用输入 · HRB-BOTTLE-750",
            assetTitle: "Harbor 750ml 雾霾绿保温杯 · 2 张已验收主图",
            assetMeta: "自动替换素材 · 复用五端隔离账号与发布链路",
            assetImage: "/demo/bottle-outdoor.webp",
            aiStatusRunning: "AI 正在为新品保温杯重写 5 套平台文案并并发发布...",
            aiStatusDone: "新品 5 大平台全部同步上线 · 0 人工重复粘贴",
            posts: [
              {
                platform: "facebook",
                name: "Facebook",
                handle: "Harbor Goods Official",
                formatTag: "新品首发长贴",
                headline: "24 小时保冷，把山野雾霾绿带去每一次出行",
                body: "Harbor 750ml 双层不锈钢保温杯正式上新：亲肤哑光漆面、防漏提环，早鸟期满 £50 包邮。",
                hashtags: "#HarborOutdoor #InsulatedBottle #NewDrop",
                publishedMetric: "新品贴已发布 · 转化追踪开启",
              },
              {
                platform: "x",
                name: "X",
                handle: "@harborgoods",
                formatTag: "新品速报短推",
                headline: "Harbor 750ml 雾霾绿保温杯上架了。",
                body: "洞石棚拍 + 户外实测两版视觉刚刚验收完，现已在官网与英国站同步开售。",
                hashtags: "#EDC #OutdoorGear #Harbor750",
                publishedMetric: "已推送 · 附商品卡片",
              },
              {
                platform: "instagram",
                name: "Instagram",
                handle: "@harbor.studio",
                formatTag: "4:5 户外大片轮播",
                headline: "Slate-sage steel, built for sunlit trails.",
                body: "从通勤桌面到周末山野，一只 750ml 哑光保温杯承包全天冰饮与热茶。",
                hashtags: "#SageGreen #EverydayCarry #HarborStudio #OutdoorStyle",
                publishedMetric: "已发布至主页 · 自动挂载商品标签",
              },
              {
                platform: "threads",
                name: "Threads",
                handle: "@harbor.studio",
                formatTag: "晒图问答贴",
                headline: "户外露营和通勤二选一，你们更偏爱 500ml 还是 750ml？",
                body: "刚把雾霾绿 750ml 新款拍完上线，阳光下这个哑光质感太耐看了。",
                hashtags: "#通勤水杯 #户外美学 #HarborGoods",
                publishedMetric: "已上线 · 关联互动工作流",
              },
              {
                platform: "pinterest",
                name: "Pinterest",
                handle: "Harbor Home Boards",
                formatTag: "高转化购物 Pin",
                headline: "Matte Slate-Sage 750ml Insulated Travel Bottle",
                body: "Minimalist stainless steel hydration aesthetic for outdoor picnics and clean workspaces.",
                hashtags: "#TravelBottle #MinimalAesthetic #OutdoorEssentials",
                publishedMetric: "已发布至 Outdoor Lifestyle 画板",
              },
            ],
            summaryTitle: "新品 5 大社媒平台同步发布完成",
            summaryNote: "一套素材自动产出 5 份差异化标题/正文/Hashtag，全程 0 手动切换账号",
          },
        },
      },
    },
  },
  background: {
    title: "一台设备安全管理100+账号",
    description: "WebCross AI Agent 可以调用各账号已有的独立环境，沿用对应的指纹、代理和登录状态，不用来回切换登录，省时省力。",
    ordinaryTitle: "AI Agent + 普通浏览器",
    ordinaryItems: ["使用当前浏览器的页面和状态", "任务围绕当前账号进行", "切换账号时需要重新确认状态", "返回当前任务结果"],
    webcrossTitle: "WebCross AI Agent",
    ordinaryScope: "当前会话 · 单账号",
    webcrossScope: "独立环境 · 多账号",
    comparisonRows: [
      { ordinary: "只能使用当前会话的浏览器环境", webcross: "调用每个账号已有的独立环境" },
      { ordinary: "换号时需手动切换配置、确认登录", webcross: "沿用指纹、代理和登录状态" },
      { ordinary: "多个账号的任务需逐个委派", webcross: "按账号批量委派任务" },
      { ordinary: "只能查看当前账号的进度和结果", webcross: "分别记录每个账号的进度和结果" },
    ],
    accounts: [{ name: "美国店铺 · 账号 A", task: "检查活动价格与库存", status: "执行中" }, { name: "英国店铺 · 账号 B", task: "复核优惠券状态", status: "已完成" }, { name: "社媒账号 · 账号 C", task: "整理帖子与评论", status: "等待调度" }],
    stage: {
      ordinaryChrome: "当前浏览器 · 仅限单会话",
      ordinaryBadge: "单账号锁定",
      ordinaryInterruptTitle: "切换至账号 B 时触发登录验证",
      ordinaryInterruptNote: "Cookie 与环境共用，需退出重登并二次验证",
      ordinaryQueueLabel: "其余账号排队阻塞",
      ordinaryBlockedBadge: "等待中",
      ordinarySingleOnly: "仅返回当前会话结果",
      webcrossPoolBadge: "100+ 独立环境池",
      webcrossDispatchLabel: "并发调度",
      webcrossSyncedBadge: "状态独立已保存",
      beatCaptions: [
        "多账号独立容器就绪",
        "免重登 · 沿用各自指纹与 IP",
        "多账号任务并发推进",
        "各账号结果分别落盘",
      ],
      profiles: [
        {
          name: "美国店铺 · A",
          account: "ops•••@harbor.com",
          regionIp: "US · 34.212.•••.128",
          fingerprint: "macOS 15",
          task: "上架商品并记录回执",
          result: "已完成 #AMZ-8421",
        },
        {
          name: "英国店铺 · B",
          account: "uk•••@harbor.com",
          regionIp: "UK · 51.140.•••.42",
          fingerprint: "Win 11",
          task: "批量处理 3 款 SKU",
          result: "已提交 3/3 SKU",
        },
        {
          name: "品牌社媒 · C",
          account: "@harbor.studio",
          regionIp: "US · 104.28.•••.19",
          fingerprint: "macOS 15",
          task: "识别评论咨询与私信",
          result: "3 线索 · 2 私信",
        },
      ],
    },
  },
  cases: {
    title: "从你每天打开浏览器做的工作开始",
    description: "不只展示快速点击。每个场景都看清输入是什么、实际做了什么、最后得到什么。",
    items: [
      { tab: "商品上架", title: "从商品资料，到平台上架反馈", description: "让 AI 填写商品字段、上传图片并记录平台反馈；常用步骤可保存给下一款商品复用。", input: "商品资料、图片、卖家账号、目标站点", action: "填写标题与规格、上传图片、提交并读取反馈", output: "提交记录、平台状态和待处理项", visualTitle: "Amazon Seller Central · 提交记录", rows: [{ label: "商品字段", value: "标题 / 规格 / 图片", state: "已填写" }, { label: "平台反馈", value: "已接收 · 处理中", state: "待审核" }, { label: "前台可见", value: "单独打开商品页确认", state: "待确认" }] },
      { tab: "活动巡检与优惠券", title: "活动上线后，及时发现价格与库存差异", description: "跨平台核对同一 SKU，按你授权的方案设置优惠券，再重新检查变更结果。", input: "SKU 映射、活动价格、库存口径、优惠券规则", action: "逐店核对、按授权设置优惠券、保留变更记录", output: "差异清单、优惠券变更记录和复核状态", visualTitle: "活动巡检 · 差异与复核", rows: [{ label: "店铺 A", value: "$29 · 库存 12 · 优惠券生效", state: "一致" }, { label: "店铺 B", value: "$32 · 库存 8 · 优惠券排期", state: "有差异" }, { label: "下一步", value: "按授权方案调整并复核", state: "待处理" }] },
      { tab: "竞品帖子及评论分析", title: "看见竞品发了什么，也看见评论在问什么", description: "收集指定时间范围内的帖子与可访问评论，归纳主题、问题和内容机会，并附来源。", input: "竞品账号、时间范围、语言和分析问题", action: "读取帖子与实际可见评论、整理来源、归纳主题", output: "来源表、讨论主题、内容建议与覆盖范围", visualTitle: "竞品分析 · 最近 7 天", rows: [{ label: "最新帖子", value: "原帖链接与发布日期", state: "已归档" }, { label: "评论问题", value: "实际可见的评论样本", state: "已整理" }, { label: "内容建议", value: "关联观察，注明样本范围", state: "可溯源" }] },
    ],
  },
  environment: {
    title: "你的 Agent、账号与 IP 环境，分别管理",
    description: "沿用熟悉的工作方式，让每个账号拥有独立会话、地区 IP 与浏览器指纹。",
    agentsTitle: "接入熟悉的 Agent",
    agentsText: "通过适配的 Skill、CLI 或 MCP 控制浏览器。也可以选择使用 WebCross AI 协助你的工作。",
    agents: ["Claude Code", "Codex", "WebCross AI", "Skill / CLI / MCP"],
    accountsTitle: "多个账号，独立会话",
    accountsText: "店铺 A 与店铺 B 各自使用独立 IP 和浏览器指纹，账号之间互不串用。",
    accountLabels: { login: "已登录账号", session: "当前会话", network: "代理出口", fingerprint: "浏览器指纹" },
    accounts: [
      { name: "店铺 A", account: "店铺 A · ops•••@brand.com", session: "实例 A", region: "美国 · 住宅代理", ip: "34.212.•••.128", fingerprint: "Chrome 143 · macOS 15" },
      { name: "店铺 B", account: "店铺 B · uk•••@brand.com", session: "实例 B", region: "英国 · 住宅代理", ip: "51.140.•••.42", fingerprint: "Chrome 143 · Windows 11" },
    ],
    localNotice: "WebCross 不接触你的数据",
    localTitle: "数据本地存放，你的数据你做主",
    localLines: [
      "浏览器会话只保存在你的电脑",
      "每次读取页面或操作浏览器，都需要你授权",
    ],
    localFlow: {
      task: "用户任务",
      taskMeta: "一句话指令",
      harness: "Harness",
      harnessMeta: "WebCross 执行层",
      gate: "需要你授权",
      gateMeta: "确认后才继续",
      browser: "Chromium",
      browserMeta: "本地浏览器",
      sites: ["shop.example", "tickets.example", "socialmedia.example"],
      sitesLabel: "目标站点",
    },
  },
  marketplace: {
    eyebrow: "COMING SOON · SKILL MARKET",
    title: "Skill 开放市场",
    description: "可复用的 Skill，覆盖 100+ 站点场景\n跑通过一次的任务，下一次直接调用",
    comingSoon: "敬请期待",
    sidebarTitle: "站点分类",
    searchPlaceholder: "搜索 Skill、脚本或站点",
    creatorAction: "提交你的 Skill / 脚本",
    creatorTitle: "成为首批 Skill 创作者",
    creatorText: "市场开放后，你可以在这里发布 Skill，让下一次任务直接复用",
    footerNote: "首批 Skill 与脚本正在整理中，开放时间以官方通知为准",
    categories: [
      { id: "amazon", name: "Amazon", cards: [
        {
          title: "商品价格与库存巡检", description: "批量读取商品页价格、库存与促销状态，输出带时间戳的差异表", kind: "script",
        },
        {
          title: "竞品评论差评归因", description: "整理公开可见差评，归纳产品缺陷、物流与客服问题", kind: "skill",
        },
        {
          title: "Listing 全流程上架", description: "从商品资料到标题、规格、图片与平台反馈，完整记录上架过程", kind: "skill",
        },
        {
          title: "促销活动一致性核验", description: "核对活动价、优惠券和前台展示，标记异常并保留来源", kind: "script",
        },
      ] },
      { id: "tiktok-shop", name: "TikTok Shop", cards: [
        {
          title: "商品与价格采集", description: "读取目标店铺商品、价格与活动信息，生成可对比清单", kind: "skill",
        },
        {
          title: "上传带货视频", description: "上传本地带货视频并关联商品，记录发布状态与平台反馈", kind: "script",
        },
        {
          title: "评论与售后问题归因", description: "汇总公开评论与售后关键词，识别高频问题与产品机会", kind: "skill",
        },
        {
          title: "店铺状态巡检", description: "定时检查商品上架、库存和活动状态，记录异常并输出报告", kind: "script",
        },
      ] },
      { id: "airbnb", name: "Airbnb", cards: [
        {
          title: "房源价格与可订日历", description: "采集公开房源价格、可订日期和基础信息，导出为表格", kind: "script",
        },
        {
          title: "竞品房源对比", description: "对比同区域房源价格、评分与设施，生成可复用的竞品观察", kind: "skill",
        },
        {
          title: "区域搜索页采集", description: "按地区与日期读取搜索结果，保留房源链接与关键字段", kind: "skill",
        },
        {
          title: "评论与设施抽取", description: "整理公开评论中的设施反馈与体验问题，输出结构化摘要", kind: "script",
        },
      ] },
      { id: "youtube", name: "YouTube", cards: [
        {
          title: "频道更新与视频筛选", description: "跟踪频道新视频，按发布时间与主题筛选值得关注的条目", kind: "script",
        },
        {
          title: "字幕与摘要导出", description: "读取公开字幕或转写结果，生成摘要与来源链接", kind: "skill",
        },
        {
          title: "评论观点聚类", description: "整理高相关评论，归纳观众观点、争议与内容机会", kind: "skill",
        },
        {
          title: "竞品选题分析", description: "收集竞品近期视频表现与标题模式，输出选题参考", kind: "script",
        },
      ] },
      { id: "reddit", name: "Reddit", cards: [
        {
          title: "子版块主题追踪", description: "按关键词和版块筛选帖子，保留热度、时间与链接", kind: "script",
        },
        {
          title: "高赞评论与争议点", description: "读取公开评论，提炼高赞观点、反方意见和讨论焦点", kind: "skill",
        },
        {
          title: "品牌与产品提及监控", description: "跟踪品牌词与产品名提及，整理情绪和问题类型", kind: "skill",
        },
        {
          title: "帖子与评论来源导出", description: "将帖子、评论与 permalink 导出为可复核的来源表", kind: "script",
        },
      ] },
      { id: "x", name: "X", cards: [
        {
          title: "关键词与话题追踪", description: "监控关键词、话题和账号动态，按时间整理相关帖子", kind: "script",
        },
        {
          title: "帖子与评论采集", description: "读取公开帖子与可见回复，提炼观点和传播线索", kind: "skill",
        },
        {
          title: "趋势与情绪摘要", description: "汇总热门话题与情绪变化，保留代表性帖子作为依据", kind: "script",
        },
        {
          title: "竞品账号动态观察", description: "整理竞品近期发布、互动与内容方向，形成观察笔记", kind: "skill",
        },
      ] },
      { id: "whatsapp", name: "WhatsApp", cards: [
        {
          title: "群消息整理与待办", description: "把群内待办、时间点和负责人整理成清晰清单", kind: "skill",
        },
        {
          title: "客户问题归类", description: "按主题归类客户消息，识别高频问题并输出处理建议", kind: "script",
        },
        {
          title: "会话摘要与跟进", description: "提炼会话结论、未完成事项和下一步跟进动作", kind: "skill",
        },
        {
          title: "消息批量导出", description: "在授权范围内导出可检索的消息记录", kind: "script",
        },
      ] },
      { id: "facebook", name: "Facebook", cards: [
        {
          title: "主页内容与互动采集", description: "收集公开主页帖子、互动数据与发布时间", kind: "script",
        },
        {
          title: "广告素材观察", description: "整理公开广告素材与落地页线索，保留来源", kind: "skill",
        },
        {
          title: "群组讨论主题", description: "归纳公开群组讨论的热门问题与用户需求", kind: "skill",
        },
        {
          title: "评论线索整理", description: "提取公开评论中的购买意向、问题与联系方式线索", kind: "script",
        },
      ] },
      { id: "instagram", name: "Instagram", cards: [
        {
          title: "账号主页数据采集", description: "采集公开主页资料、帖子与互动数据", kind: "script",
        },
        {
          title: "帖子与评论分析", description: "提炼内容主题、评论反馈与可借鉴的表达", kind: "skill",
        },
        {
          title: "竞品内容选题", description: "对比竞品近期选题与互动表现，输出内容机会", kind: "skill",
        },
        {
          title: "达人合作线索", description: "按领域和互动质量筛选公开达人账号，整理合作线索", kind: "script",
        },
      ] },
      { id: "linkedin", name: "LinkedIn", cards: [
        {
          title: "职位列表采集", description: "按关键词和地点收集公开职位，保留发布时间与链接", kind: "script",
        },
        {
          title: "自动投递岗位申请", description: "按你的条件筛选职位并自动填写申请，提交前保留确认", kind: "skill",
        },
        {
          title: "行业内容监测", description: "跟踪行业账号与话题，汇总值得关注的观点", kind: "skill",
        },
        {
          title: "招聘流程自动跟进", description: "整理候选人状态与待办，按节点提醒下一步动作", kind: "script",
        },
      ] },
      { id: "zillow", name: "Zillow", cards: [
        {
          title: "房源列表与价格采集", description: "读取公开房源价格、面积、卧室数和链接，导出表格", kind: "script",
        },
        {
          title: "区域市场对比", description: "对比同区域房源的挂牌价与特征，生成市场观察", kind: "skill",
        },
        {
          title: "房源详情抽取", description: "抓取指定房源的设施、税费与历史价格信息", kind: "skill",
        },
        {
          title: "租金与历史价格追踪", description: "定期记录租金与挂牌价变化，保留时间序列", kind: "script",
        },
      ] },
      { id: "google-bing-serp", name: "Google & Bing SERP", cards: [
        {
          title: "搜索结果与排名采集", description: "读取公开搜索结果页，记录排名、标题与链接", kind: "script",
        },
        {
          title: "品牌词曝光监控", description: "跟踪品牌词在搜索中的曝光与结果变化", kind: "skill",
        },
        {
          title: "竞品广告位观察", description: "记录公开广告位与落地页线索，保留查询条件", kind: "script",
        },
        {
          title: "长尾关键词拓展", description: "从搜索结果与相关词中整理长尾关键词机会", kind: "skill",
        },
      ] },
    ],
  },
  comparison: {
    dimension: "能力维度",
    supported: "支持",
    unsupported: "不支持",
    title: "哪种浏览器方案适合你？",
    description: "别再为选择使用哪个 Agentic Browser 而反复挑选",
    promo: "使用 WebCross 能够帮助你快速完成日常重复性工作，立即使用就是赚到。",
    note: "本表为方案类型层面的方向性对比，具体能力取决于产品版本、配置和接入方式；Token 与耗时未按同条件实测。",
    columns: [
      { name: "浏览器扩展", meta: "Claude / Codex in Chrome" },
      { name: "内置浏览器", meta: "Claude / ChatGPT built-in" },
      { name: "云浏览器", meta: "Browserbase / Browser Use" },
      { name: "Browser CLI", meta: "playwright / chrome devtools mcp" },
      { name: "RPA", meta: "UiPath" },
    ],
    dimensions: [
      {
        feature: "tokens",
        label: "Token 消耗",
        webcross: { value: "固定步骤复跑为 0", note: "首次用 AI 探索页面，以及复跑时交给 AI 判断的环节，按实际模型调用消耗 Token。", tone: "good" },
        values: [
          { value: "高", note: "每步都要重读页面", tone: "bad" },
          { value: "高", note: "依赖平台上下文计费", tone: "bad" },
          { value: "中", note: "按任务和 Agent 计费", tone: "mid" },
          { value: "高", note: "上下文需自行控制，通常偏高", tone: "bad" },
          { value: "无", note: "不调用大模型", tone: "neutral" },
        ],
      },
      {
        feature: "agents",
        label: "适配不同 AI Agent",
        webcross: { value: "高", note: "Skill / CLI / MCP 可接多类 Agent", tone: "good" },
        values: [
          { value: "低", note: "通常绑定所属扩展", tone: "bad" },
          { value: "低", note: "仅平台 AI", tone: "bad" },
          { value: "高", note: "SDK / API 可接多类 Agent", tone: "good" },
          { value: "高", note: "可按 Agent 或 MCP 接入", tone: "good" },
          { value: "中", note: "取决于厂商是否适配", tone: "mid" },
        ],
      },
      {
        feature: "accounts",
        label: "多账号登录",
        webcross: { value: "支持", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "fingerprint",
        label: "指纹与独立代理 IP",
        webcross: { value: "支持", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
        ],
      },
      {
        feature: "parallel",
        label: "多任务并发",
        webcross: { value: "支持", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "foreground",
        label: "不影响电脑前台工作",
        webcross: { value: "支持", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "code",
        label: "可复用的 JS Skill",
        webcross: { value: "支持", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
        ],
      },
      {
        feature: "local",
        label: "数据保存本地",
        webcross: { value: "支持", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "setup",
        label: "配置与学习门槛",
        webcross: { value: "低", note: "自然语言即可，零配置", tone: "good" },
        values: [
          { value: "低", note: "安装即用，但依赖宿主 Agent", tone: "good" },
          { value: "低", note: "开箱即用，访问网站受平台限制", tone: "good" },
          { value: "中", note: "需要 API Key 与 SDK 开发", tone: "mid" },
          { value: "高", note: "需装 CLI、写脚本或配 MCP", tone: "bad" },
          { value: "高", note: "需搭建流程与调试", tone: "bad" },
        ],
      },
    ],
  },
  faq: {
    title: "FAQ",
    description: "",
    items: [
      { q: "什么是 WebCross？", a: "WebCross 是一款面向网页自动化的智能体浏览器。基于fork Chromium 内核，让 Agent 用自然语言接收任务，替您完成商品价格巡检、批量表单填报、跨平台内容采集与互动。任务全程后台执行，账号使用与任务过程保持清晰可控。" },
      { q: "和 Playwright、Puppeteer 有什么不同？", a: "Playwright / Puppeteer 是嵌入代码的自动化库，依赖选择器驱动页面，网站改版脚本就可能失效，每一步都要手写。WebCross 用fork Chromium 内核直驱，指令直达渲染流程；用自然语言下达任务即可执行，无需编写脚本。" },
      { q: "和 Browser Use、Claude for Chrome 等方案有什么不同？", a: "多数同类方案在 Chrome 上再加一层扩展或适配层，每一步都有往返开销。WebCross 提供隔离的账号会话、可审计的执行记录、敏感节点人工接管，以及指纹与出口 IP 的独立配置，多账号并发互不串号。" },
      { q: "多个账号同时运营，会被平台关联吗？", a: "每个账号可使用独立浏览器指纹与独立出口 IP，IP 池可随时切换，会话彼此隔离。指纹模板支持复制与批量应用，多店铺、多账号可以并行运行。" },
      { q: "支持哪些平台？如何收费？", a: "支持 macOS 13+ 与 Windows 10 / 11+。公测阶段全功能免费：下载安装后按系统提示开启权限，在控制面板输入第一条自然语言任务即可。" },
      { q: "什么是指纹浏览器？WebCross 算吗？", a: "指纹浏览器指让每个账号拥有独立、可配置的浏览器指纹：出口 IP、时区、语言、设备特征都尽量自然且互不关联，网站更愿意把访问当作真实用户。WebCross 在每个实例里独立配置指纹与出口 IP，用拟人的键鼠方式操作页面。它不做破解，也不承诺绕过平台规则。" },
    ],
    firstTitle: "第一次任务，从一张商品清单开始",
    firstText: "不需要先搭复杂系统。选一个今天就要完成的任务，看清过程和结果，再决定哪些步骤值得复用。",
    firstSteps: ["下载并启动 WebCross", "连接你熟悉的 Agent", "输入商品清单和检查要求", "查看结果，保存可复用步骤"],
  },
  closing: { title: "把重复工作交给 WebCross，", titleAccent: "把时间还给生活", description: "下载 WebCross，立即体验。", secondary: "三分钟使用指南" },
  tech: {
    title: "WebCross 如何工作",
    description: "这里保留给技术评估者的内容：Agent、浏览器与流程执行各自负责什么，数据如何流动，以及性能应该如何测量。首页只讲任务与结果。",
    back: "返回产品首页",
    architectureTitle: "职责分层，不把所有能力都叫 AI。",
    architecture: [
      { title: "Agent / 创建工具", text: "理解任务、做出判断；通过支持的创建工具编写、调试和保存流程。", items: ["任务拆解与决策", "结果分析与异常判断", "流程创建体验按工具区分"] },
      { title: "WebCross", text: "提供完整浏览器控制、独立实例、页面观测与已保存流程的执行。", items: ["页面读取与浏览器操作", "后台实例与人工接手", "Workflow 执行与运行记录"] },
      { title: "目标网站与平台", text: "返回页面状态、业务反馈与验证要求；最终结果以平台实际响应为准。", items: ["登录状态与页面反馈", "提交处理与审核状态", "验证码和权限要求"] },
    ],
    engineTitle: "fork Chromium 内核与页面理解，放在执行层。",
    engineDescription: "WebCross 在浏览器执行层提供页面观测与操作能力，减少外部适配环节。这里描述架构职责，不用缺少同条件实测的毫秒数或速度倍数证明优势。",
    engineLayers: [{ title: "Agent 指令", text: "点击、输入、读取或流程步骤" }, { title: "WebCross 执行层", text: "页面观测、目标定位、动作执行与状态记录" }, { title: "浏览器页面", text: "渲染结果、控件状态和平台反馈" }],
    observationTitle: "一次观测，保留页面范围与控件状态。",
    observationText: "页面全景用于理解可见内容、控件与关系；页面变化清晰标出，需要时再展开元素详情。可定位不等于可操作，可见性与状态分别呈现。",
    flowTitle: "一次任务的数据路径",
    flowDescription: "任务指令由 Agent 理解；WebCross 操作本地浏览器；必要的页面信息可能发送给你选择的模型服务。具体字段与传输范围以实际接入和当前版本为准。",
    flow: [{ title: "你的指令与资料", text: "商品清单、目标网站、账号实例和任务要求" }, { title: "Agent 理解与规划", text: "选择页面动作，必要时请求人工处理" }, { title: "WebCross 执行", text: "读取页面、操作浏览器或连续执行流程" }, { title: "平台响应与结果", text: "保存平台反馈、完成项和异常项" }],
    workflowTitle: "创建与复用，分开衡量。",
    workflowDescription: "第一次探索页面和创建流程，与后续执行已保存流程，是两种不同成本。复用减少重复探索，但不承诺固定的 Token 或时间百分比。",
    workflowStages: [{ title: "创建阶段", text: "页面探索、步骤编写、调试验证、保存流程包。记录完整模型轮次与人工投入。" }, { title: "执行阶段", text: "读取新输入，由 WebCross 连续执行固定步骤，在需要判断时交给 Agent。" }, { title: "结果阶段", text: "保留完成项、异常项、平台反馈和运行记录，不用“运行成功”替代业务结果。" }],
    recordsTitle: "运行记录应该能回答什么？",
    recordsDescription: "记录用于审阅与回溯，而不是装饰性的日志动画。",
    records: ["哪个实例、账号和页面执行了任务", "执行了什么动作，输入与结果摘要是什么", "平台返回了处理中、成功还是异常", "人工在哪里介入，任务如何继续", "本次是创建流程还是复用流程"],
    benchmarkTitle: "性能口径：先保留原始记录，再谈提升。",
    benchmarkDescription: "以下为评测表结构示意，不是实测结果。正式数据应来自同任务、同账号条件和明确版本的可复核记录。",
    benchmarkHeaders: ["指标", "创建 / 首次执行", "复用执行", "必须同时记录"],
    benchmarkRows: [["端到端任务耗时", "待实测", "待实测", "起止点、机器、网络与页面状态"], ["模型 Token", "待实测", "待实测", "输入、输出、缓存读取、缓存写入"], ["模型调用轮次", "待实测", "待实测", "Agent、模型与流程版本"], ["任务结果", "待实测", "待实测", "平台反馈、完成项、异常项"], ["人工介入", "待实测", "待实测", "介入原因、次数与等待时间"]],
    benchmarkNote: "单次页面操作延迟不等于完整任务耗时；旧页面中的速度倍数和 Token 百分比不应在缺少原始运行记录时沿用。",
    dataTitle: "数据边界，按服务分别说明。",
    dataDescription: "本地浏览器、模型服务与可能存在的 WebCross 服务不能混为一句“数据不出本地”。",
    data: [{ title: "本地浏览器", text: "账号会话与浏览器存储保存在本机。独立实例用于隔离不同账号和任务。" }, { title: "你选择的 Agent / 模型", text: "云端 AI 可能接收任务所需页面信息。具体范围取决于连接方式、工具调用与模型服务商。" }, { title: "代理与目标平台", text: "网络出口由配置的代理决定；提交内容、登录与业务结果由目标平台处理。" }],
  },
};

const en: HomeCopy = {
  navHow: "How it works",
  common: { download: "Download WebCross for free", guide: "User Guide", how: "See how it works", replay: "Replay demo", pause: "Pause", play: "Play", next: "Next", input: "You provide", action: "What happens", output: "You receive" },
  hero: {
    titleA: "Let WebCross handle the browser busywork.",
    titleB: "Take back your workday.",
    tagline: "WebCross - The next-generation browser built for AI",
    scrollHint: "Scroll to watch 4 live automation workflows",
    previewCards: [
      {
        id: "listing",
        targetId: "workflow",
        badge: "Amazon Seller",
        title: "Cross-Store Listing",
        liveStatus: "Store B · 3 new SKUs queued",
        ctaLabel: "Explore",
      },
      {
        id: "social",
        targetId: "workflow-social",
        badge: "Instagram",
        title: "Comments & DM Follow-Up",
        liveStatus: "3 buyer inquiries · 2 active DMs",
        ctaLabel: "Explore",
      },
      {
        id: "seedance",
        targetId: "workflow-seedance",
        badge: "Seedance2.5",
        title: "AI Visuals + Human Check",
        liveStatus: "2/3 approved · uploading to Amazon",
        ctaLabel: "Explore",
      },
      {
        id: "publish",
        targetId: "workflow-publish",
        badge: "5 Platforms",
        title: "Omnichannel Auto-Publish",
        liveStatus: "FB · X · IG · Threads · Pinterest",
        ctaLabel: "Explore",
      },
    ],
  },
  workflow: {
    title: "Turn one run into a reusable workflow",
    subtitle: "Let AI turn proven steps into reusable scripts and Skills so you can skip writing RPA workflows by hand.",
    steps: [
      { title: "List item in Store A", description: "" },
      { title: "Save verified steps", description: "" },
      { title: "Batch list in Store B", description: "" },
    ],
    product: "Harbor Goods ceramic mug",
    productMeta: "HRB-MUG-500 · 500ml · 6 product images",
    nextProduct: "Harbor Goods bottle · HRB-BOTTLE-750",
    fields: [{ label: "Product title", value: "Harbor 500ml Ceramic Mug" }, { label: "Price", value: "$29.00" }, { label: "Stock", value: "120" }, { label: "Main image", value: "harbor-mug-01.jpg" }],
    platform: "Amazon Seller Central · product listing",
    platformNote: "Platform response: accepted, processing. Storefront visibility needs a separate check.",
    workflowName: "Cross-store listing workflow",
    workflowFile: "product-listing.workflow.json",
    runLog: ["Read new HRB-BOTTLE-750 brief", "Load product-listing workflow", "Run validated steps continuously", "Summarize outcomes and exceptions"],
    result: "The new product reused the same workflow. Savings depend on the task and reuse count.",
    demo: {
      labels: {
        composerMode: "Edit in workspace⌄",
        delivery: "UI execution path · JavaScript · Skill package",
      },
      history: "History",
      newChat: "New chat",
      tabs: ["Chat", "Tasks", "Automation"],
      workspace: "Workspace",
      window: "Windows",
      assistant: "AI assistant",
      system: "System",
      settings: "Settings",
      guide: "Guide",
      access: "Connections",
      composer: "Describe a task. Your agent takes over the browser and reports progress live.",
      floatingCmd: {
        placeholder: "Describe your idea to generate a workflow",
        ctaLabel: "Download",
        nextHint: "Download WebCross",
        sceneBadges: ["Amazon Seller", "Instagram", "Seedance2.5", "5 Platforms"],
      },
      scenarios: {
        listing: {
          tabLabel: "01 Cross-store listing",
          steps: [
            { title: "List item in Store A", description: "" },
            { title: "Save verified steps", description: "" },
            { title: "Batch list in Store B", description: "" },
          ],
          prompts: [
            "List this Harbor 500ml Ceramic Mug in Store A's isolated profile: fill title, category and price, upload 6 photos, submit and log the platform receipt.",
            "Package the verified listing flow from Store A into a reusable script and Skill, replay every step in the live browser to confirm, then save.",
            "Switch to Store B's isolated account profile, run the saved listing Skill on the 3 new SKUs in next-batch-uk.csv and export the receipts.",
          ],
          storeA: {
            profile: {
              store: "Store A · US",
              account: "ops•••@harbor.com",
              regionIp: "US · 34.212.•••.128",
              fingerprint: "Chrome 143 · macOS 15",
              badge: "Isolated",
            },
            url: "sellercentral.amazon.com/catalog/add-product",
            platformTitle: "Amazon Seller Central · Add product",
            taskTitle: "Store A product listing",
            taskSteps: [
              "Fill product title and SKU specs",
              "Set price, inventory and shipping",
              "Upload 6 product & detail photos",
              "Submit form and record receipt",
            ],
            running: "Running initial product listing in Store A",
            done: "Store A listing verified · receipt logged",
            digestArchive: "4 fields + 6 photos verified",
            digestResult: "Receipt #AMZ-8421",
            productTitle: "Harbor 500ml Matte Ceramic Mug",
            productSku: "HRB-MUG-500 · Home & Kitchen · 6 photos",
            fields: [
              { label: "Product title", value: "Harbor 500ml Matte Ceramic Mug · Gift Box" },
              { label: "SKU / Category", value: "HRB-MUG-500 · Home & Kitchen" },
              { label: "Price / Stock", value: "$29.00 · 120 units · FBA" },
              { label: "Bullet points", value: "Food-grade glaze / 380g weight / Dishwasher safe" },
            ],
            galleryLabel: "Product gallery (6/6)",
            galleryFiles: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
            submitLabel: "Submit listing",
            receiptBadge: "Accepted",
            receiptTitle: "Store A listing accepted",
            receiptId: "Receipt #AMZ-8421 · Processing",
            receiptNote: "All fields, media uploads and validation checks are logged for reuse.",
          },
          save: {
            headerEyebrow: "Automation / WORKFLOW BUILDER",
            workflowName: "Cross-store Product Listing",
            generating: "Generating reusable script",
            testing: "Replaying steps in live browser",
            saved: "Verified · Skill saved",
            planLabel: "PACKAGE & VERIFY",
            plan: [
              { title: "Extract Store A path", note: "Keep validated form controls and media order" },
              { title: "Parameterize profile", note: "Bind target store profile and batch CSV input" },
              { title: "Replay in isolated session", note: "Verify field mapping, upload queue and receipt" },
              { title: "Deliver reusable Skill", note: "Save store-listing.js and skill.md" },
            ],
            businessAdvice: "Zero-token replay: proven listing steps compile to JS and cost 0 tokens on reuse; AI only steps in on unexpected prompts.",
            files: ["listing.workflow.ts", "store-listing.js", "skill.md"],
            script: [
              'import { WebCross } from "@webcross/sdk";',
              'export async function run(storeProfile, batch) {',
              '  const browser = await WebCross.useProfile(storeProfile);',
              '  for (const item of batch) {',
              '    await browser.fillListing(item.fields);',
              '    await browser.uploadGallery(item.images);',
              '    await browser.submitAndLogReceipt(item.sku);',
              '  }',
              '}',
              'export const skill = WebCross.toSkill("store-product-listing");',
            ],
            deliveryEyebrow: "REUSABLE SKILL READY",
            deliveryCaption: "Isolated per account · 0-token replay · JS + Skill",
          },
          storeB: {
            profile: {
              store: "Store B · UK",
              account: "uk•••@harbor.com",
              regionIp: "UK · 51.140.•••.42",
              fingerprint: "Chrome 143 · Windows 11",
              badge: "Isolated",
            },
            url: "sellercentral.amazon.co.uk/catalog/batch-upload",
            platformTitle: "Amazon UK · Next product batch",
            skill: "store-product-listing",
            script: "store-listing.js",
            runTitle: "Automation / Store B batch run",
            enterHint: "Press Enter to start",
            running: "Running verified steps inside Store B profile",
            complete: "3 SKUs submitted · report exported",
            logLines: [
              "$ webcross run store-listing.js --profile=store-b-uk",
              "› profile: Store B · UK IP 51.140.•••.42 · session preserved",
              "› input: next-batch-uk.csv (3 pending SKUs)",
            ],
            steps: [
              "Switch to Store B isolated session",
              "Load verified listing Skill",
              "Fill & upload 3 new SKUs in sequence",
              "Collect receipts & export CSV",
            ],
            batchTitle: "Store B batch queue",
            batchSubtitle: "next-batch-uk.csv · 3 SKUs",
            batchHeaders: ["Product / SKU", "Price · Stock", "Status"],
            items: [
              {
                sku: "HRB-BOTTLE-750",
                name: "Harbor 750ml Insulated Bottle",
                price: "£32.00",
                stock: "90 pcs",
                receipt: "#UK-3102",
                queuedState: "Queued",
                runningState: "Uploading...",
                doneState: "Accepted #UK-3102",
              },
              {
                sku: "HRB-CARAFE-1000",
                name: "Harbor 1L Cold Brew Carafe",
                price: "£38.00",
                stock: "64 pcs",
                receipt: "#UK-3103",
                queuedState: "Queued",
                runningState: "Uploading...",
                doneState: "Accepted #UK-3103",
              },
              {
                sku: "HRB-COASTER-04",
                name: "Harbor Diatomite Coaster Set",
                price: "£16.00",
                stock: "180 pcs",
                receipt: "#UK-3104",
                queuedState: "Queued",
                runningState: "Uploading...",
                doneState: "Accepted #UK-3104",
              },
            ],
            resultTitle: "store-b-batch-report.csv",
            resultNote: "Store B receipts for all 3 SKUs saved",
            exportLabel: "Batch report exported",
          },
        },
        social: {
          sectionTitle: "Catch every buying question across comments and DMs",
          sectionSubtitle: "Scan Instagram comments for purchase intent, prepare approval-gated reply drafts, and follow up inbound DMs with full context.",
          tabLabel: "02 Social inquiries & DMs",
          steps: [
            { title: "Spot buyer comments", description: "" },
            { title: "Draft tailored replies", description: "" },
            { title: "Follow up inbound DMs", description: "" },
          ],
          prompts: [
            "Scrape comments on our latest product drop, flag purchase inquiries asking about price, stock or bulk orders, and skip plain praise.",
            "Generate tailored public reply drafts for each inquiry using our UK shipping and wholesale rules, and hold for my review before posting.",
            "Watch inbound DMs from those commenters, link each DM back to their original comment, reply with product links or quotes and log leads.",
          ],
          profile: {
            store: "Brand Social · @harbor.studio",
            account: "social•••@harbor.com",
            regionIp: "US · 34.212.•••.128",
            fingerprint: "Chrome 143 · macOS 15",
            badge: "Isolated",
          },
          capture: {
            url: "instagram.com/p/harbor-ceramic-drop/comments",
            platforms: ["Instagram", "TikTok"],
            postBadge: "Product drop · 184 comments",
            postTitle: "Harbor Matte Ceramic Autumn Restock",
            postStats: "2,410 likes · 184 comments · 67 saves",
            taskTitle: "Comment capture & intent detection",
            taskSteps: [
              "Load all visible post comments",
              "Detect price, stock & link inquiries",
              "Filter out non-buying praise",
              "Queue 3 qualified buyer leads",
            ],
            running: "Scanning comments and classifying buyer intent",
            done: "Capture complete · 3 inquiries flagged",
            digestFound: "3 buying inquiries found",
            digestNext: "Ready to draft replies",
            skipTag: "Praise · skipped",
            comments: [
              {
                author: "Claire M.",
                handle: "@claire.home",
                time: "4m",
                text: "Love this matte white! Is it in stock on the UK store? Could you share the order link?",
                isInquiry: true,
                intentTag: "Buying intent · link / UK",
              },
              {
                author: "Cafe Milo",
                handle: "@cafe.milo",
                time: "11m",
                text: "We want to order 30 mugs for our cafe shelves—how does wholesale pricing work?",
                isInquiry: true,
                intentTag: "Bulk quote · 30 units",
              },
              {
                author: "Leo",
                handle: "@leodaily",
                time: "18m",
                text: "Clean aesthetic, looks great on camera!",
                isInquiry: false,
                intentTag: "",
              },
              {
                author: "Sora",
                handle: "@sora.desk",
                time: "25m",
                text: "When is the 750ml bottle restocking? Want to bundle both for free shipping.",
                isInquiry: true,
                intentTag: "Restock · bundle",
              },
            ],
          },
          drafts: {
            headerEyebrow: "Reply Workbench / REPLY DRAFTS",
            title: "Generate tailored reply drafts by intent",
            statusGenerating: "Matching catalog rules to draft replies",
            statusReady: "3 drafts ready · awaiting review",
            taskTitle: "Drafting & review guardrail",
            steps: [
              "Read stock & regional shipping rules",
              "Draft personalized public replies",
              "Include DM invite for direct links",
              "Hold public posting for human approval",
            ],
            guardLabel: "Approval before posting",
            guardNote: "All public replies stay in draft state until you confirm and publish.",
            draftBadge: "Draft ready",
            approvedBadge: "Ready to post",
            items: [
              {
                handle: "@claire.home",
                intent: "UK stock · order link",
                commentSnippet: "Is it in stock on the UK store? Could you share the order link?",
                draftReply: "Hi Claire! Yes—in stock in our UK store with 48h dispatch. Check your DMs or our bio link for the direct URL!",
              },
              {
                handle: "@cafe.milo",
                intent: "30-unit wholesale",
                commentSnippet: "We want to order 30 mugs for our cafe shelves—how does wholesale pricing work?",
                draftReply: "Thank you! Orders of 30+ qualify for tiered cafe pricing and custom logos—sending our quote sheet via DM now.",
              },
              {
                handle: "@sora.desk",
                intent: "750ml restock ETA",
                commentSnippet: "When is the 750ml bottle restocking? Want to bundle both.",
                draftReply: "The 750ml restock drops Friday at 10 AM! Orders over £50 ship free, so you can bundle both easily.",
              },
            ],
          },
          dm: {
            url: "instagram.com/direct/inbox",
            skill: "social-lead-followup",
            script: "dm-followup.js",
            runTitle: "Automation / Inbound DM follow-up",
            enterHint: "Press Enter to start",
            running: "Matching inbound DMs to original comment intent",
            complete: "2 inbound DMs followed up · leads synced",
            logLines: [
              "$ webcross run dm-followup.js --profile=brand-ig",
              "› inbox: 2 new DMs matched to comment inquiries",
              "› action: attach context & send tailored follow-ups",
            ],
            steps: [
              "Open brand account DM inbox",
              "Match sender to prior comment intent",
              "Send direct link & wholesale quote",
              "Sync qualified leads to CSV",
            ],
            inboxTitle: "Direct Messages",
            inboxBadge: "2 active leads",
            linkedContextLabel: "Linked comment",
            replyStatusDraft: "Drafting reply...",
            replyStatusSent: "Follow-up sent",
            threads: [
              {
                handle: "@claire.home",
                name: "Claire M.",
                tag: "From comment · UK order",
                linkedComment: "“Is it in stock on the UK store? Could you share the order link?”",
                inboundMessage: "Hi! I commented on your ceramic mug post—could you send me the UK store link directly?",
                replyMessage: "Hi Claire! Here is the UK link: harbor.shop/uk/mug-500 — gift box included, free shipping over £50 ✨",
                time: "Just now",
              },
              {
                handle: "@cafe.milo",
                name: "Cafe Milo",
                tag: "From comment · 30-unit bulk",
                linkedComment: "“We want to order 30 mugs—how does wholesale pricing work?”",
                inboundMessage: "Hello, we are based in London—how fast can 30 mugs arrive?",
                replyMessage: "London delivery takes 3 business days! 30 units get 18% off—sending our quote PDF and sample link.",
                time: "2m ago",
              },
            ],
            summaryTitle: "social-inquiries-leads.csv",
            summaryNote: "Logged 3 comment inquiries and 2 DM follow-ups",
            crmBadge: "Leads synced",
          },
        },
        seedance: {
          sectionTitle: "Drive Seedance in batches for product visuals—and reuse it",
          sectionSubtitle: "AI writes e-commerce prompts, generates 3 Seedance image/video candidates, pauses for your approval, and uploads winners to your store—ready to reuse on every new SKU.",
          tabLabel: "03 Seedance visuals",
          steps: [
            { title: "Generate, review & upload", description: "" },
            { title: "Save reusable workflow", description: "" },
            { title: "Reuse: AI prompt + human review", description: "" },
          ],
          prompts: [
            "Write e-commerce visual prompts for the Harbor 500ml Ceramic Mug, drive ByteDance Seedance to generate 3 candidates, pause for my approval, then upload winners to Amazon.",
            "Package this entire loop—AI prompt writing, Seedance batch generation, human visual sign-off, and marketplace upload—into a reusable workflow and Skill.",
            "Reuse the saved Seedance workflow for our new Harbor 750ml Insulated Bottle: let AI write fresh prompts, generate candidates, pause for my review, and upload approved images.",
          ],
          profile: {
            store: "Creative Studio · Seedance2.5",
            account: "studio•••@harbor.com",
            regionIp: "CN · Creative Session",
            fingerprint: "Chrome 143 · macOS 15",
            badge: "Signed in",
          },
          generate: {
            url: "seedance.volcengine.com/studio/generate",
            studioName: "Dreamina AI · Seedance2.5",
            modelBadge: "Seedance2.5 Pro · 4:5 Commerce",
            modeTabs: ["Image Gen", "Image to Video"],
            taskTitle: "Write prompts & drive Seedance batch",
            taskSteps: [
              "Write product visual prompts from brief",
              "Drive ByteDance Seedance for 3 candidates",
              "Pause for human review & selection",
              "Upload approved assets to Amazon gallery",
            ],
            running: "Generating 3 Seedance candidates for review",
            done: "2 winners approved · uploaded to Amazon",
            digestLeft: "3 generated · 2 approved by user",
            digestRight: "Uploaded to Amazon",
            promptLabel: "AI-authored e-commerce prompt",
            aiPrompt: "Nordic morning sunlight on pale oak table, Harbor 500ml matte stone-white ceramic mug, warm glaze macro detail, soft shadows, high-converting Amazon hero shot, 8K studio",
            candidates: [
              {
                label: "Option 01 · Morning Oak",
                kind: "IMAGE · 4:5",
                image: "/demo/mug-lifestyle.webp",
                approved: true,
                approvedTag: "Approved · Hero 1",
                rejectedTag: "Skipped",
              },
              {
                label: "Option 02 · Clean Packshot",
                kind: "IMAGE · 1:1",
                image: "/demo/mug-packshot.webp",
                approved: true,
                approvedTag: "Approved · Hero 2",
                rejectedTag: "Skipped",
              },
              {
                label: "Option 03 · Coffee Steam",
                kind: "VIDEO · 5s",
                image: "/demo/mug-steam.webp",
                approved: false,
                approvedTag: "Approved",
                rejectedTag: "Held back",
              },
            ],
            reviewTitle: "Human review · 2 winners selected",
            reviewAction: "Approve & upload to Amazon",
            uploadedToast: "Uploaded 2 approved assets to Amazon Seller Central gallery",
          },
          save: {
            headerEyebrow: "Automation / WORKFLOW BUILDER",
            workflowName: "Seedance E-commerce Visual Pipeline",
            generating: "Packaging generation & upload flow",
            testing: "Verifying human review gate & upload",
            saved: "Verified · Workflow saved",
            planLabel: "PACKAGE WORKFLOW",
            plan: [
              { title: "Keep AI prompt-writing step", note: "AI writes tailored prompts for every new SKU" },
              { title: "Lock Seedance batch actions", note: "Deterministic driving for 3 candidates at 0 tokens" },
              { title: "Attach human approval checkpoint", note: "Pause automatically so you sign off visual quality" },
              { title: "Deliver reusable Skill", note: "Save seedance-visuals.js and skill.md" },
            ],
            businessAdvice: "Human-in-the-loop by design: AI crafts fresh prompts, you judge the visual quality, and WebCross handles all generation clicks and store uploads.",
            files: ["seedance-ecom.workflow.ts", "seedance-visuals.js", "skill.md"],
            script: [
              'import { WebCross } from "@webcross/sdk";',
              'export async function run(productBrief, targetStore) {',
              '  const prompts = await WebCross.ai.writePrompts(productBrief);',
              '  const studio = await WebCross.open("seedance.volcengine.com");',
              '  const candidates = await studio.generateBatch(prompts, { count: 3 });',
              '  const approved = await WebCross.human.confirmAssets(candidates);',
              '  const seller = await WebCross.useProfile(targetStore);',
              '  await seller.uploadProductGallery(productBrief.sku, approved);',
              '}',
              'export const skill = WebCross.toSkill("seedance-ecom-visuals");',
            ],
            deliveryEyebrow: "SAVED · AI PROMPT + HUMAN APPROVAL",
            deliveryCaption: "AI writes prompts · Human confirms visuals · Auto-upload",
          },
          reuse: {
            url: "seedance.volcengine.com/studio/generate",
            studioName: "Dreamina AI · Seedance2.5 · Reuse Run",
            skill: "seedance-ecom-visuals",
            script: "seedance-visuals.js",
            runTitle: "Automation / New SKU visual batch",
            enterHint: "Press Enter to reuse workflow",
            running: "AI writing bottle prompts & generating in Seedance",
            complete: "2 images approved · uploaded to Amazon",
            logLines: [
              "$ webcross run seedance-visuals.js --sku=HRB-BOTTLE-750",
              "› AI writer: authored 3 prompts from bottle selling points",
              "› gate: 3 Seedance renders ready for human confirmation",
            ],
            steps: [
              "Load Seedance visual workflow",
              "AI writes 3 prompts for new SKU",
              "Generate batch & pause for human review",
              "Approved assets uploaded to store",
            ],
            flowBadges: ["AI writes prompt", "Seedance ×3", "Human confirms", "Upload to store"],
            aiPromptLabel: "AI-authored prompt · HRB-BOTTLE-750",
            aiPrompt: "Minimalist travertine plinth and sunlit outdoor stone, Harbor 750ml matte slate-sage insulated bottle, crisp architectural light and foliage bokeh, editorial hero shot",
            humanGateWaiting: "Paused · Confirm generated visuals",
            humanGateApproved: "2 confirmed by human · uploaded",
            candidates: [
              {
                label: "Option 01 · Travertine Studio",
                kind: "IMAGE · 4:5",
                image: "/demo/bottle-studio.webp",
                approved: true,
                approvedTag: "Confirmed · Hero 1",
                rejectedTag: "Skipped",
              },
              {
                label: "Option 02 · Sunlit Outdoor",
                kind: "IMAGE · 4:5",
                image: "/demo/bottle-outdoor.webp",
                approved: true,
                approvedTag: "Confirmed · Scene",
                rejectedTag: "Skipped",
              },
              {
                label: "Option 03 · White Packshot",
                kind: "VIDEO · 5s",
                image: "/demo/bottle-packshot.webp",
                approved: false,
                approvedTag: "Confirmed",
                rejectedTag: "Not picked",
              },
            ],
            resultTitle: "HRB-BOTTLE-750 · 2 assets uploaded",
            resultNote: "AI prompt + human visual check + store upload complete",
            uploadSummary: "Uploaded directly to Amazon gallery · HRB-BOTTLE-750",
          },
        },
        publish: {
          sectionTitleAccent: "Omnichannel",
          sectionTitle: "Publish across 5 social channels from one approved visual",
          sectionSubtitle: "Feed in approved photos or clips and let AI craft native titles, captions, and hashtags for Facebook, X, Instagram, Threads, and Pinterest — then save the flow for every future launch.",
          moreCasesLabel: "Explore more use cases",
          tabLabel: "Omnichannel Publish",
          steps: [
            { title: "Run 5-channel publish", description: "AI adapts titles, copy & hashtags and posts live" },
            { title: "Save reusable workflow", description: "Package all 5 isolated sessions and copy rules" },
            { title: "Reuse for next launch", description: "Drop in new SKU visuals and ship to 5 platforms" },
          ],
          prompts: [
            "Take the approved Harbor 500ml ceramic mug visuals, write native titles, body copy, and hashtags for each channel, and publish across Facebook, X, Instagram, Threads, and Pinterest.",
            "Save this 5-platform copy adaptation and publishing flow as a reusable Skill while keeping each social account in its own isolated browser profile.",
            "Reuse omnichannel-social-publish for the new Harbor 750ml bottle visuals: author 5 native posts and publish across all channels.",
          ],
          run: {
            assetLabel: "APPROVED VISUAL INPUT · FROM SEEDANCE",
            assetTitle: "Harbor 500ml Ceramic Mug · 2 photos + 1 clip",
            assetMeta: "4:5 lifestyle · 1:1 packshot · 5s steam reel",
            assetImage: "/demo/mug-lifestyle.webp",
            aiStatusWriting: "AI is adapting native titles, captions, and hashtags for 5 platforms...",
            aiStatusDone: "All 5 channels adapted and published live",
            posts: [
              {
                platform: "facebook",
                name: "Facebook",
                handle: "Harbor Goods Official",
                formatTag: "Page post · store link",
                headline: "Start every morning with 380g of matte stone-white ceramic",
                body: "Our Harbor 500ml mug is back in stock for autumn — dishwasher-safe matte glaze, gift-boxed and shipping from US & UK.",
                hashtags: "#HarborGoods #HomeCoffee #CeramicMug",
                publishedMetric: "Live on Page · shop CTA attached",
              },
              {
                platform: "x",
                name: "X",
                handle: "@harborgoods",
                formatTag: "Punchy launch post",
                headline: "The desk upgrade you actually touch ten times a day.",
                body: "500ml matte stone-white ceramic, back in stock across US & UK warehouses. Link in reply.",
                hashtags: "#DeskSetup #MinimalHome #CoffeeTime",
                publishedMetric: "Posted · reply link queued",
              },
              {
                platform: "instagram",
                name: "Instagram",
                handle: "@harbor.studio",
                formatTag: "Carousel + 5s Reel",
                headline: "Morning light meets matte stone-white.",
                body: "Oak desk warmth paired with macro steam detail. Tap the link in bio to explore the autumn drop.",
                hashtags: "#MinimalLiving #CoffeeAesthetic #CeramicDesign #HarborStudio",
                publishedMetric: "Published to Feed + Reels",
              },
              {
                platform: "threads",
                name: "Threads",
                handle: "@harbor.studio",
                formatTag: "Conversational prompt",
                headline: "Be honest — what mug stays on your desk all week?",
                body: "We just restocked the 500ml matte stone-white Harbor mug and I have not put it down since sunrise.",
                hashtags: "#DeskEssentials #CoffeeRitual #ThreadsHome",
                publishedMetric: "Published · reply monitor on",
              },
              {
                platform: "pinterest",
                name: "Pinterest",
                handle: "Harbor Home Boards",
                formatTag: "Shoppable SEO Pin",
                headline: "Nordic Matte Stone-White Ceramic Coffee Mug 500ml",
                body: "Warm oak desk styling and minimalist ceramic gift idea — linked directly to the product page.",
                hashtags: "#KitchenAesthetic #CeramicMug #NordicHome #GiftIdeas",
                publishedMetric: "Pinned to Autumn Tableware",
              },
            ],
          },
          save: {
            headerEyebrow: "AUTOMATION / WORKFLOW BUILDER",
            workflowName: "omnichannel-social-publish",
            generating: "Abstracting 5-channel copy & publish templates",
            testing: "Verifying isolated social sessions & post permissions",
            saved: "Saved as Omnichannel Publish Skill",
            planLabel: "REUSABLE 5-CHANNEL DISTRIBUTION PIPELINE",
            plan: [
              { title: "Ingest approved visual assets", note: "Auto-crops photos & clips to each platform ratio" },
              { title: "AI native copy per platform", note: "Writes distinct title, body & hashtags for all 5" },
              { title: "Bind 5 isolated social profiles", note: "Keeps separate cookies, fingerprints & IPs" },
              { title: "Export reusable publish Skill", note: "Swap in next SKU visuals for instant 5-channel launch" },
            ],
            businessAdvice: "AI rewrites tone and hashtags per channel so none of your 5 accounts get throttled for duplicate copy.",
            files: ["omnichannel.ts", "social-publish.js", "skill.md"],
            script: [
              "export async function run(mediaAssets, brief) {",
              "  const platforms = ['facebook', 'x', 'instagram', 'threads', 'pinterest'];",
              "  const copies = await WebCross.ai.adaptCopy(brief, platforms);",
              "  await Promise.all(platforms.map(async (site) => {",
              "    const env = await WebCross.useProfile(`brand-${site}`);",
              "    await env.publishPost({ media: mediaAssets, ...copies[site] });",
              "  }));",
              "}",
              "export const skill = WebCross.toSkill('omnichannel-social-publish');",
            ],
            deliveryEyebrow: "SKILL DELIVERED",
            deliveryCaption: "Saved to library · ready to reuse on every new SKU",
          },
          reuse: {
            skill: "omnichannel-social-publish",
            script: "social-publish.js",
            assetLabel: "NEXT SKU REUSE · HRB-BOTTLE-750",
            assetTitle: "Harbor 750ml Slate-Sage Bottle · 2 approved visuals",
            assetMeta: "New visuals swapped in · reusing 5 isolated profiles",
            assetImage: "/demo/bottle-outdoor.webp",
            aiStatusRunning: "AI is writing 5 fresh posts for the new bottle and publishing in parallel...",
            aiStatusDone: "New SKU live on all 5 social channels · zero manual paste",
            posts: [
              {
                platform: "facebook",
                name: "Facebook",
                handle: "Harbor Goods Official",
                formatTag: "Launch announcement",
                headline: "24-hour cold retention in matte slate-sage steel",
                body: "Meet the Harbor 750ml insulated bottle — leakproof loop cap, architectural matte coat, free UK shipping over £50.",
                hashtags: "#HarborOutdoor #InsulatedBottle #NewDrop",
                publishedMetric: "Published · conversion tag live",
              },
              {
                platform: "x",
                name: "X",
                handle: "@harborgoods",
                formatTag: "Drop alert",
                headline: "The Harbor 750ml slate-sage bottle just dropped.",
                body: "Studio travertine and outdoor trail visuals approved — now live on US & UK stores.",
                hashtags: "#EDC #OutdoorGear #Harbor750",
                publishedMetric: "Posted · product card active",
              },
              {
                platform: "instagram",
                name: "Instagram",
                handle: "@harbor.studio",
                formatTag: "4:5 trail carousel",
                headline: "Slate-sage steel, built for sunlit trails.",
                body: "From quiet studio desks to golden-hour hikes — 750ml of matte insulated calm.",
                hashtags: "#SageGreen #EverydayCarry #HarborStudio #OutdoorStyle",
                publishedMetric: "Live on Feed · product tagged",
              },
              {
                platform: "threads",
                name: "Threads",
                handle: "@harbor.studio",
                formatTag: "Community poll",
                headline: "Daily carry debate: 500ml compact or 750ml all-day?",
                body: "Just shipped our new 750ml slate-sage insulated bottle — this matte finish in afternoon sun hits different.",
                hashtags: "#DailyCarry #MinimalDesign #HarborGoods",
                publishedMetric: "Live · linked to DM monitor",
              },
              {
                platform: "pinterest",
                name: "Pinterest",
                handle: "Harbor Home Boards",
                formatTag: "Shopping Pin",
                headline: "Matte Slate-Sage 750ml Insulated Travel Bottle",
                body: "Minimalist stainless steel hydration aesthetic for outdoor picnics and calm workspaces.",
                hashtags: "#TravelBottle #MinimalAesthetic #OutdoorEssentials",
                publishedMetric: "Pinned to Outdoor Lifestyle",
              },
            ],
            summaryTitle: "New SKU published across all 5 channels",
            summaryNote: "5 native titles, captions, and hashtag sets generated & shipped without switching logins",
          },
        },
      },
    },
  },
  background: {
    title: "Securely manage 100+ accounts on one device",
    description: "The AI Agent calls each account's existing isolated environment, keeps that account's fingerprint, proxy and login state, runs tasks by account or group, and returns progress and results separately.",
    ordinaryTitle: "AI Agent + a standard browser",
    ordinaryItems: ["Uses the current browser page and state", "Tasks revolve around the current account", "Switching accounts means re-confirming state", "Returns the current task's result"],
    webcrossTitle: "WebCross AI Agent",
    ordinaryScope: "Current session · Single account",
    webcrossScope: "Isolated environments · Multiple accounts",
    comparisonRows: [
      { ordinary: "Limited to the current browser session", webcross: "Calls each account's existing isolated environment" },
      { ordinary: "Switch settings and check sign-in manually", webcross: "Keeps each account's fingerprint, proxy and login state" },
      { ordinary: "Assign tasks one account at a time", webcross: "Assigns tasks to multiple accounts at once" },
      { ordinary: "See progress and results for the current account only", webcross: "Records progress and results for every account" },
    ],
    accounts: [{ name: "US store · Account A", task: "Check campaign prices and stock", status: "Running" }, { name: "UK store · Account B", task: "Verify coupon status", status: "Complete" }, { name: "Social · Account C", task: "Organize posts and comments", status: "Queued" }],
    stage: {
      ordinaryChrome: "Current browser · 1 active session",
      ordinaryBadge: "Single lock",
      ordinaryInterruptTitle: "Verification triggered switching to Account B",
      ordinaryInterruptNote: "Shared cookies force sign-out and manual 2FA check",
      ordinaryQueueLabel: "Other accounts blocked in queue",
      ordinaryBlockedBadge: "Waiting",
      ordinarySingleOnly: "Current session result only",
      webcrossPoolBadge: "100+ isolated pool",
      webcrossDispatchLabel: "Parallel dispatch",
      webcrossSyncedBadge: "Sessions preserved",
      beatCaptions: [
        "Isolated containers ready",
        "No re-login · fingerprints & IPs kept",
        "Parallel tasks running together",
        "Results logged per account",
      ],
      profiles: [
        {
          name: "US Store · A",
          account: "ops•••@harbor.com",
          regionIp: "US · 34.212.•••.128",
          fingerprint: "macOS 15",
          task: "List item & log receipt",
          result: "Done #AMZ-8421",
        },
        {
          name: "UK Store · B",
          account: "uk•••@harbor.com",
          regionIp: "UK · 51.140.•••.42",
          fingerprint: "Win 11",
          task: "Batch list 3 SKUs",
          result: "Submitted 3/3",
        },
        {
          name: "Brand Social · C",
          account: "@harbor.studio",
          regionIp: "US · 104.28.•••.19",
          fingerprint: "macOS 15",
          task: "Triage comments & DMs",
          result: "3 leads · 2 DMs",
        },
      ],
    },
  },
  cases: {
    title: "Start with the work you already do in a browser",
    description: "More than a rapid-click montage: see the inputs, the actual work and the outcome in each scenario.",
    items: [
      { tab: "Product listing", title: "From product brief to platform response", description: "Let AI fill product fields, upload images and record the platform response. Save recurring steps for the next product.", input: "Product brief, images, seller account and marketplace", action: "Fill title and specifications, upload images, submit and read the response", output: "Submission record, platform status and open issues", visualTitle: "Amazon Seller Central · submission record", rows: [{ label: "Product fields", value: "Title / specifications / images", state: "Filled" }, { label: "Platform response", value: "Accepted · processing", state: "In review" }, { label: "Storefront visibility", value: "Open product page to verify", state: "To check" }] },
      { tab: "Campaigns & coupons", title: "Spot price and stock differences after launch", description: "Check the same SKU across platforms, apply authorized coupon settings and verify the changes.", input: "SKU mapping, campaign prices, stock definitions and coupon rules", action: "Check each store, apply authorized coupons and retain change records", output: "Exceptions, coupon change records and recheck status", visualTitle: "Campaign check · differences and recheck", rows: [{ label: "Store A", value: "$29 · 12 in stock · coupon active", state: "Match" }, { label: "Store B", value: "$32 · 8 in stock · coupon scheduled", state: "Differs" }, { label: "Next", value: "Apply authorized changes and recheck", state: "To review" }] },
      { tab: "Posts & comments", title: "See what competitors post—and what people ask", description: "Collect posts and accessible comments within a specified time range. Identify themes, questions and content opportunities with sources.", input: "Competitor accounts, date range, language and research question", action: "Read posts and visible comments, organize sources and group themes", output: "Source table, discussion themes, ideas and coverage limits", visualTitle: "Competitor analysis · last 7 days · sample scope", rows: [{ label: "Recent posts", value: "Original URLs and publication dates", state: "Archived" }, { label: "Comment questions", value: "Actually visible comment samples", state: "Organized" }, { label: "Content ideas", value: "Linked observations and sample scope", state: "Traceable" }] },
    ],
  },
  environment: {
    title: "Your agent, a separate browser profile for each account",
    description: "Keep your way of working while giving every account its own session, regional IP and browser fingerprint.",
    agentsTitle: "Use the agent you know", agentsText: "Control the browser through a compatible Skill, CLI or MCP. You can also use WebCross AI to assist with the work.", agents: ["Claude Code", "Codex", "WebCross AI", "Skill / CLI / MCP"],
    accountsTitle: "One session per account", accountsText: "Store A and Store B use separate IPs and browser fingerprints. Nothing is shared between them.",
    accountLabels: { login: "Signed in as", session: "Session", network: "Proxy", fingerprint: "Browser fingerprint" },
    accounts: [
      { name: "Store A", account: "Store A · ops•••@brand.com", session: "Instance A", region: "US · residential proxy", ip: "34.212.•••.128", fingerprint: "Chrome 143 · macOS 15" },
      { name: "Store B", account: "Store B · uk•••@brand.com", session: "Instance B", region: "UK · residential proxy", ip: "51.140.•••.42", fingerprint: "Chrome 143 · Windows 11" },
    ],
    localNotice: "WebCross does not access your data",
    localTitle: "Your browser data stays on your device",
    localLines: [
      "Browser sessions stay on your computer",
      "Every page read or browser action needs your approval",
    ],
    localFlow: {
      task: "User task",
      taskMeta: "One-sentence brief",
      harness: "Harness",
      harnessMeta: "WebCross runtime",
      gate: "Your approval",
      gateMeta: "Required to continue",
      browser: "Chromium",
      browserMeta: "Your local browser",
      sites: ["shop.example", "tickets.example", "socialmedia.example"],
      sitesLabel: "Target sites",
    },
  },
  marketplace: {
    eyebrow: "COMING SOON · SKILL MARKET",
    title: "Open Skill Marketplace",
    description: "Download Skills for 100+ browser tasks across e-commerce, social media, and research.",
    comingSoon: "Coming soon",
    sidebarTitle: "Site categories",
    searchPlaceholder: "Search Skills, scripts or sites",
    creatorAction: "Submit your Skill / script",
    creatorTitle: "Become an early Skill creator",
    creatorText: "When the market opens, publish your Skills here so the next task can reuse them",
    footerNote: "The first Skills and scripts are being prepared. Launch timing will be announced officially",
    categories: [
      { id: "amazon", name: "Amazon", cards: [
        {
          title: "Price and stock check", description: "Read product prices, stock and promotions in batches, then export a timestamped difference table", kind: "script",
        },
        {
          title: "Competitor review triage", description: "Collect publicly visible negative reviews and group product, shipping and support issues", kind: "skill",
        },
        {
          title: "End-to-end listing", description: "Turn product inputs into titles, specs, images and a recorded platform response", kind: "skill",
        },
        {
          title: "Campaign consistency audit", description: "Compare campaign prices, coupons and storefront display, then flag exceptions with sources", kind: "script",
        },
      ] },
      { id: "tiktok-shop", name: "TikTok Shop", cards: [
        {
          title: "Product and price collection", description: "Read store products, prices and campaign details, then build a comparable list", kind: "skill",
        },
        {
          title: "Upload shoppable video", description: "Upload a local shoppable video, attach products and record the platform response", kind: "script",
        },
        {
          title: "Review and support triage", description: "Group public comments and support keywords into recurring issues and product opportunities", kind: "skill",
        },
        {
          title: "Shop status monitor", description: "Check listing, inventory and campaign status, then log exceptions in a report", kind: "script",
        },
      ] },
      { id: "airbnb", name: "Airbnb", cards: [
        {
          title: "Price and availability", description: "Collect public listing prices, available dates and core details into a table", kind: "script",
        },
        {
          title: "Competitor listing compare", description: "Compare local listings by price, rating and amenities for reusable market notes", kind: "skill",
        },
        {
          title: "Regional search collection", description: "Read search results by area and date while retaining listing links and key fields", kind: "skill",
        },
        {
          title: "Review and amenity extract", description: "Turn public review feedback into structured amenity and experience summaries", kind: "script",
        },
      ] },
      { id: "youtube", name: "YouTube", cards: [
        {
          title: "Channel update screening", description: "Follow new uploads and shortlist videos by publish time and topic", kind: "script",
        },
        {
          title: "Transcript and summary export", description: "Read public captions or transcripts, then produce summaries with source links", kind: "skill",
        },
        {
          title: "Comment theme clustering", description: "Organize relevant comments into audience views, disputes and content opportunities", kind: "skill",
        },
        {
          title: "Competitor topic analysis", description: "Collect recent competitor performance and title patterns for topic planning", kind: "script",
        },
      ] },
      { id: "reddit", name: "Reddit", cards: [
        {
          title: "Subreddit topic tracking", description: "Filter posts by keyword and community while keeping score, time and links", kind: "script",
        },
        {
          title: "Top comments and disputes", description: "Read public comments and extract top viewpoints, counterpoints and discussion focus", kind: "skill",
        },
        {
          title: "Brand mention monitor", description: "Track brand and product mentions, then group sentiment and issue types", kind: "skill",
        },
        {
          title: "Post and comment export", description: "Export posts, comments and permalinks into a reviewable source table", kind: "script",
        },
      ] },
      { id: "x", name: "X", cards: [
        {
          title: "Keyword and topic tracking", description: "Monitor keywords, topics and accounts, then organize posts over time", kind: "script",
        },
        {
          title: "Post and reply collection", description: "Read public posts and visible replies to extract viewpoints and propagation clues", kind: "skill",
        },
        {
          title: "Trend and sentiment digest", description: "Summarize trending topics and sentiment shifts with representative posts as evidence", kind: "script",
        },
        {
          title: "Competitor account watch", description: "Organize competitor posts, engagement and content direction into observation notes", kind: "skill",
        },
      ] },
      { id: "whatsapp", name: "WhatsApp", cards: [
        {
          title: "Group message to-dos", description: "Turn group to-dos, deadlines and owners into a clean action list", kind: "skill",
        },
        {
          title: "Customer issue grouping", description: "Group customer messages by topic, identify recurring issues and suggest next steps", kind: "script",
        },
        {
          title: "Conversation summary", description: "Extract conclusions, unfinished items and follow-up actions from a conversation", kind: "skill",
        },
        {
          title: "Authorized message export", description: "Export messages within an approved scope into searchable records", kind: "script",
        },
      ] },
      { id: "facebook", name: "Facebook", cards: [
        {
          title: "Page content and engagement", description: "Collect public page posts, engagement and publish times", kind: "script",
        },
        {
          title: "Ad creative watch", description: "Organize public ad creatives and landing-page clues with source references", kind: "skill",
        },
        {
          title: "Group discussion themes", description: "Summarize popular questions and needs from public group discussions", kind: "skill",
        },
        {
          title: "Comment lead extraction", description: "Extract purchase intent, questions and contact clues from public comments", kind: "script",
        },
      ] },
      { id: "instagram", name: "Instagram", cards: [
        {
          title: "Profile data collection", description: "Collect public profile details, posts and engagement data", kind: "script",
        },
        {
          title: "Post and comment analysis", description: "Extract content themes, audience feedback and reusable wording patterns", kind: "skill",
        },
        {
          title: "Competitor content planning", description: "Compare recent competitor topics and engagement to surface content opportunities", kind: "skill",
        },
        {
          title: "Creator partnership leads", description: "Filter public creator accounts by niche and engagement quality into a lead list", kind: "script",
        },
      ] },
      { id: "linkedin", name: "LinkedIn", cards: [
        {
          title: "Job listing collection", description: "Collect public roles by keyword and location with dates and links", kind: "script",
        },
        {
          title: "Auto-submit job applications", description: "Filter roles and fill applications from your profile, pausing before each submission", kind: "skill",
        },
        {
          title: "Industry content monitor", description: "Follow industry accounts and topics to collect viewpoints worth reviewing", kind: "skill",
        },
        {
          title: "Recruiting follow-up", description: "Track candidate status and reminders by stage", kind: "script",
        },
      ] },
      { id: "zillow", name: "Zillow", cards: [
        {
          title: "Listing and price collection", description: "Read public prices, area, bedroom count and links, then export a table", kind: "script",
        },
        {
          title: "Regional market compare", description: "Compare asking prices and features across an area for a market snapshot", kind: "skill",
        },
        {
          title: "Listing detail extraction", description: "Extract amenities, taxes and price history from selected listings", kind: "skill",
        },
        {
          title: "Rent and price tracking", description: "Record rent and asking-price changes over time as a time series", kind: "script",
        },
      ] },
      { id: "google-bing-serp", name: "Google & Bing SERP", cards: [
        {
          title: "Search ranking collection", description: "Read public search result pages and record rank, title and link", kind: "script",
        },
        {
          title: "Brand visibility monitor", description: "Track brand results and visibility changes across searches", kind: "skill",
        },
        {
          title: "Competitor ad position watch", description: "Record public ad positions and landing-page clues with the query used", kind: "script",
        },
        {
          title: "Long-tail keyword ideas", description: "Organize long-tail opportunities from search results and related queries", kind: "skill",
        },
      ] },
    ],
  },
  comparison: {
    dimension: "Capability",
    supported: "Supported",
    unsupported: "Not supported",
    title: "Compare browser automation tools", description: "Stop second-guessing which Agentic Browser to use",
    promo: "WebCross helps you finish everyday repetitive work quickly. Start now and get ahead.",
    note: "This is a directional comparison at the category level. Actual capability depends on product version, configuration and integration; token and timing figures are not benchmarked under identical conditions.",
    columns: [
      { name: "Browser extensions", meta: "Claude / Codex in Chrome" },
      { name: "Built-in browsers", meta: "Claude / ChatGPT built-in" },
      { name: "Cloud browsers", meta: "Browserbase / Browser Use" },
      { name: "Browser CLIs", meta: "playwright / chrome devtools mcp" },
      { name: "RPA", meta: "UiPath" },
    ],
    dimensions: [
      {
        feature: "tokens",
        label: "Token usage",
        webcross: { value: "0 for fixed-step reruns", note: "Token use depends on model calls during initial exploration or when a rerun needs AI judgment.", tone: "good" },
        values: [
          { value: "High", note: "Re-reads the page at every step", tone: "bad" },
          { value: "High", note: "Billed through platform context", tone: "bad" },
          { value: "Mid", note: "Billed per task and agent", tone: "mid" },
          { value: "High", note: "You control context; usually high", tone: "bad" },
          { value: "None", note: "No model calls", tone: "neutral" },
        ],
      },
      {
        feature: "agents",
        label: "Works with different AI agents",
        webcross: { value: "High", note: "Skill / CLI / MCP for many agents", tone: "good" },
        values: [
          { value: "Low", note: "Usually tied to one extension", tone: "bad" },
          { value: "Low", note: "Only the platform AI", tone: "bad" },          { value: "High", note: "SDK / API works with many agents", tone: "good" },
          { value: "High", note: "Via agents or MCP", tone: "good" },
          { value: "Mid", note: "Depends on vendor support", tone: "mid" },
        ],
      },
      {
        feature: "accounts",
        label: "Multiple account logins",
        webcross: { value: "Yes", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "fingerprint",
        label: "Fingerprint and independent proxy IP",
        webcross: { value: "Yes", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
        ],
      },
      {
        feature: "parallel",
        label: "Parallel tasks",
        webcross: { value: "Yes", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "foreground",
        label: "Doesn't take over your foreground",
        webcross: { value: "Yes", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "code",
        label: "Reusable JS Skills",
        webcross: { value: "Yes", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
        ],
      },
      {
        feature: "local",
        label: "Data stored locally",
        webcross: { value: "Yes", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "setup",
        label: "Setup and learning curve",
        webcross: { value: "Low", note: "Plain language, no configuration", tone: "good" },
        values: [
          { value: "Low", note: "Install and run, tied to a host agent", tone: "good" },
          { value: "Low", note: "Out of the box, site access limited by the platform", tone: "good" },
          { value: "Mid", note: "Needs an API key and SDK work", tone: "mid" },
          { value: "High", note: "Install a CLI, write scripts or MCP config", tone: "bad" },
          { value: "High", note: "Build flows and debug them", tone: "bad" },
        ],
      },
    ],
  },
  faq: {
    title: "FAQ",
    description: "",
    items: [
      { q: "What is WebCross?", a: "An agent browser built for web automation. Its forked Chromium kernel lets your agent take plain-language tasks and handle price patrols, bulk form filling, cross-platform collection and engagement. Everything runs in the background, with account use and task progress kept clear and controllable." },
      { q: "How is it different from Playwright or Puppeteer?", a: "Playwright and Puppeteer are libraries embedded in code that drive the page through selectors, so a DOM change can break the script and every step is written by hand. WebCross drives a forked Chromium kernel directly and runs a plain-language task without scripts." },
      { q: "How is it different from Browser Use or Claude for Chrome?", a: "Most comparable tools add an extension or adapter layer on top of stock Chrome, paying a round trip at every step. WebCross offers isolated account sessions, auditable run records, human takeover at sensitive steps, and per-instance fingerprint and exit IP." },
      { q: "Will running several accounts get them linked?", a: "Each account can use its own browser fingerprint and exit IP, with a switchable IP pool and isolated sessions. Fingerprint templates can be copied and applied in batches, so stores and social accounts run in parallel." },
      { q: "Which platforms are supported, and what does it cost?", a: "macOS 13+ and Windows 10 / 11+. All features are free during the public beta: install, grant the requested permissions, then type your first plain-language task in the console." },
      { q: "What is a stealth browser, and is WebCross one?", a: "A stealth browser gives each account a separate, configurable browser fingerprint. The exit IP, time zone, language, and device characteristics are kept consistent within each account and separate across accounts, so sites are more likely to recognize visits as coming from a person. WebCross configures the fingerprint and exit IP for each instance and uses mouse and keyboard input that resembles human interaction. It does not break site protections or guarantee that you can bypass platform rules." },
    ],
    firstTitle: "For your first task, start with a product list", firstText: "No complex system to build first. Pick a task due today, inspect its process and outcome, then decide what is worth reusing.", firstSteps: ["Download and launch WebCross", "Connect your familiar agent", "Provide a product list and checks", "Review results and save reusable steps"],
  },
  closing: { title: "Let WebCross handle the browser busywork.", titleAccent: "Take back your workday.", description: "Download WebCross and try it now.", secondary: "3-minute guide" },
  tech: {
    title: "How WebCross works", description: "A technical view of responsibilities, data paths and performance measurement. The homepage stays focused on tasks and outcomes.", back: "Back to product homepage",
    architectureTitle: "Separate responsibilities. Not everything is AI.",
    architecture: [{ title: "Agent / authoring tool", text: "Interprets tasks and makes decisions. Supported authoring tools write, test and save workflows.", items: ["Task planning and decisions", "Outcome analysis and exception handling", "Authoring experience varies by tool"] }, { title: "WebCross", text: "Provides full browser control, isolated instances, page observation and saved-workflow execution.", items: ["Page observation and browser actions", "Background instances and human takeover", "Workflow execution and run records"] }, { title: "Target sites & platforms", text: "Return page state, business responses and verification requirements. Platform responses define the actual outcome.", items: ["Login state and page feedback", "Submission and review status", "CAPTCHA and permission requirements"] }],
    engineTitle: "The forked Chromium kernel and page understanding live in the execution layer.",
    engineDescription: "WebCross provides page observation and browser actions in its execution layer, reducing external adaptation. This describes architectural responsibilities without unsupported millisecond claims or speed multiples.",
    engineLayers: [{ title: "Agent instruction", text: "Click, type, read or execute a workflow step" }, { title: "WebCross execution layer", text: "Page observation, target location, actions and state records" }, { title: "Browser page", text: "Rendered output, control states and platform responses" }],
    observationTitle: "One observation preserves page scope and control state.",
    observationText: "The page overview describes visible content, controls and relationships. Changes are marked, with element details available on demand. A locatable element is not necessarily operable; visibility and state remain separate.",
    flowTitle: "The data path of a task", flowDescription: "Your agent interprets instructions, WebCross operates the local browser, and task-relevant page information may be sent to your selected model provider. Exact fields and transfer scope depend on the integration and current version.", flow: [{ title: "Instructions & inputs", text: "Product list, target sites, account instance and requirements" }, { title: "Agent planning", text: "Chooses browser actions and requests help when needed" }, { title: "WebCross execution", text: "Observes pages, controls the browser or runs a workflow" }, { title: "Platform & outcome", text: "Retains platform responses, completed items and exceptions" }],
    workflowTitle: "Measure creation and reuse separately.", workflowDescription: "Initial exploration and authoring have different costs from executing a saved workflow. Reuse reduces repeated exploration, without promising a fixed token or time saving.", workflowStages: [{ title: "Authoring", text: "Explore pages, write and test steps, save the package. Record full model turns and human effort." }, { title: "Execution", text: "Read new inputs and run established steps continuously, involving the agent where judgment is needed." }, { title: "Outcome", text: "Keep completed items, exceptions, platform responses and run records. A successful run is not necessarily a successful business outcome." }],
    recordsTitle: "What should a run record answer?", recordsDescription: "Records support review and recovery; they are not decorative log animations.", records: ["Which instance, account and page performed the task", "Which actions ran, with input and outcome summaries", "Whether the platform reported processing, success or an error", "Where a person intervened and how the task continued", "Whether this run authored or reused a workflow"],
    benchmarkTitle: "Performance: preserve raw records before claiming gains.", benchmarkDescription: "This table structure is illustrative, not measured data. Published results should use reproducible records from comparable tasks, accounts and explicit versions.", benchmarkHeaders: ["Metric", "Authoring / first run", "Reuse run", "Record alongside"], benchmarkRows: [["End-to-end task time", "To be measured", "To be measured", "Timing boundaries, machine, network and page state"], ["Model tokens", "To be measured", "To be measured", "Input, output, cache reads and cache writes"], ["Model turns", "To be measured", "To be measured", "Agent, model and workflow versions"], ["Task outcome", "To be measured", "To be measured", "Platform response, outcomes and exceptions"], ["Human intervention", "To be measured", "To be measured", "Reason, count and waiting time"]], benchmarkNote: "Single-action latency is not end-to-end task time. Previous speed multiples and token percentages should not be reused without original run records.",
    dataTitle: "Data boundaries, explained service by service.", dataDescription: "The local browser, model provider and any WebCross services cannot be summarized as ‘no data leaves your device.’", data: [{ title: "Local browser", text: "Account sessions and browser storage stay on your computer. Isolated instances separate accounts and tasks." }, { title: "Your agent / model provider", text: "Cloud AI may receive task-relevant page information. Scope depends on the integration, tool calls and model provider." }, { title: "Proxy & target platform", text: "Your configured proxy determines the network exit. Target platforms process submitted content, logins and business outcomes." }],
  },
};

const ja: HomeCopy = {
  navHow: "仕組み",
  common: { download: "WebCross を無料でダウンロード", guide: "ユーザーガイド", how: "技術の仕組みを見る", replay: "デモを再生", pause: "一時停止", play: "再生", next: "次のステップ", input: "入力するもの", action: "実行すること", output: "得られる結果" },
  hero: {
    titleA: "ブラウザーの定型作業は WebCross に。",
    titleB: "毎日に、もっとゆとりを",
    tagline: "WebCross - AI のために設計された次世代ブラウザー",
    scrollHint: "スクロールして 4 つの自動化ワークフローを見る",
    previewCards: [
      {
        id: "listing",
        targetId: "workflow",
        badge: "Amazon Seller",
        title: "複数ストア商品自動登録",
        liveStatus: "ストア B · 新商品 3 点を一括処理中",
        ctaLabel: "詳細を見る",
      },
      {
        id: "social",
        targetId: "workflow-social",
        badge: "Instagram",
        title: "購入相談コメントと DM 対応",
        liveStatus: "購入相談 3 件を抽出 · DM 2 件対応中",
        ctaLabel: "詳細を見る",
      },
      {
        id: "seedance",
        targetId: "workflow-seedance",
        badge: "Seedance2.5",
        title: "AI 画像生成と人の検収再利用",
        liveStatus: "2/3 案を検収完了 · ストアへ自動登録",
        ctaLabel: "詳細を見る",
      },
      {
        id: "publish",
        targetId: "workflow-publish",
        badge: "5 Platforms",
        title: "5 つの SNS へ自動投稿",
        liveStatus: "FB · X · IG · Threads · Pinterest",
        ctaLabel: "詳細を見る",
      },
    ],
  },
  workflow: {
    title: "一度うまくいった手順を、次の仕事にも",
    subtitle: "AI が動作を確認した手順をスクリプトやスキルにまとめます。RPA のフローを手作業で組む手間が省けます。",
    steps: [
      { title: "ストア A で登録を完了", description: "" },
      { title: "検証済み手順を保存", description: "" },
      { title: "ストア B で一括処理", description: "" },
    ],
    product: "Harbor Goods のセラミックマグ",
    productMeta: "HRB-MUG-500 · 500 ml · 商品画像 6 枚",
    nextProduct: "Harbor Goods の保温ボトル · HRB-BOTTLE-750",
    fields: [{ label: "商品名", value: "Harbor 500ml Ceramic Mug" }, { label: "価格", value: "$29.00" }, { label: "在庫", value: "120" }, { label: "メインの商品画像", value: "harbor-mug-01.jpg" }],
    platform: "Amazon Seller Central · 商品登録",
    platformNote: "プラットフォーム側で受け付け、処理中です。公開されたかどうかは別途確認してください。",
    workflowName: "複数ストア商品登録ワークフロー",
    workflowFile: "product-listing.workflow.json",
    runLog: ["HRB-BOTTLE-750 の新しい資料を読み取る", "商品登録ワークフローを読み込む", "検証済みのステップを連続実行", "完了項目と例外を集計"],
    result: "新しい商品にも同じワークフローを使いました。節約できる時間はタスクや再利用回数によって異なります。",
    demo: {
      labels: {
        composerMode: "ワークスペースで編集⌄",
        delivery: "UI の実行手順 · JavaScript · スキルパッケージ",
      },
      history: "履歴",
      newChat: "新しいチャット",
      tabs: ["チャット", "タスク", "自動化"],
      workspace: "ワークスペース",
      window: "ウィンドウ",
      assistant: "AI アシスタント",
      system: "システム",
      settings: "設定",
      guide: "ガイド",
      access: "接続",
      composer: "タスクを入力すると、エージェントがブラウザーを操作しながら進捗を報告します",
      floatingCmd: {
        placeholder: "アイデアを入力して、ワークフローをすぐ作成",
        ctaLabel: "無料ダウンロード",
        nextHint: "ダウンロードへ",
        sceneBadges: ["Amazon Seller", "Instagram", "Seedance2.5", "5 Platforms"],
      },
      scenarios: {
        listing: {
          tabLabel: "01 複数ストアの商品登録",
          steps: [
            { title: "ストア A で登録を完了", description: "" },
            { title: "検証済み手順を保存", description: "" },
            { title: "ストア B で一括処理", description: "" },
          ],
          prompts: [
            "ストア A の独立環境で Harbor 500ml セラミックマグを出品して。タイトル、カテゴリ、価格を入力し、画像 6 枚を上げて受付番号を記録。",
            "いまストア A で通った出品フローを再利用できるスクリプトとスキルにまとめ、実環境で再検証してから保存して。",
            "ストア B の独立アカウント環境に切り替えて、保存したスキルで next-batch-uk.csv の 3 商品をまとめて登録し、結果を出力して。",
          ],
          storeA: {
            profile: {
              store: "ストア A · 米国",
              account: "ops•••@harbor.com",
              regionIp: "US · 34.212.•••.128",
              fingerprint: "Chrome 143 · macOS 15",
              badge: "分離済み",
            },
            url: "sellercentral.amazon.com/catalog/add-product",
            platformTitle: "Amazon Seller Central · 商品登録",
            taskTitle: "ストア A 商品登録を実行",
            taskSteps: [
              "商品名と SKU 仕様を入力",
              "価格、在庫、配送設定を構成",
              "商品画像 6 枚をアップロード",
              "提出して受付番号を記録",
            ],
            running: "ストア A の管理画面で初回出品を実行中",
            done: "ストア A の出品手順を確認済み · 受付番号を記録",
            digestArchive: "4 項目 + 画像 6 枚を確認済み",
            digestResult: "受付番号 #AMZ-8421",
            productTitle: "Harbor 500ml マットセラミックマグ",
            productSku: "HRB-MUG-500 · ホーム＆キッチン · 画像 6 枚",
            fields: [
              { label: "商品名", value: "Harbor 500ml Matte Ceramic Mug · ギフト箱付" },
              { label: "SKU / カテゴリ", value: "HRB-MUG-500 · Home & Kitchen" },
              { label: "価格 / 在庫", value: "$29.00 · 在庫 120 · FBA 配送" },
              { label: "仕様のポイント", value: "食品グレード釉薬 / 380g / 食洗機対応" },
            ],
            galleryLabel: "商品画像 (6/6)",
            galleryFiles: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
            submitLabel: "出品を提出",
            receiptBadge: "受付済み",
            receiptTitle: "ストア A の出品申請を受付",
            receiptId: "受付番号 #AMZ-8421 · 処理中",
            receiptNote: "入力項目、画像アップロード、検証手順をそのまま再利用できます。",
          },
          save: {
            headerEyebrow: "自動化 / WORKFLOW BUILDER",
            workflowName: "複数ストア商品登録ワークフロー",
            generating: "再利用スクリプトを生成中",
            testing: "実環境でステップを再検証中",
            saved: "検証完了 · スキル保存済み",
            planLabel: "パッケージ化と検証",
            plan: [
              { title: "ストア A の手順を抽出", note: "検証済みのフォーム操作と画像順を保持" },
              { title: "ストア環境を引数化", note: "対象ストアのプロファイルと CSV を差し替え可能に" },
              { title: "独立セッションで検証", note: "項目マッピングと受付確認が安定することをチェック" },
              { title: "スキルとして保存", note: "store-listing.js と skill.md を出力" },
            ],
            businessAdvice: "ヒント：固定の入力手順は JS スクリプト化されるため再実行時は 0 Token。例外発生時のみ AI が判断します。",
            files: ["listing.workflow.ts", "store-listing.js", "skill.md"],
            script: [
              'import { WebCross } from "@webcross/sdk";',
              'export async function run(storeProfile, batch) {',
              '  const browser = await WebCross.useProfile(storeProfile);',
              '  for (const item of batch) {',
              '    await browser.fillListing(item.fields);',
              '    await browser.uploadGallery(item.images);',
              '    await browser.submitAndLogReceipt(item.sku);',
              '  }',
              '}',
              'export const skill = WebCross.toSkill("store-product-listing");',
            ],
            deliveryEyebrow: "再利用スキル準備完了",
            deliveryCaption: "アカウント別分離 · 再実行 0 Token · JS + スキル",
          },
          storeB: {
            profile: {
              store: "ストア B · 英国",
              account: "uk•••@harbor.com",
              regionIp: "UK · 51.140.•••.42",
              fingerprint: "Chrome 143 · Windows 11",
              badge: "独立環境",
            },
            url: "sellercentral.amazon.co.uk/catalog/batch-upload",
            platformTitle: "Amazon UK · 次の商品バッチ処理",
            skill: "store-product-listing",
            script: "store-listing.js",
            runTitle: "自動化 / ストア B 一括登録",
            enterHint: "Enter キーで実行",
            running: "ストア B の独立環境で検証済み手順を実行中",
            complete: "3 件の出品を提出 · レポート出力済み",
            logLines: [
              "$ webcross run store-listing.js --profile=store-b-uk",
              "› 環境：ストア B · 英国 IP 51.140.•••.42 · 再ログイン不要",
              "› 入力：next-batch-uk.csv (3 SKU)",
            ],
            steps: [
              "ストア B の独立セッションへ切替",
              "検証済みの登録スキルを読み込む",
              "新商品 3 件を順番に入力・登録",
              "受付番号をまとめて CSV 出力",
            ],
            batchTitle: "ストア B の登録キュー",
            batchSubtitle: "next-batch-uk.csv · 3 SKU",
            batchHeaders: ["商品 / SKU", "価格 · 在庫", "ステータス"],
            items: [
              {
                sku: "HRB-BOTTLE-750",
                name: "Harbor 750ml 二重保温ボトル",
                price: "£32.00",
                stock: "90 個",
                receipt: "#UK-3102",
                queuedState: "待機中",
                runningState: "入力・画像登録中",
                doneState: "提出済み #UK-3102",
              },
              {
                sku: "HRB-CARAFE-1000",
                name: "Harbor 1L コールドブリューポット",
                price: "£38.00",
                stock: "64 個",
                receipt: "#UK-3103",
                queuedState: "待機中",
                runningState: "入力・画像登録中",
                doneState: "提出済み #UK-3103",
              },
              {
                sku: "HRB-COASTER-04",
                name: "Harbor 珪藻土コースター 4 枚組",
                price: "£16.00",
                stock: "180 個",
                receipt: "#UK-3104",
                queuedState: "待機中",
                runningState: "入力・画像登録中",
                doneState: "提出済み #UK-3104",
              },
            ],
            resultTitle: "store-b-batch-report.csv",
            resultNote: "ストア B の 3 商品の受付記録を保存",
            exportLabel: "一括登録レポートを出力済み",
          },
        },
        social: {
          sectionTitle: "SNS のコメントと DM から、購入相談を取りこぼさない",
          sectionSubtitle: "Instagram のコメントから購入意欲を自動抽出し、確認用の返信下書きを作成。届いた DM まで文脈を引き継いでフォローします。",
          tabLabel: "02 SNS 問い合わせ・DM 対応",
          steps: [
            { title: "購入相談コメントを抽出", description: "" },
            { title: "返信下書きを作成", description: "" },
            { title: "受信 DM をフォロー", description: "" },
          ],
          prompts: [
            "新作投稿のコメントを取得し、価格・在庫・まとめ購入を尋ねる購入相談だけを抽出して、単なる感想コメントはスキップして。",
            "抽出した購入相談と在庫ルールをもとに公開返信の下書きを作成して。投稿する前に私の確認で止めて。",
            "コメントしたユーザーから届いた受信 DM を監視し、元のコメント内容に紐づけて商品リンクや見積りで返信し、リード表に記録して。",
          ],
          profile: {
            store: "公式 SNS · @harbor.studio",
            account: "social•••@harbor.com",
            regionIp: "US · 34.212.•••.128",
            fingerprint: "Chrome 143 · macOS 15",
            badge: "独立環境",
          },
          capture: {
            url: "instagram.com/p/harbor-ceramic-drop/comments",
            platforms: ["Instagram", "TikTok"],
            postBadge: "新作投稿 · コメント 184 件",
            postTitle: "Harbor マットセラミック 秋季再入荷",
            postStats: "いいね 2,410 · コメント 184 · 保存 67",
            taskTitle: "コメント取得と購入意向の判定",
            taskSteps: [
              "投稿の表示コメントをすべて取得",
              "価格・在庫・購入リンクの質問を判定",
              "一般的な称賛コメントを除外",
              "購入見込みの高い 3 件を抽出",
            ],
            running: "コメントを走査し購入相談を判定中",
            done: "抽出完了 · 購入相談 3 件を特定",
            digestFound: "購入相談 3 件を特定",
            digestNext: "返信下書きの作成へ",
            skipTag: "感想のみ · スキップ",
            comments: [
              {
                author: "Claire M.",
                handle: "@claire.home",
                time: "4 分前",
                text: "マットホワイト素敵！英国ストアに在庫はありますか？注文リンクを教えてください。",
                isInquiry: true,
                intentTag: "購入相談 · リンク/英国在庫",
              },
              {
                author: "Cafe Milo",
                handle: "@cafe.milo",
                time: "11 分前",
                text: "カフェ用にまず 30 個注文したいです。法人向けの卸価格はありますか？",
                isInquiry: true,
                intentTag: "法人見積り · 30 点",
              },
              {
                author: "Leo",
                handle: "@leodaily",
                time: "18 分前",
                text: "色合いが上品で写真映えしますね！",
                isInquiry: false,
                intentTag: "",
              },
              {
                author: "Sora",
                handle: "@sora.desk",
                time: "25 分前",
                text: "750ml ボトルの再入荷はいつですか？送料無料ラインに合わせて一緒に買いたいです。",
                isInquiry: true,
                intentTag: "再入荷相談 · まとめ買い",
              },
            ],
          },
          drafts: {
            headerEyebrow: "返信ワークベンチ / REPLY DRAFTS",
            title: "購入意図に合わせた公開返信の下書き",
            statusGenerating: "在庫ルールを照合し下書き作成中",
            statusReady: "下書き 3 件準備完了 · 確認待ち",
            taskTitle: "下書き生成と投稿前ガード",
            steps: [
              "在庫状況と配送条件を参照",
              "3 件の相談ごとに返信案を作成",
              "DM 誘導リンクを自然に案内",
              "公開送信前に人の承認で一時停止",
            ],
            guardLabel: "投稿前の承認ガード",
            guardNote: "すべての公開返信は下書きに留め、あなたが確認した後に送信します。",
            draftBadge: "下書き作成済み",
            approvedBadge: "送信準備完了",
            items: [
              {
                handle: "@claire.home",
                intent: "英国在庫 · 購入リンク",
                commentSnippet: "英国ストアに在庫はありますか？注文リンクを教えてください。",
                draftReply: "Claire さん、ありがとうございます！英国ストアに在庫があり 48 時間以内に発送可能です。DM またはプロフィールのリンクからお進みください。",
              },
              {
                handle: "@cafe.milo",
                intent: "30 個の卸売見積り",
                commentSnippet: "カフェ用にまず 30 個注文したいです。法人向けの卸価格はありますか？",
                draftReply: "お問い合わせありがとうございます！30 点以上でカフェ向け割引と名入れ対応が可能です。DM にてお見積りをお送りします。",
              },
              {
                handle: "@sora.desk",
                intent: "750ml 再入荷時期",
                commentSnippet: "750ml ボトルの再入荷はいつですか？",
                draftReply: "750ml モデルは金曜午前 10 時に再入荷します！£50 以上で送料無料になりますので、ぜひ一緒にお選びください。",
              },
            ],
          },
          dm: {
            url: "instagram.com/direct/inbox",
            skill: "social-lead-followup",
            script: "dm-followup.js",
            runTitle: "自動化 / 受信 DM の自動フォロー",
            enterHint: "Enter キーで DM 対応を開始",
            running: "受信 DM と元コメントを照合してフォロー中",
            complete: "DM 2 件を対応完了 · リード記録済み",
            logLines: [
              "$ webcross run dm-followup.js --profile=brand-ig",
              "› 受信箱：コメント相談者から DM 2 件を検出",
              "› 対応：元コメントの意図を引き継ぎ返信を送信",
            ],
            steps: [
              "ブランド公式の受信箱を開く",
              "送信者と元のコメント相談を紐づけ",
              "購入リンク・見積書を添えて返信",
              "見込み顧客を CSV リード表に保存",
            ],
            inboxTitle: "ダイレクトメッセージ",
            inboxBadge: "受信 DM 2 件",
            linkedContextLabel: "元のコメント",
            replyStatusDraft: "返信案を作成中...",
            replyStatusSent: "返信済み",
            threads: [
              {
                handle: "@claire.home",
                name: "Claire M.",
                tag: "コメント経由 · 英国配送",
                linkedComment: "「英国ストアに在庫はありますか？注文リンクを教えてください。」",
                inboundMessage: "先ほどコメントした Claire です。英国ストアの購入リンクをこちらに送っていただけますか？",
                replyMessage: "Claire さん、英国ストアの直通リンクはこちらです：harbor.shop/uk/mug-500（ギフト箱付・£50 以上送料無料）✨",
                time: "たった今",
              },
              {
                handle: "@cafe.milo",
                name: "Cafe Milo",
                tag: "コメント経由 · 30 点見積り",
                linkedComment: "「カフェ用に 30 個注文したいです。卸価格はありますか？」",
                inboundMessage: "ロンドンの店舗です。30 個注文した場合、納期の目安はどのくらいですか？",
                replyMessage: "ロンドン市内へは 3 営業日でお届けできます！30 点で 18% オフの卸価格表とサンプル案内を添付しました。",
                time: "2 分前",
              },
            ],
            summaryTitle: "social-inquiries-leads.csv",
            summaryNote: "コメント相談 3 件・DM フォロー 2 件を記録",
            crmBadge: "リード表へ同期済み",
          },
        },
        seedance: {
          sectionTitle: "Seedance で EC 向け画像・動画を量産し、ワークフローとして再利用",
          sectionSubtitle: "AI が商品訴求からプロンプトを書き、Seedance で候補を 3 案生成。人の確認を経て出品先へアップロードする流れを保存し、次の新商品でも再利用できます。",
          tabLabel: "03 Seedance 素材生成",
          steps: [
            { title: "Seedance 生成・検収・出品", description: "" },
            { title: "再利用ワークフローに保存", description: "" },
            { title: "再利用：AI 作詞 + 人が効果確認", description: "" },
          ],
          prompts: [
            "Harbor 500ml セラミックマグの訴求ポイントから画像プロンプトを作成し、Seedance で候補 3 案を生成して。私の確認後に Amazon の商品ギャラリーへアップロードして。",
            "いまの「AI プロンプト作成 → Seedance 一括生成 → 人の検収確認 → EC サイトへアップロード」の一連の流れを再利用できるワークフローとスキルに保存して。",
            "保存した Seedance ワークフローを新商品「Harbor 750ml 保温ボトル」に再利用して。AI に新プロンプトを書かせて一括生成し、私の品質確認後にストアへ登録して。",
          ],
          profile: {
            store: "クリエイティブ環境 · Seedance2.5",
            account: "studio•••@harbor.com",
            regionIp: "CN · 制作専用セッション",
            fingerprint: "Chrome 143 · macOS 15",
            badge: "ログイン済み",
          },
          generate: {
            url: "seedance.volcengine.com/studio/generate",
            studioName: "Dreamina AI · Seedance2.5",
            modelBadge: "Seedance2.5 Pro · 4:5 EC 向け",
            modeTabs: ["EC 画像生成", "画像から動画"],
            taskTitle: "プロンプト作成と Seedance 一括生成",
            taskSteps: [
              "商品の訴求ポイントからプロンプトを作成",
              "Seedance を駆動して候補を 3 案生成",
              "一時停止して人の検収・選定を待機",
              "承認された画像を Amazon 管理画面へ送信",
            ],
            running: "Seedance で 3 案の候補素材を生成中",
            done: "2 案を検収通過 · Amazon へ自動登録済み",
            digestLeft: "3 案生成 · 2 案が検収通過",
            digestRight: "Amazon へ送信済み",
            promptLabel: "AI が作成した EC プロンプト",
            aiPrompt: "朝の自然光が差す北欧オーク材のテーブル、Harbor 500ml マットホワイトの陶器マグ、繊細な釉薬と立ち上るコーヒーの湯気、高転換 EC メイン画像、8K スタジオ撮影",
            candidates: [
              {
                label: "案 01 · 朝日の木製テーブル",
                kind: "IMAGE · 4:5",
                image: "/demo/mug-lifestyle.webp",
                approved: true,
                approvedTag: "検収通過 · メイン 1",
                rejectedTag: "見送り",
              },
              {
                label: "案 02 · 白背景スタジオ撮影",
                kind: "IMAGE · 1:1",
                image: "/demo/mug-packshot.webp",
                approved: true,
                approvedTag: "検収通過 · メイン 2",
                rejectedTag: "見送り",
              },
              {
                label: "案 03 · 湯気 5 秒ショート動画",
                kind: "VIDEO · 5s",
                image: "/demo/mug-steam.webp",
                approved: false,
                approvedTag: "検収通過",
                rejectedTag: "保留",
              },
            ],
            reviewTitle: "人による検収確認 · 2 案を採用",
            reviewAction: "承認して Amazon にアップロード",
            uploadedToast: "検収通過の 2 案を Amazon Seller Central へ登録しました",
          },
          save: {
            headerEyebrow: "自動化 / WORKFLOW BUILDER",
            workflowName: "Seedance EC 素材生成ワークフロー",
            generating: "生成・登録フローをパッケージ化中",
            testing: "人の確認ゲートと登録手順を検証中",
            saved: "検証完了 · ワークフロー保存済み",
            planLabel: "パッケージ化ステップ",
            plan: [
              { title: "AI プロンプト作成ノードを保持", note: "新商品ごとに AI が訴求文からプロンプトを執筆" },
              { title: "Seedance 一括操作をスクリプト化", note: "3 案生成までの定型操作を安定実行" },
              { title: "「人が仕上がり確認」ゲートを紐づけ", note: "生成完了で自動停止し、品質を目視確認" },
              { title: "再利用スキルとして保存", note: "seedance-visuals.js と skill.md を出力" },
            ],
            businessAdvice: "役割分担：プロンプト執筆は AI、仕上がりの審美眼は人、繰り返しの生成実行と EC 登録は WebCross が担います。",
            files: ["seedance-ecom.workflow.ts", "seedance-visuals.js", "skill.md"],
            script: [
              'import { WebCross } from "@webcross/sdk";',
              'export async function run(productBrief, targetStore) {',
              '  const prompts = await WebCross.ai.writePrompts(productBrief);',
              '  const studio = await WebCross.open("seedance.volcengine.com");',
              '  const candidates = await studio.generateBatch(prompts, { count: 3 });',
              '  const approved = await WebCross.human.confirmAssets(candidates);',
              '  const seller = await WebCross.useProfile(targetStore);',
              '  await seller.uploadProductGallery(productBrief.sku, approved);',
              '}',
              'export const skill = WebCross.toSkill("seedance-ecom-visuals");',
            ],
            deliveryEyebrow: "保存済み · AI 作詞 + 人の確認ゲート付",
            deliveryCaption: "AI がプロンプト作成 · 人が検収 · EC 自動登録",
          },
          reuse: {
            url: "seedance.volcengine.com/studio/generate",
            studioName: "Dreamina AI · Seedance2.5 · 再利用実行",
            skill: "seedance-ecom-visuals",
            script: "seedance-visuals.js",
            runTitle: "自動化 / 新商品の素材一括生成",
            enterHint: "Enter キーで再利用を開始",
            running: "AI がボトル用プロンプトを作成し Seedance を駆動中",
            complete: "2 案を確認通過 · Amazon へ自動登録済み",
            logLines: [
              "$ webcross run seedance-visuals.js --sku=HRB-BOTTLE-750",
              "› AI 執筆：保温ボトルの訴求から新プロンプト 3 案を作成",
              "› 確認ゲート：候補 3 案が生成完了、人の最終確認を待機",
            ],
            steps: [
              "Seedance 素材ワークフローを読み込む",
              "AI が新商品用プロンプト 3 案を作成",
              "一括生成し人の仕上がり確認で一時停止",
              "承認済み画像を EC 管理画面へ送信",
            ],
            flowBadges: ["AI が作詞", "Seedance 3 案", "人が効果確認", "EC へ送信"],
            aiPromptLabel: "AI が自動作成したプロンプト · HRB-BOTTLE-750",
            aiPrompt: "ミニマルなトラバーチン台座と朝の屋外陽光、Harbor 750ml マットセージ保温ボトル、柔らかな植物の影、上質な EC メインビジュアル",
            humanGateWaiting: "一時停止中 · 生成画像の仕上がりを確認してください",
            humanGateApproved: "2 案を承認 · Amazon へ自動アップロード完了",
            candidates: [
              {
                label: "案 01 · トラバーチン撮影",
                kind: "IMAGE · 4:5",
                image: "/demo/bottle-studio.webp",
                approved: true,
                approvedTag: "採用 · メイン 1",
                rejectedTag: "見送り",
              },
              {
                label: "案 02 · 屋外の自然光シーン",
                kind: "IMAGE · 4:5",
                image: "/demo/bottle-outdoor.webp",
                approved: true,
                approvedTag: "採用 · シーン図",
                rejectedTag: "見送り",
              },
              {
                label: "案 03 · 白背景スタジオ",
                kind: "VIDEO · 5s",
                image: "/demo/bottle-packshot.webp",
                approved: false,
                approvedTag: "採用",
                rejectedTag: "今回は除外",
              },
            ],
            resultTitle: "HRB-BOTTLE-750 · 2 案を登録完了",
            resultNote: "AI プロンプト作成 + 人の検収 + 自動送信が完了",
            uploadSummary: "Amazon ストアの商品ギャラリーへ直接登録 · HRB-BOTTLE-750",
          },
        },
        publish: {
          sectionTitleAccent: "Omnichannel",
          sectionTitle: "生成済み素材から 5 つの SNS へ自動配文・同時投稿",
          sectionSubtitle: "検収済みの商品画像や動画をもとに、AI が各 SNS に合わせたタイトル・本文・ハッシュタグを作成し、Facebook / X / Instagram / Threads / Pinterest へ自動投稿します。",
          moreCasesLabel: "さらに多くの活用事例を見る",
          tabLabel: "SNS 5 媒体自動投稿",
          steps: [
            { title: "AI が 5 媒体への投稿を完走", description: "媒体ごとの文体とタグを生成して自動公開" },
            { title: "再利用ワークフローを構築", description: "5 つの独立ログイン環境と配信手順を保存" },
            { title: "次回の新商品で再利用", description: "素材を差し替えるだけで 5 媒体へ一括配信" },
          ],
          prompts: [
            "検収済みの Harbor 500ml セラミックマグ画像・動画をもとに、Facebook / X / Instagram / Threads / Pinterest 向けにタイトル・本文・ハッシュタグを作成し自動投稿して。",
            "いま完走した 5 媒体向けの配文・同時投稿手順を、各SNSの独立環境を保ったまま再利用可能なワークフローとして保存して。",
            "保存した SNS 投稿ワークフローを新商品「Harbor 750ml 保温ボトル」素材に再利用し、5 媒体分の文面を作って同時公開して。",
          ],
          run: {
            assetLabel: "検収済み素材 · Seedance より連携",
            assetTitle: "Harbor 500ml セラミックマグ · 画像 2 枚 + 動画 1 本",
            assetMeta: "4:5 シーン図 · 1:1 白背景 · 5 秒スチーム動画",
            assetImage: "/demo/mug-lifestyle.webp",
            aiStatusWriting: "AI が 5 つの SNS 向けにタイトル・本文・ハッシュタグを最適化中...",
            aiStatusDone: "5 つの SNS すべてに自動配文・公開完了",
            posts: [
              {
                platform: "facebook",
                name: "Facebook",
                handle: "Harbor Goods Official",
                formatTag: "公式ページ投稿 · 商品リンク",
                headline: "朝の一杯を、380g のしっとりとしたマット陶器で",
                body: "Harbor 500ml ストーンホワイトマグが秋再入荷。食洗機対応・ギフトボックス付きで米国/英国倉庫より発送。",
                hashtags: "#HarborGoods #HomeCoffee #CeramicMug",
                publishedMetric: "公式ページに公開 · ショップ連携済み",
              },
              {
                platform: "x",
                name: "X",
                handle: "@harborgoods",
                formatTag: "短文ポスト · 4:5 写真",
                headline: "毎日いちばん手に取るマグ、変えてみませんか。",
                body: "500ml マット質感のセラミックマグが再入荷。US/UK 倉庫ともに在庫あり、リプライに直リンク。",
                hashtags: "#DeskSetup #MinimalHome #CoffeeTime",
                publishedMetric: "投稿完了 · リプライにリンク自動添付",
              },
              {
                platform: "instagram",
                name: "Instagram",
                handle: "@harbor.studio",
                formatTag: "カルーセル + 5 秒リール",
                headline: "Morning light meets matte stone-white.",
                body: "朝の光が差し込むオークテーブルと湯気のマクロ映像。プロフィールリンクから秋コレクションへ。",
                hashtags: "#MinimalLiving #CoffeeAesthetic #CeramicDesign #HarborStudio",
                publishedMetric: "フィード + リール同時公開",
              },
              {
                platform: "threads",
                name: "Threads",
                handle: "@harbor.studio",
                formatTag: "会話型ポスト",
                headline: "デスクで毎日使っているお気に入りのマグは？",
                body: "Harbor の 500ml マット白マグが再入荷しました。並べておくだけでデスクが整う質感です。",
                hashtags: "#デスク周り #コーヒー時間 #HarborStudio",
                publishedMetric: "公開完了 · コメント検知と連動",
              },
              {
                platform: "pinterest",
                name: "Pinterest",
                handle: "Harbor Home Boards",
                formatTag: "ショッピング Pin",
                headline: "Nordic Matte Stone-White Ceramic Coffee Mug 500ml",
                body: "北欧モダンなデスク演出とミニマル陶器ギフトのアイデア。商品ページへ直接リンク済み。",
                hashtags: "#KitchenAesthetic #CeramicMug #NordicHome #GiftIdeas",
                publishedMetric: "Autumn Tableware ボードへ保存",
              },
            ],
          },
          save: {
            headerEyebrow: "自動化 / WORKFLOW BUILDER",
            workflowName: "omnichannel-social-publish",
            generating: "5 媒体の配文・投稿テンプレートを構造化中",
            testing: "各 SNS の独立セッションと投稿権限を確認中",
            saved: "SNS 横断配信 Skill を保存済み",
            planLabel: "再利用可能な 5 媒体自動配信パイプライン",
            plan: [
              { title: "検収済みビジュアルを取り込む", note: "各プラットフォームの比率に合わせて自動調整" },
              { title: "AI が媒体別の文面とタグを作成", note: "FB / X / IG / Threads / Pinterest 向けに最適化" },
              { title: "5 つの独立アカウント環境を紐付け", note: "Cookie・フィンガープリント・IP を完全分離" },
              { title: "再利用 Skill として書き出し", note: "次の新商品でもワンクリックで 5 媒体公開" },
            ],
            businessAdvice: "AI が媒体ごとにトーンとタグを書き分けるため、同一文面の使い回しによる露出低下を防げます。",
            files: ["omnichannel.ts", "social-publish.js", "skill.md"],
            script: [
              "export async function run(mediaAssets, brief) {",
              "  const platforms = ['facebook', 'x', 'instagram', 'threads', 'pinterest'];",
              "  const copies = await WebCross.ai.adaptCopy(brief, platforms);",
              "  await Promise.all(platforms.map(async (site) => {",
              "    const env = await WebCross.useProfile(`brand-${site}`);",
              "    await env.publishPost({ media: mediaAssets, ...copies[site] });",
              "  }));",
              "}",
              "export const skill = WebCross.toSkill('omnichannel-social-publish');",
            ],
            deliveryEyebrow: "SKILL DELIVERED",
            deliveryCaption: "スキル一覧に保存済み · 次回の新商品で即再利用可能",
          },
          reuse: {
            skill: "omnichannel-social-publish",
            script: "social-publish.js",
            assetLabel: "新商品再利用 · HRB-BOTTLE-750",
            assetTitle: "Harbor 750ml セージグリーン保温ボトル · 検収済み 2 枚",
            assetMeta: "新商品素材へ自動切替 · 5 媒体の独立環境を再利用",
            assetImage: "/demo/bottle-outdoor.webp",
            aiStatusRunning: "AI が新商品ボトル向けに 5 媒体の文面を書き換えて並列投稿中...",
            aiStatusDone: "新商品を 5 つの SNS へ同時公開完了 · 手動コピペ不要",
            posts: [
              {
                platform: "facebook",
                name: "Facebook",
                handle: "Harbor Goods Official",
                formatTag: "新商品発表ポスト",
                headline: "24 時間保冷、マットなセージグリーンを毎日の外出に",
                body: "Harbor 750ml 真空断熱ボトル新登場。漏れ防止ループキャップ付き、£50 以上で英国送料無料。",
                hashtags: "#HarborOutdoor #InsulatedBottle #NewDrop",
                publishedMetric: "公開完了 · 計測タグ有効",
              },
              {
                platform: "x",
                name: "X",
                handle: "@harborgoods",
                formatTag: "リリース速報",
                headline: "Harbor 750ml セージグリーン保温ボトル販売開始。",
                body: "スタジオ＆屋外カットの検収が完了し、米国・英国ストアで同時に発売しました。",
                hashtags: "#EDC #OutdoorGear #Harbor750",
                publishedMetric: "投稿済み · 商品カード連携",
              },
              {
                platform: "instagram",
                name: "Instagram",
                handle: "@harbor.studio",
                formatTag: "4:5 アウトドア投稿",
                headline: "Slate-sage steel, built for sunlit trails.",
                body: "静かなデスクから週末のトレイルまで、一日中温度を保つ 750ml マットボトル。",
                hashtags: "#SageGreen #EverydayCarry #HarborStudio #OutdoorStyle",
                publishedMetric: "公開済み · 商品タグ自動付与",
              },
              {
                platform: "threads",
                name: "Threads",
                handle: "@harbor.studio",
                formatTag: "アンケート型投稿",
                headline: "普段持ち歩くボトルは 500ml 派？ 750ml 派？",
                body: "新作の 750ml セージグリーンを公開しました。日差しの下でのマット感が絶妙です。",
                hashtags: "#マイボトル #ミニマルデザイン #HarborGoods",
                publishedMetric: "公開済み · 返信監視オン",
              },
              {
                platform: "pinterest",
                name: "Pinterest",
                handle: "Harbor Home Boards",
                formatTag: "ショッピング Pin",
                headline: "Matte Slate-Sage 750ml Insulated Travel Bottle",
                body: "アウトドアやミニマルな仕事場に馴染むステンレス断熱ボトルのビジュアルアイデア。",
                hashtags: "#TravelBottle #MinimalAesthetic #OutdoorEssentials",
                publishedMetric: "Outdoor Lifestyle ボードへ登録",
              },
            ],
            summaryTitle: "新商品を 5 つの SNS へ同時公開完了",
            summaryNote: "1 組の素材から媒体別タイトル・本文・ハッシュタグを自動生成し、ログイン切替なしで配信",
          },
        },
      },
    },
  },
  background: {
    title: "1台で100以上のアカウントを安全に管理",
    description: "WebCross はアカウントごとにフィンガープリント、プロキシ、ログイン状態を引き継ぎます。ログインし直すことなく作業を割り振り、結果もアカウント別に確認できます。",
    ordinaryTitle: "AI エージェント + 一般的なブラウザー",
    ordinaryItems: ["現在のページとブラウザーの状態を使用", "現在のアカウントでタスクを実行", "アカウント切り替え時に状態を再確認", "現在のタスクの結果を返す"],
    webcrossTitle: "WebCross AI Agent",
    ordinaryScope: "現在のセッション · 単一アカウント",
    webcrossScope: "独立した環境 · 複数アカウント",
    comparisonRows: [
      { ordinary: "現在のセッションのブラウザー環境のみ利用", webcross: "アカウントごとに既存の独立した環境を利用" },
      { ordinary: "アカウントを替えるたびに設定を切り替え、ログインを確認", webcross: "フィンガープリント、プロキシ、ログイン状態を引き継ぐ" },
      { ordinary: "複数アカウントへのタスク割り当ては個別に行う", webcross: "アカウントごとにタスクを一括割り当て" },
      { ordinary: "現在のアカウントの進行状況と結果のみ確認", webcross: "アカウントごとの進行状況と結果を記録" },
    ],
    accounts: [{ name: "米国ストア · アカウント A", task: "セール価格と在庫を確認", status: "実行中" }, { name: "英国ストア · アカウント B", task: "クーポンの状態を再確認", status: "完了" }, { name: "SNS · アカウント C", task: "投稿とコメントを整理", status: "順番待ち" }],
    stage: {
      ordinaryChrome: "現在のブラウザー · 1 セッションのみ",
      ordinaryBadge: "単一ロック",
      ordinaryInterruptTitle: "アカウント B へ切替時に再認証を要求",
      ordinaryInterruptNote: "Cookie 共有のためログアウトと二段階認証が発生",
      ordinaryQueueLabel: "他アカウントは順番待ちで停止",
      ordinaryBlockedBadge: "待機中",
      ordinarySingleOnly: "現在のセッション結果のみ",
      webcrossPoolBadge: "100+ 独立環境プール",
      webcrossDispatchLabel: "並列ディスパッチ",
      webcrossSyncedBadge: "状態を独立保持",
      beatCaptions: [
        "独立コンテナ待機完了",
        "再ログイン不要 · 指紋と IP を維持",
        "複数アカウントへ並列実行",
        "アカウント別に結果を記録",
      ],
      profiles: [
        {
          name: "米国ストア · A",
          account: "ops•••@harbor.com",
          regionIp: "US · 34.212.•••.128",
          fingerprint: "macOS 15",
          task: "商品登録と受付記録",
          result: "完了 #AMZ-8421",
        },
        {
          name: "英国ストア · B",
          account: "uk•••@harbor.com",
          regionIp: "UK · 51.140.•••.42",
          fingerprint: "Win 11",
          task: "3 SKU を一括登録",
          result: "提出完了 3/3",
        },
        {
          name: "公式 SNS · C",
          account: "@harbor.studio",
          regionIp: "US · 104.28.•••.19",
          fingerprint: "macOS 15",
          task: "コメント相談と DM 対応",
          result: "相談 3 · DM 2",
        },
      ],
    },
  },
  cases: {
    title: "毎日ブラウザーで行う作業から始めよう",
    description: "各シナリオで、何を入力し、どの操作を行い、何が返ってくるのかを確認できます。",
    items: [
      { tab: "商品登録", title: "商品資料から出品結果の確認まで", description: "AI が商品項目を入力し、画像をアップロードして、プラットフォームの応答を記録します。よく使う手順は次の商品にも使えます。", input: "商品資料、画像、出品者アカウント、対象サイト", action: "商品名と仕様を入力し、画像をアップロードして提出結果を取得", output: "提出記録、プラットフォームの状態、対応が必要な項目", visualTitle: "Amazon Seller Central · 提出記録", rows: [{ label: "商品項目", value: "商品名 / 仕様 / 画像", state: "入力済み" }, { label: "プラットフォームの応答", value: "受付済み · 処理中", state: "審査待ち" }, { label: "公開表示", value: "商品ページを別途開いて確認", state: "確認待ち" }] },
      { tab: "セールとクーポンの点検", title: "セール開始後の価格や在庫のずれを早めに発見", description: "サイト間で同じ SKU を照合します。承認済みのプランに沿ってクーポンを設定し、変更結果を再確認します。", input: "SKU の対応表、セール価格、在庫の基準、クーポンのルール", action: "ストアごとに照合し、許可されたクーポン設定と変更を記録", output: "差異一覧、クーポンの変更履歴、再確認の状況", visualTitle: "セール点検 · 差異と再確認", rows: [{ label: "ストア A", value: "$29 · 在庫 12 · クーポン適用中", state: "一致" }, { label: "ストア B", value: "$32 · 在庫 8 · クーポン予約済み", state: "差異あり" }, { label: "次の対応", value: "承認済みのプランに沿って調整し、再確認", state: "対応待ち" }] },
      { tab: "競合の投稿とコメントを分析", title: "競合の投稿と、コメントで寄せられた質問を把握", description: "期間を指定して投稿と閲覧できるコメントを集め、テーマ、質問、企画のヒントを出典付きで整理します。", input: "競合アカウント、期間、言語、調べたい質問", action: "投稿と表示されるコメントを読み、出典とテーマを整理", output: "出典一覧、話題、企画案、調査範囲", visualTitle: "競合分析 · 過去 7 日間", rows: [{ label: "最新の投稿", value: "元の投稿へのリンクと公開日", state: "保存済み" }, { label: "コメントでの質問", value: "表示されたコメントのサンプル", state: "整理済み" }, { label: "企画の提案", value: "関連する所見とサンプル範囲", state: "出典を確認可能" }] },
    ],
  },
  environment: {
    title: "いつものエージェントで、アカウントごとに環境を使い分ける",
    description: "使い慣れた手順のまま、アカウントごとに独立したセッション、地域別 IP、ブラウザーフィンガープリントを使えます。",
    agentsTitle: "使い慣れたエージェントと連携",
    agentsText: "対応するスキル、CLI、MCP を通じて、使い慣れたエージェントからブラウザーを操作できます。WebCross AI に直接頼むこともできます。",
    agents: ["Claude Code", "Codex", "WebCross AI", "スキル / CLI / MCP"],
    accountsTitle: "アカウントごとにセッションを分離",
    accountsText: "ストア A とストア B はそれぞれの IP とブラウザーフィンガープリントを使い、アカウント同士で共有しません。",
    accountLabels: { login: "ログイン中のアカウント", session: "現在のセッション", network: "プロキシの出口", fingerprint: "ブラウザーフィンガープリント" },
    accounts: [
      { name: "ストア A", account: "ストア A · ops•••@brand.com", session: "インスタンス A", region: "米国 · 住宅回線プロキシ", ip: "34.212.•••.128", fingerprint: "Chrome 143 · macOS 15" },
      { name: "ストア B", account: "ストア B · uk•••@brand.com", session: "インスタンス B", region: "英国 · 住宅回線プロキシ", ip: "51.140.•••.42", fingerprint: "Chrome 143 · Windows 11" },
    ],
    localNotice: "WebCross はお客様のデータにアクセスしません",
    localTitle: "ブラウザーのデータは手元の端末に",
    localLines: [
      "ブラウザーのセッションはお使いの端末にのみ保存されます",
      "ページの読み取りやブラウザー操作には、そのつど許可が必要です",
    ],
    localFlow: {
      task: "ユーザーのタスク",
      taskMeta: "ひとことで指示",
      harness: "Harness",
      harnessMeta: "WebCross の実行レイヤー",
      gate: "許可が必要",
      gateMeta: "確認して続行",
      browser: "Chromium",
      browserMeta: "ローカルブラウザー",
      sites: ["shop.example", "tickets.example", "socialmedia.example"],
      sitesLabel: "対象サイト",
    },
  },
  marketplace: {
    eyebrow: "COMING SOON · SKILL MARKET",
    title: "スキルマーケットプレイス",
    description: "商品登録から SNS 運用、データ収集まで。公開後は、100種類以上のブラウザー作業に使えるスキルをダウンロードできます。",
    comingSoon: "近日公開",
    sidebarTitle: "サイトのカテゴリ",
    searchPlaceholder: "スキル、スクリプト、サイトを検索",
    creatorAction: "スキルやスクリプトを提出",
    creatorTitle: "スキルの先行クリエイターを募集",
    creatorText: "公開後は、自作のスキルを掲載してほかの利用者に共有できます。",
    footerNote: "最初のスキルとスクリプトを準備しています。公開日は公式のお知らせでご案内します。",
    categories: [
      { id: "amazon", name: "Amazon", cards: [
        {
          title: "価格と在庫の点検", description: "価格、在庫、セール状況を一括取得し、確認時刻付きの差分表にまとめます", kind: "script",
        },
        {
          title: "競合商品の低評価レビュー分析", description: "公開レビューから製品の不満、配送、サポートの課題を分類します", kind: "skill",
        },
        {
          title: "商品登録の全工程", description: "商品資料からタイトル、仕様、画像、プラットフォームの応答まで記録します", kind: "skill",
        },
        {
          title: "セール表示の照合", description: "セール価格、クーポン、購入画面の表示を照合し、不一致と出典を記録します", kind: "script",
        },
      ] },
      { id: "tiktok-shop", name: "TikTok Shop", cards: [
        {
          title: "商品と価格の収集", description: "対象ストアの商品、価格、セール情報を比較表にします", kind: "skill",
        },
        {
          title: "商品紹介動画のアップロード", description: "端末の動画をアップロードして商品と関連付け、公開状態と応答を記録します", kind: "script",
        },
        {
          title: "コメントと購入後の問題の分析", description: "公開コメントと購入後の問い合わせから、よくある課題と改善のヒントを見つけます", kind: "skill",
        },
        {
          title: "ストアの定期点検", description: "出品、在庫、セール状況を定期確認し、異常をレポートにまとめます", kind: "script",
        },
      ] },
      { id: "airbnb", name: "Airbnb", cards: [
        {
          title: "宿泊料金と空き状況", description: "公開されている料金、空き日程、基本情報を表に出力します", kind: "script",
        },
        {
          title: "競合宿泊先の比較", description: "同じ地域の料金、評価、設備を比較し、繰り返し使える調査表を作ります", kind: "skill",
        },
        {
          title: "地域別の検索結果収集", description: "地域と日付を指定して検索結果を読み、宿泊先のリンクと主要項目を残します", kind: "skill",
        },
        {
          title: "レビューから設備情報を抽出", description: "公開レビューから設備への意見と滞在中の課題を整理します", kind: "script",
        },
      ] },
      { id: "youtube", name: "YouTube", cards: [
        {
          title: "チャンネルの更新と動画の絞り込み", description: "新着動画を追い、公開日とテーマで注目すべき動画を選びます", kind: "script",
        },
        {
          title: "字幕と要約の書き出し", description: "公開字幕や文字起こしを読み、要約と出典リンクをまとめます", kind: "skill",
        },
        {
          title: "コメントの意見を分類", description: "関連性の高いコメントから視聴者の意見、論点、次の企画のヒントを抽出します", kind: "skill",
        },
        {
          title: "競合チャンネルの企画分析", description: "競合の最近の動画の反応とタイトルの傾向から、次の企画の参考をまとめます", kind: "script",
        },
      ] },
      { id: "reddit", name: "Reddit", cards: [
        {
          title: "サブレディットの話題を追跡", description: "キーワードとサブレディットで絞り込み、反応数、日時、リンクを残します", kind: "script",
        },
        {
          title: "高評価コメントと論点", description: "公開コメントから支持の多い意見、反対意見、主な論点を整理します", kind: "skill",
        },
        {
          title: "ブランドや商品の言及を監視", description: "ブランド名や商品名の言及を追い、反応の傾向と課題を分類します", kind: "skill",
        },
        {
          title: "投稿とコメントの出典を出力", description: "投稿、コメント、固定リンクを検証できる一覧にまとめます", kind: "script",
        },
      ] },
      { id: "x", name: "X", cards: [
        {
          title: "キーワードと話題の追跡", description: "キーワード、話題、アカウントの動きを追い、関連投稿を時系列で整理します", kind: "script",
        },
        {
          title: "投稿と返信の収集", description: "公開投稿と表示される返信から、主な意見と拡散の手がかりをまとめます", kind: "skill",
        },
        {
          title: "トレンドと反応の要約", description: "注目の話題と反応の変化をまとめ、代表的な投稿を根拠として残します", kind: "script",
        },
        {
          title: "競合アカウントの動向調査", description: "競合の最近の投稿、反応、コンテンツの方向性を調査メモにまとめます", kind: "skill",
        },
      ] },
      { id: "whatsapp", name: "WhatsApp", cards: [
        {
          title: "グループのメッセージと ToDo", description: "やるべきこと、日時、担当者をわかりやすい一覧に整理します", kind: "skill",
        },
        {
          title: "顧客の問い合わせを分類", description: "問い合わせを話題別に整理し、頻出する質問と対応案をまとめます", kind: "script",
        },
        {
          title: "会話の要約とフォローアップ", description: "会話の結論、残件、次に取るべき対応を整理します", kind: "skill",
        },
        {
          title: "メッセージの一括書き出し", description: "許可された範囲で、検索できるメッセージ履歴を出力します", kind: "script",
        },
      ] },
      { id: "facebook", name: "Facebook", cards: [
        {
          title: "ページの投稿と反応を収集", description: "公開ページの投稿、反応データ、公開日時を集めます", kind: "script",
        },
        {
          title: "広告クリエイティブの調査", description: "公開広告とランディングページを調べ、出典を残します", kind: "skill",
        },
        {
          title: "グループの話題分析", description: "公開グループの議論から注目の質問と利用者のニーズをまとめます", kind: "skill",
        },
        {
          title: "コメントから見込み情報を抽出", description: "公開コメントから購入意向、質問、連絡先の手がかりを整理します", kind: "script",
        },
      ] },
      { id: "instagram", name: "Instagram", cards: [
        {
          title: "プロフィールのデータ収集", description: "公開プロフィール、投稿、反応データを集めます", kind: "script",
        },
        {
          title: "投稿とコメントの分析", description: "投稿のテーマ、返信の反応、参考になる表現を整理します", kind: "skill",
        },
        {
          title: "競合コンテンツの企画調査", description: "競合の最近のテーマと反応を比較し、次のコンテンツのヒントを見つけます", kind: "skill",
        },
        {
          title: "クリエイターとの協業候補", description: "分野と反応の質で公開アカウントを絞り込み、協業候補を整理します", kind: "script",
        },
      ] },
      { id: "linkedin", name: "LinkedIn", cards: [
        {
          title: "求人情報の収集", description: "キーワードと勤務地で公開求人を集め、掲載日時とリンクを残します", kind: "script",
        },
        {
          title: "応募フォームの自動入力", description: "条件に合う求人を選び、応募フォームを入力します。送信前に確認できます", kind: "skill",
        },
        {
          title: "業界の動向を追跡", description: "業界のアカウントや話題を追い、注目すべき見解をまとめます", kind: "skill",
        },
        {
          title: "採用プロセスのフォローアップ", description: "候補者の進捗と ToDo を整理し、各段階で次の対応を知らせます", kind: "script",
        },
      ] },
      { id: "zillow", name: "Zillow", cards: [
        {
          title: "物件一覧と価格を収集", description: "公開物件の価格、広さ、寝室数、リンクを表に出力します", kind: "script",
        },
        {
          title: "地域の不動産市場を比較", description: "同じエリアの掲載価格と物件の特徴を整理し、市場の傾向をまとめます", kind: "skill",
        },
        {
          title: "物件の詳細情報を抽出", description: "指定物件の設備、税金・諸費用、価格履歴を収集します", kind: "skill",
        },
        {
          title: "賃料と価格履歴の追跡", description: "賃料と掲載価格の変化を定期的に記録し、時系列で保存します", kind: "script",
        },
      ] },
      { id: "google-bing-serp", name: "Google & Bing SERP", cards: [
        {
          title: "検索結果と順位を収集", description: "公開検索結果から順位、タイトル、リンクを記録します", kind: "script",
        },
        {
          title: "ブランド検索での露出を追跡", description: "ブランド名の検索結果で、露出や順位の変化を追います", kind: "skill",
        },
        {
          title: "競合の広告枠を調査", description: "公開広告枠とランディングページを記録し、検索条件を残します", kind: "script",
        },
        {
          title: "ロングテールキーワードの発掘", description: "検索結果と関連語から、有望なロングテールキーワードを見つけます", kind: "skill",
        },
      ] },
    ],
  },
  comparison: {
    dimension: "比較する機能",
    supported: "対応",
    unsupported: "非対応",
    title: "ブラウザー自動化ツールを比較",
    description: "利用中のエージェントとの相性や、同時に扱えるアカウントを比べてみましょう。",
    promo: "WebCross なら、毎日の繰り返し作業を短時間で済ませられます。",
    note: "方式ごとの目安です。機能は製品バージョン、設定、接続方法によって異なります。トークン使用量と所要時間は同条件では測定していません。",
    columns: [
      { name: "ブラウザー拡張機能", meta: "Claude / Codex in Chrome" },
      { name: "組み込みブラウザー", meta: "Claude / ChatGPT built-in" },
      { name: "クラウドブラウザー", meta: "Browserbase / Browser Use" },
      { name: "Browser CLI", meta: "playwright / chrome devtools mcp" },
      { name: "RPA", meta: "UiPath" },
    ],
    dimensions: [
      {
        feature: "tokens",
        label: "トークン使用量",
        webcross: { value: "固定手順の再実行は 0", note: "初回のページ探索や、再実行中に AI の判断が必要な場面では、モデルの呼び出しに応じてトークンを消費します。", tone: "good" },
        values: [
          { value: "多い", note: "ステップごとにページを読み直す", tone: "bad" },
          { value: "多い", note: "プラットフォームのコンテキスト課金に依存", tone: "bad" },
          { value: "中程度", note: "タスクとエージェントごとに課金", tone: "mid" },
          { value: "多い", note: "コンテキストは自分で管理。通常は使用量が多い", tone: "bad" },
          { value: "なし", note: "大規模言語モデルを使用しない", tone: "neutral" },
        ],
      },
      {
        feature: "agents",
        label: "AI エージェントへの対応",
        webcross: { value: "高い", note: "スキル、CLI、MCP で複数のエージェントに接続", tone: "good" },
        values: [
          { value: "低い", note: "通常は拡張機能にひもづく", tone: "bad" },
          { value: "低い", note: "プラットフォームの AI のみ", tone: "bad" },
          { value: "高い", note: "SDK や API で複数のエージェントに接続", tone: "good" },
          { value: "高い", note: "エージェント単位または MCP で接続", tone: "good" },
          { value: "中程度", note: "ベンダーの対応状況による", tone: "mid" },
        ],
      },
      {
        feature: "accounts",
        label: "複数アカウントでログイン",
        webcross: { value: "対応", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "fingerprint",
        label: "フィンガープリントと独立したプロキシ IP",
        webcross: { value: "対応", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
        ],
      },
      {
        feature: "parallel",
        label: "タスクを並行実行",
        webcross: { value: "対応", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "foreground",
        label: "手元の作業を妨げない",
        webcross: { value: "対応", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "code",
        label: "再利用可能な JS スキル",
        webcross: { value: "対応", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
        ],
      },
      {
        feature: "local",
        label: "データをローカルに保存",
        webcross: { value: "対応", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "setup",
        label: "設定と習得の難しさ",
        webcross: { value: "低い", note: "自然言語だけで使え、設定不要", tone: "good" },
        values: [
          { value: "低い", note: "インストール後すぐ使える。ホストのエージェントが必要", tone: "good" },
          { value: "低い", note: "すぐ使える。アクセス可能なサイトはプラットフォームに依存", tone: "good" },
          { value: "中程度", note: "API キーと SDK による開発が必要", tone: "mid" },
          { value: "高い", note: "CLI の導入、スクリプト作成、または MCP の設定が必要", tone: "bad" },
          { value: "高い", note: "ワークフローの構築とデバッグが必要", tone: "bad" },
        ],
      },
    ],
  },
  faq: {
    title: "よくある質問",
    description: "",
    items: [
      { q: "WebCross とは？", a: "WebCross はウェブ自動化のためのエージェント向けブラウザーです。Chromium をフォークしたエンジンを使い、自然言語の指示で価格の点検、フォームへの一括入力、複数のプラットフォームでの情報収集ややり取りをこなします。タスクはバックグラウンドで進み、アカウントの使用状況と進行状況を確認できます。" },
      { q: "Playwright や Puppeteer との違いは？", a: "Playwright や Puppeteer はコードに組み込む自動化ライブラリーで、セレクターでページを操作します。各ステップをコードで書くため、サイトの更新でスクリプトが動かなくなることもあります。WebCross は Chromium をフォークしたエンジンからレンダリング処理に指示を届けるので、自然言語でタスクを頼めます。" },
      { q: "Browser Use や Claude for Chrome との違いは？", a: "同種のツールの多くは Chrome に拡張機能やアダプターを追加するため、各ステップで往復通信が生じます。WebCross はアカウント別のセッション、監査できる実行ログ、重要な場面での手動引き継ぎ、個別のフィンガープリントと出口 IP を備え、複数アカウントを独立して並行運用できます。" },
      { q: "複数のアカウントを同時に使うと、同じ利用者だと判断されますか？", a: "アカウントごとに独立したブラウザーフィンガープリントと出口 IP を設定できます。IP プールは切り替えられ、セッションは分離されています。フィンガープリントのテンプレートを複製して一括適用できるので、複数のストアやアカウントを並行運用できます。" },
      { q: "対応 OS と料金は？", a: "macOS 13 以降と Windows 10 / 11 以降に対応しています。公開ベータ中は全機能を無料で使えます。インストール後にシステムが求める権限を許可し、コントロールパネルで自然言語のタスクを入力してください。" },
      { q: "ステルスブラウザーとは？ WebCross も該当しますか？", a: "ステルスブラウザーでは、アカウントごとにブラウザーフィンガープリントを設定し、出口 IP、タイムゾーン、言語、端末の特性に一貫性を持たせながら、アカウント同士を分けて運用できます。WebCross はインスタンスごとにフィンガープリントと出口 IP を設定し、人の操作に近いマウスやキーボード入力でページを動かします。保護機能の解除やプラットフォーム規則の回避を保証するものではありません。" },
    ],
    firstTitle: "最初のタスクは商品リストから",
    firstText: "複雑な仕組みを最初から組む必要はありません。今日中に終わらせたいタスクを一つ選び、手順と結果を確認して、再利用するステップを決めましょう。",
    firstSteps: ["WebCross をダウンロードして起動", "使い慣れたエージェントを接続", "商品リストと確認条件を入力", "結果を確認し、再利用するステップを保存"],
  },
  closing: { title: "ブラウザーの定型作業は WebCross に。", titleAccent: "毎日に、もっとゆとりを", description: "WebCross をダウンロードして、今すぐお試しください。", secondary: "3 分でわかるユーザーガイド" },
  tech: {
    title: "WebCross の仕組み",
    description: "技術評価向けに、エージェント、ブラウザー、ワークフローの担当範囲、データの流れ、性能の測り方を説明します。ホームページではタスクとその結果を紹介します。",
    back: "製品トップに戻る",
    architectureTitle: "機能ごとの役割を分けて考える。",
    architecture: [
      { title: "エージェント / 作成ツール", text: "タスクを理解して判断し、対応ツールで手順を作成、検証、保存します。", items: ["タスクの分解と判断", "結果の分析と例外への判断", "フロー作成の体験はツールによって異なる"] },
      { title: "WebCross", text: "ブラウザー操作、独立したインスタンス、ページの観測、保存済みフローの実行を提供します。", items: ["ページの読み取りとブラウザー操作", "バックグラウンドのインスタンスと手動引き継ぎ", "ワークフローの実行と実行履歴"] },
      { title: "対象サイトとプラットフォーム", text: "ページの状態、処理結果、認証要件を返します。最終結果はプラットフォームの応答に従います。", items: ["ログイン状態とページの応答", "提出処理と審査の状況", "認証コードと権限の要件"] },
    ],
    engineTitle: "Chromium フォークとページの理解を実行レイヤーに。",
    engineDescription: "WebCross はブラウザーの実行レイヤーでページを観測して操作し、外部アダプターを減らします。ここではアーキテクチャの役割を説明し、同一条件で測定していないミリ秒や速度倍率は比較に用いません。",
    engineLayers: [{ title: "エージェントの指示", text: "クリック、入力、読み取り、またはワークフロー手順" }, { title: "WebCross の実行レイヤー", text: "ページ観測、対象の特定、操作、状態の記録" }, { title: "ブラウザーのページ", text: "描画結果、コントロールの状態、プラットフォームの応答" }],
    observationTitle: "一度の観測で、ページの範囲とコントロールの状態を記録。",
    observationText: "ページの全体像では見えている内容、コントロール、要素の関係を確認できます。変更箇所を示し、必要に応じて要素の詳細を開けます。特定できることと操作できることは別です。表示の有無と状態は別々に示します。",
    flowTitle: "タスク内でのデータの流れ",
    flowDescription: "エージェントが指示を理解し、WebCross がローカルのブラウザーを操作します。必要なページ情報は選んだモデルサービスに送られる場合があります。対象項目や送信範囲は接続方式とバージョンによって異なります。",
    flow: [{ title: "お客様の指示と資料", text: "商品リスト、対象サイト、アカウントのインスタンス、タスク要件" }, { title: "エージェントが理解し、計画", text: "ページ操作を選び、必要に応じて人の対応を求める" }, { title: "WebCross が実行", text: "ページを読み、ブラウザーを操作し、必要に応じて手順を連続実行" }, { title: "プラットフォームの応答と結果", text: "プラットフォームの応答、完了項目、例外を保存" }],
    workflowTitle: "作成と再利用は別々に測る。",
    workflowDescription: "初めてページを調べて手順を作る場合と、保存済みの手順を実行する場合ではコストが異なります。再利用で探索を繰り返す手間は減ります。トークンや時間の削減率は一定ではありません。",
    workflowStages: [{ title: "作成", text: "ページを調べ、手順を書いて検証し、パッケージを保存します。モデルとのやり取りと人の作業量も記録します。" }, { title: "実行", text: "新しい入力を読み、WebCross が決まった手順を連続実行します。判断が必要な箇所はエージェントが担当します。" }, { title: "結果", text: "完了項目、例外、プラットフォームの応答、実行履歴を残します。業務の結果は実行の成否とは別に確認します。" }],
    recordsTitle: "実行履歴で確認できること",
    recordsDescription: "実行履歴は確認と振り返りに使います。",
    records: ["どのインスタンス、アカウント、ページで実行したか", "何を実行し、入力と結果の概要は何か", "プラットフォームの応答が処理中、成功、エラーのどれだったか", "どこで人が介入し、その後どう再開したか", "手順を新規作成したか、再利用したか"],
    benchmarkTitle: "性能を比較する前に、元の記録を残す。",
    benchmarkDescription: "以下は測定表の例です。正式なデータは、同じタスクとアカウントの条件をそろえ、バージョンを明示した検証可能な記録から取得します。",
    benchmarkHeaders: ["指標", "作成 / 初回実行", "再利用時の実行", "あわせて記録する項目"],
    benchmarkRows: [["タスク全体の所要時間", "未測定", "未測定", "測定の開始と終了、端末、ネットワーク、ページの状態"], ["モデルのトークン使用量", "未測定", "未測定", "入力、出力、キャッシュの読み取りと書き込み"], ["モデルの呼び出し回数", "未測定", "未測定", "エージェント、モデル、ワークフローのバージョン"], ["タスクの結果", "未測定", "未測定", "プラットフォームの応答、完了項目、例外"], ["人による介入", "未測定", "未測定", "介入の理由、回数、待ち時間"]],
    benchmarkNote: "一回のページ操作に要する時間とタスク全体の所要時間は別です。過去の速度倍率やトークンの割合は、元の実行記録で確認できる場合に限って使います。",
    dataTitle: "サービスごとにデータの取扱範囲を説明。",
    dataDescription: "ローカルのブラウザー、モデルサービス、WebCross のオンラインサービスでは、データの扱いが異なります。",
    data: [{ title: "ローカルブラウザー", text: "セッションとブラウザーの保存データは端末に残ります。独立したインスタンスでアカウントやタスクを分離します。" }, { title: "選択したエージェント / モデル", text: "クラウド AI がタスクに必要なページ情報を受け取る場合があります。範囲は接続、ツール呼び出し、モデル提供事業者によって変わります。" }, { title: "プロキシと対象プラットフォーム", text: "ネットワークの出口は設定したプロキシによって決まります。入力の提出、ログイン、処理結果は対象プラットフォームが扱います。" }],
  },
};

const ko: HomeCopy = {
  navHow: "작동 방식",
  common: { download: "WebCross 무료 다운로드", guide: "사용 가이드", how: "기술 원리 보기", replay: "다시 재생", pause: "일시 중지", play: "재생", next: "다음 단계", input: "제공할 입력", action: "실행하는 작업", output: "받게 될 결과" },
  hero: {
    titleA: "반복되는 웹 업무는 WebCross에 맡기고",
    titleB: "중요한 일에 집중하세요",
    tagline: "WebCross - AI를 위해 설계된 차세대 브라우저",
    scrollHint: "스크롤하여 4가지 자동화 워크플로 살펴보기",
    previewCards: [
      {
        id: "listing",
        targetId: "workflow",
        badge: "Amazon Seller",
        title: "멀티 스토어 자동 상품 등록",
        liveStatus: "스토어 B · 신상품 3종 일괄 처리 중",
        ctaLabel: "자세히 보기",
      },
      {
        id: "social",
        targetId: "workflow-social",
        badge: "Instagram",
        title: "댓글 구매 문의 및 DM 응대",
        liveStatus: "구매 문의 3건 감지 · DM 2건 응대 중",
        ctaLabel: "자세히 보기",
      },
      {
        id: "seedance",
        targetId: "workflow-seedance",
        badge: "Seedance2.5",
        title: "AI 이미지 생성과 사람 검수 재사용",
        liveStatus: "2/3안 검수 완료 · 스토어 자동 업로드",
        ctaLabel: "자세히 보기",
      },
      {
        id: "publish",
        targetId: "workflow-publish",
        badge: "5 Platforms",
        title: "5대 소셜 채널 자동 동시 발행",
        liveStatus: "FB · X · IG · Threads · Pinterest",
        ctaLabel: "자세히 보기",
      },
    ],
  },
  workflow: {
    title: "한 번 끝낸 작업을 워크플로로 저장하세요",
    subtitle: "AI가 검증된 작업 절차를 스크립트와 스킬로 저장합니다. 같은 일을 할 때마다 RPA 흐름을 직접 짤 필요가 없습니다.",
    steps: [
      { title: "스토어 A 상품 등록 완료", description: "" },
      { title: "검증된 단계 저장", description: "" },
      { title: "스토어 B 일괄 처리", description: "" },
    ],
    product: "Harbor Goods 세라믹 머그",
    productMeta: "HRB-MUG-500 · 500ml · 상품 이미지 6장",
    nextProduct: "Harbor Goods 보온병 · HRB-BOTTLE-750",
    fields: [{ label: "상품 제목", value: "Harbor 500ml Ceramic Mug" }, { label: "가격", value: "$29.00" }, { label: "재고", value: "120" }, { label: "상품 대표 이미지", value: "harbor-mug-01.jpg" }],
    platform: "Amazon Seller Central · 상품 등록",
    platformNote: "플랫폼이 요청을 접수해 처리 중입니다. 실제 공개 여부는 별도로 확인하세요.",
    workflowName: "멀티 스토어 상품 등록 워크플로",
    workflowFile: "product-listing.workflow.json",
    runLog: ["HRB-BOTTLE-750 새 자료 읽기", "상품 등록 워크플로 불러오기", "검증된 단계 연속 실행", "완료 항목과 예외 요약"],
    result: "새 상품에도 동일한 워크플로를 재사용했습니다. 절약 효과는 작업과 재사용 횟수에 따라 달라집니다.",
    demo: {
      labels: {
        composerMode: "작업 공간에서 편집⌄",
        delivery: "UI 실행 경로 · JavaScript · 스킬 패키지",
      },
      history: "기록",
      newChat: "새 대화",
      tabs: ["대화", "작업", "자동화"],
      workspace: "작업 공간",
      window: "창",
      assistant: "AI 어시스턴트",
      system: "시스템",
      settings: "설정",
      guide: "가이드",
      access: "연결",
      composer: "작업을 입력하면 에이전트가 브라우저를 조작하며 진행 상황을 실시간으로 알려 줍니다",
      floatingCmd: {
        placeholder: "아이디어를 입력해 워크플로를 바로 생성하세요",
        ctaLabel: "무료 다운로드",
        nextHint: "다운로드",
        sceneBadges: ["Amazon Seller", "Instagram", "Seedance2.5", "5 Platforms"],
      },
      scenarios: {
        listing: {
          tabLabel: "01 멀티 스토어 상품 등록",
          steps: [
            { title: "스토어 A 상품 등록 완료", description: "" },
            { title: "검증된 단계 저장", description: "" },
            { title: "스토어 B 일괄 처리", description: "" },
          ],
          prompts: [
            "스토어 A의 독립 환경에서 Harbor 500ml 세라믹 머그를 등록해 줘. 제목, 카테고리, 가격을 채우고 이미지 6장을 올린 뒤 접수 번호를 기록해 줘.",
            "방금 스토어 A에서 통과한 등록 흐름을 재사용 가능한 스크립트와 스킬로 정리하고, 실제 환경에서 다시 검증한 뒤 저장해 줘.",
            "스토어 B의 독립 계정 환경으로 전환해 저장한 스킬로 next-batch-uk.csv의 신상품 3개를 일괄 처리하고 결과 표를 내보내 줘.",
          ],
          storeA: {
            profile: {
              store: "스토어 A · 미국",
              account: "ops•••@harbor.com",
              regionIp: "US · 34.212.•••.128",
              fingerprint: "Chrome 143 · macOS 15",
              badge: "분리됨",
            },
            url: "sellercentral.amazon.com/catalog/add-product",
            platformTitle: "Amazon Seller Central · 상품 등록",
            taskTitle: "스토어 A 상품 등록 실행",
            taskSteps: [
              "상품 제목과 SKU 규격 입력",
              "판매가, 재고 및 배송 설정",
              "상품 이미지 6장 업로드",
              "양식 제출 및 접수 번호 기록",
            ],
            running: "스토어 A 관리자에서 첫 상품 등록을 진행 중",
            done: "스토어 A 등록 절차 검증 완료 · 접수 번호 기록",
            digestArchive: "4개 항목 + 이미지 6장 검증",
            digestResult: "접수 번호 #AMZ-8421",
            productTitle: "Harbor 500ml 매트 세라믹 머그",
            productSku: "HRB-MUG-500 · 홈 & 키친 · 이미지 6장",
            fields: [
              { label: "상품 제목", value: "Harbor 500ml Matte Ceramic Mug · 선물 박스" },
              { label: "SKU / 카테고리", value: "HRB-MUG-500 · Home & Kitchen" },
              { label: "가격 / 재고", value: "$29.00 · 120개 · FBA 배송" },
              { label: "주요 특징", value: "식품 등급 유약 / 380g / 식기세척기 사용 가능" },
            ],
            galleryLabel: "상품 이미지 (6/6)",
            galleryFiles: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
            submitLabel: "등록 제출",
            receiptBadge: "접수됨",
            receiptTitle: "스토어 A 상품 등록 접수 완료",
            receiptId: "접수 번호 #AMZ-8421 · 처리 중",
            receiptNote: "모든 입력 항목과 이미지 순서, 검증 절차가 재사용 가능하도록 저장되었습니다.",
          },
          save: {
            headerEyebrow: "자동화 / WORKFLOW BUILDER",
            workflowName: "멀티 스토어 상품 등록 워크플로",
            generating: "재사용 스크립트 생성 중",
            testing: "실제 환경에서 단계별 검증 중",
            saved: "검증 완료 · 스킬 저장됨",
            planLabel: "패키징 및 검증",
            plan: [
              { title: "스토어 A 경로 추출", note: "검증된 폼 입력과 이미지 업로드 순서 보존" },
              { title: "스토어 환경 매개변수화", note: "대상 스토어 프로필과 CSV 배치를 교체 가능하게 구성" },
              { title: "독립 세션에서 재실행 검증", note: "항목 매핑, 업로드 큐, 접수 확인 안정성 점검" },
              { title: "재사용 스킬 패키지 저장", note: "store-listing.js와 skill.md 저장" },
            ],
            businessAdvice: "운영 팁: 고정된 등록 단계는 JS 스크립트로 실행되어 재사용 시 토큰 소모가 0이며, 예외 상황에서만 AI가 개입합니다.",
            files: ["listing.workflow.ts", "store-listing.js", "skill.md"],
            script: [
              'import { WebCross } from "@webcross/sdk";',
              'export async function run(storeProfile, batch) {',
              '  const browser = await WebCross.useProfile(storeProfile);',
              '  for (const item of batch) {',
              '    await browser.fillListing(item.fields);',
              '    await browser.uploadGallery(item.images);',
              '    await browser.submitAndLogReceipt(item.sku);',
              '  }',
              '}',
              'export const skill = WebCross.toSkill("store-product-listing");',
            ],
            deliveryEyebrow: "재사용 스킬 준비 완료",
            deliveryCaption: "계정별 독립 환경 · 재실행 토큰 0 · JS + 스킬",
          },
          storeB: {
            profile: {
              store: "스토어 B · 영국",
              account: "uk•••@harbor.com",
              regionIp: "UK · 51.140.•••.42",
              fingerprint: "Chrome 143 · Windows 11",
              badge: "독립 환경",
            },
            url: "sellercentral.amazon.co.uk/catalog/batch-upload",
            platformTitle: "Amazon UK · 다음 상품 일괄 처리",
            skill: "store-product-listing",
            script: "store-listing.js",
            runTitle: "자동화 / 스토어 B 일괄 등록",
            enterHint: "Enter 키로 일괄 실행",
            running: "스토어 B의 독립 환경에서 검증된 단계를 실행 중",
            complete: "상품 3건 제출 완료 · 보고서 내보냄",
            logLines: [
              "$ webcross run store-listing.js --profile=store-b-uk",
              "› 프로필: 스토어 B · 영국 IP 51.140.•••.42 · 로그인 유지",
              "› 입력: next-batch-uk.csv (대기 SKU 3개)",
            ],
            steps: [
              "스토어 B 독립 세션으로 전환",
              "검증된 등록 스킬 불러오기",
              "신상품 3종 순서대로 입력 및 업로드",
              "접수 번호 취합 후 CSV 내보내기",
            ],
            batchTitle: "스토어 B 처리 대기열",
            batchSubtitle: "next-batch-uk.csv · 3 SKU",
            batchHeaders: ["상품 / SKU", "가격 · 재고", "진행 상태"],
            items: [
              {
                sku: "HRB-BOTTLE-750",
                name: "Harbor 750ml 이중 보온병",
                price: "£32.00",
                stock: "90개",
                receipt: "#UK-3102",
                queuedState: "대기 중",
                runningState: "입력·이미지 업로드 중",
                doneState: "제출 완료 #UK-3102",
              },
              {
                sku: "HRB-CARAFE-1000",
                name: "Harbor 1L 콜드브루 카라페",
                price: "£38.00",
                stock: "64개",
                receipt: "#UK-3103",
                queuedState: "대기 중",
                runningState: "입력·이미지 업로드 중",
                doneState: "제출 완료 #UK-3103",
              },
              {
                sku: "HRB-COASTER-04",
                name: "Harbor 규조토 코스터 4종 세트",
                price: "£16.00",
                stock: "180개",
                receipt: "#UK-3104",
                queuedState: "대기 중",
                runningState: "입력·이미지 업로드 중",
                doneState: "제출 완료 #UK-3104",
              },
            ],
            resultTitle: "store-b-batch-report.csv",
            resultNote: "스토어 B 상품 3건의 접수 기록 저장 완료",
            exportLabel: "일괄 등록 결과 내보냄",
          },
        },
        social: {
          sectionTitle: "SNS 댓글과 DM 속 구매 문의를 놓치지 마세요",
          sectionSubtitle: "Instagram 댓글에서 구매 의향을 자동으로 선별하고, 확인용 답글 초안을 만든 뒤 선제 DM까지 맥락을 이어 응대합니다.",
          tabLabel: "02 SNS 댓글·DM 응대",
          steps: [
            { title: "구매 문의 댓글 식별", description: "" },
            { title: "답글 초안 생성", description: "" },
            { title: "수신 DM 후속 응대", description: "" },
          ],
          prompts: [
            "신제품 게시물의 댓글을 수집해 가격, 재고, 대량 주문을 묻는 구매 문의만 골라내고 단순 칭찬 댓글은 건너뛰어 줘.",
            "선별한 구매 문의와 매장 재고 규칙을 바탕으로 공개 답글 초안을 만들어 줘. 실제 게시 전에는 내가 확인하도록 멈춰 줘.",
            "해당 댓글 작성자가 먼저 보낸 DM을 모니터링하고, 원래 댓글 맥락을 연결해 구매 링크나 견적서로 답장한 뒤 리드 표에 기록해 줘.",
          ],
          profile: {
            store: "브랜드 공식 계정 · @harbor.studio",
            account: "social•••@harbor.com",
            regionIp: "US · 34.212.•••.128",
            fingerprint: "Chrome 143 · macOS 15",
            badge: "독립 환경",
          },
          capture: {
            url: "instagram.com/p/harbor-ceramic-drop/comments",
            platforms: ["Instagram", "TikTok"],
            postBadge: "신제품 게시물 · 댓글 184개",
            postTitle: "Harbor 매트 세라믹 가을 재입고",
            postStats: "좋아요 2,410 · 댓글 184 · 저장 67",
            taskTitle: "댓글 수집 및 구매 의향 분석",
            taskSteps: [
              "게시물의 모든 공개 댓글 불러오기",
              "가격·재고·구매 링크 문의 식별",
              "단순 감상 및 칭찬 댓글 제외",
              "구매 의향이 높은 3건 추출",
            ],
            running: "댓글을 스캔하고 구매 의향을 분류하는 중",
            done: "분석 완료 · 구매 문의 3건 식별",
            digestFound: "구매 문의 3건 발견",
            digestNext: "답글 초안 생성 준비",
            skipTag: "단순 칭찬 · 건너뜀",
            comments: [
              {
                author: "Claire M.",
                handle: "@claire.home",
                time: "4분 전",
                text: "매트 화이트 색감 너무 예뻐요! 영국 스토어에 재고 있나요? 주문 링크 알려 주세요.",
                isInquiry: true,
                intentTag: "구매 문의 · 링크/영국 재고",
              },
              {
                author: "Cafe Milo",
                handle: "@cafe.milo",
                time: "11분 전",
                text: "카페 매장에 진열하려고 30개 먼저 주문하고 싶은데 대량 견적이 궁금합니다.",
                isInquiry: true,
                intentTag: "대량 견적 · 30개",
              },
              {
                author: "Leo",
                handle: "@leodaily",
                time: "18분 전",
                text: "색감이 고급스럽고 사진이 정말 잘 나오네요!",
                isInquiry: false,
                intentTag: "",
              },
              {
                author: "Sora",
                handle: "@sora.desk",
                time: "25분 전",
                text: "750ml 보온병은 이번 주에 재입고되나요? 무료배송 맞추려고 같이 담고 싶어요.",
                isInquiry: true,
                intentTag: "재입고 문의 · 묶음 구매",
              },
            ],
          },
          drafts: {
            headerEyebrow: "답글 작업대 / REPLY DRAFTS",
            title: "구매 의향에 맞춘 댓글 답글 초안 생성",
            statusGenerating: "재고·배송 규칙으로 초안 작성 중",
            statusReady: "초안 3건 준비됨 · 승인 대기",
            taskTitle: "답글 초안 및 게시 전 확인",
            steps: [
              "재고와 지역별 배송 조건 확인",
              "문의 3건별 맞춤 답글 작성",
              "DM으로 직통 링크 안내 문구 포함",
              "공개 게시 전 사용자 승인으로 대기",
            ],
            guardLabel: "게시 전 사용자 승인",
            guardNote: "모든 공개 답글은 초안 상태로 유지되며 확인 후에만 게시됩니다.",
            draftBadge: "초안 완료",
            approvedBadge: "게시 준비됨",
            items: [
              {
                handle: "@claire.home",
                intent: "영국 재고 · 주문 링크",
                commentSnippet: "영국 스토어에 재고 있나요? 주문 링크 알려 주세요.",
                draftReply: "안녕하세요 Claire님! 영국 스토어에 재고가 있어 48시간 내 출고됩니다. DM 또는 프로필 링크에서 바로 주문하실 수 있어요!",
              },
              {
                handle: "@cafe.milo",
                intent: "30개 기업 견적",
                commentSnippet: "카페 매장에 진열하려고 30개 먼저 주문하고 싶은데 대량 견적이 궁금합니다.",
                draftReply: "관심 감사합니다! 30개 이상 주문 시 카페 전용 할인과 로고 각인이 가능해 DM으로 견적서를 보내드리고 있습니다.",
              },
              {
                handle: "@sora.desk",
                intent: "750ml 재입고 일정",
                commentSnippet: "750ml 보온병은 이번 주에 재입고되나요?",
                draftReply: "750ml 제품은 금요일 오전 10시에 재입고됩니다! £50 이상 무료배송이니 함께 담아 보세요.",
              },
            ],
          },
          dm: {
            url: "instagram.com/direct/inbox",
            skill: "social-lead-followup",
            script: "dm-followup.js",
            runTitle: "자동화 / 수신 DM 후속 응대",
            enterHint: "Enter 키로 DM 응대 시작",
            running: "수신 DM과 기존 댓글 맥락을 연결해 응대 중",
            complete: "DM 2건 응대 완료 · 리드 저장됨",
            logLines: [
              "$ webcross run dm-followup.js --profile=brand-ig",
              "› 받은 메시지함: 댓글 문의 고객의 DM 2건 감지",
              "› 실행: 원래 댓글 의도를 연결해 맞춤 답변 전송",
            ],
            steps: [
              "브랜드 계정 DM 메시지함 열기",
              "발신자와 기존 댓글 문의 내역 연결",
              "주문 링크와 견적서 첨부해 답장",
              "유망 고객 정보를 CSV 리드 표에 동기화",
            ],
            inboxTitle: "다이렉트 메시지",
            inboxBadge: "신규 DM 2건",
            linkedContextLabel: "연결된 댓글",
            replyStatusDraft: "답장 작성 중...",
            replyStatusSent: "후속 답장 완료",
            threads: [
              {
                handle: "@claire.home",
                name: "Claire M.",
                tag: "댓글 연계 · 영국 배송",
                linkedComment: "“영국 스토어에 재고 있나요? 주문 링크 알려 주세요.”",
                inboundMessage: "방금 세라믹 머그 글에 댓글 남겼는데요, 영국 스토어 링크를 바로 받을 수 있을까요?",
                replyMessage: "Claire님, 영국 스토어 직통 링크입니다: harbor.shop/uk/mug-500 (선물 박스 포함 · £50 이상 무료배송) ✨",
                time: "방금",
              },
              {
                handle: "@cafe.milo",
                name: "Cafe Milo",
                tag: "댓글 연계 · 30개 견적",
                linkedComment: "“30개 먼저 주문하고 싶은데 대량 견적이 궁금합니다.”",
                inboundMessage: "런던에 있는 매장입니다. 30개 주문하면 배송까지 얼마나 걸릴까요?",
                replyMessage: "런던 매장은 영업일 기준 3일 내 도착합니다! 30개 기준 18% 할인이 적용된 견적서 PDF와 샘플 링크를 보내드렸어요.",
                time: "2분 전",
              },
            ],
            summaryTitle: "social-inquiries-leads.csv",
            summaryNote: "댓글 문의 3건 및 DM 후속 응대 2건 기록",
            crmBadge: "리드 표 동기화 완료",
          },
        },
        seedance: {
          sectionTitle: "Seedance로 이커머스 이미지·영상을 일괄 생성하고 재사용",
          sectionSubtitle: "AI가 상품 포인트로 프롬프트를 작성해 Seedance에서 후보 3안을 생성하고, 사용자의 검수를 거쳐 스토어에 업로드하는 전 과정을 워크플로로 저장해 재사용합니다.",
          tabLabel: "03 Seedance 대량 생성",
          steps: [
            { title: "Seedance 생성·검수·업로드", description: "" },
            { title: "재사용 워크플로로 저장", description: "" },
            { title: "재사용: AI 프롬프트 + 사람 검수", description: "" },
          ],
          prompts: [
            "Harbor 500ml 세라믹 머그의 이커머스 셀링 포인트로 프롬프트를 작성해 Seedance에서 후보 3안을 생성하고, 내가 검수해 고른 이미지를 Amazon 갤러리에 올려 줘.",
            "방금 진행한 ‘AI 프롬프트 작성 → Seedance 일괄 생성 → 사용자 검수 확인 → 이커머스 업로드’ 전체 절차를 재사용 워크플로와 스킬로 저장해 줘.",
            "저장한 Seedance 워크플로를 신상품 ‘Harbor 750ml 보온병’에 재사용해 줘. AI가 새 프롬프트를 작성해 일괄 생성하고 내 확인을 거친 뒤 스토어에 올려 줘.",
          ],
          profile: {
            store: "크리에이티브 세션 · Seedance2.5",
            account: "studio•••@harbor.com",
            regionIp: "CN · 전용 제작 환경",
            fingerprint: "Chrome 143 · macOS 15",
            badge: "로그인 유지",
          },
          generate: {
            url: "seedance.volcengine.com/studio/generate",
            studioName: "Dreamina AI · Seedance2.5",
            modelBadge: "Seedance2.5 Pro · 4:5 이커머스",
            modeTabs: ["상품 이미지 생성", "이미지→영상"],
            taskTitle: "프롬프트 작성 및 Seedance 생성",
            taskSteps: [
              "상품 소구점으로 이미지 프롬프트 작성",
              "Seedance를 구동해 후보 3안 생성",
              "일시 정지 후 사용자 검수·선택 대기",
              "승인된 이미지를 Amazon 관리자에 업로드",
            ],
            running: "Seedance에서 후보 3안을 생성하는 중",
            done: "사용자 검수 2안 통과 · Amazon 업로드 완료",
            digestLeft: "후보 3안 생성 · 2안 검수 통과",
            digestRight: "Amazon 업로드 완료",
            promptLabel: "AI가 작성한 이커머스 프롬프트",
            aiPrompt: "아침 햇살이 비치는 북유럽 오크 테이블 위 Harbor 500ml 매트 화이트 세라믹 머그, 부드러운 유약 질감과 커피 김 클로즈업, 고전환 이커머스 대표 이미지, 8K 스튜디오",
            candidates: [
              {
                label: "시안 01 · 아침 오크 테이블",
                kind: "IMAGE · 4:5",
                image: "/demo/mug-lifestyle.webp",
                approved: true,
                approvedTag: "검수 통과 · 대표 1",
                rejectedTag: "제외",
              },
              {
                label: "시안 02 · 화이트 스튜디오",
                kind: "IMAGE · 1:1",
                image: "/demo/mug-packshot.webp",
                approved: true,
                approvedTag: "검수 통과 · 대표 2",
                rejectedTag: "제외",
              },
              {
                label: "시안 03 · 커피 스팀 5초 영상",
                kind: "VIDEO · 5s",
                image: "/demo/mug-steam.webp",
                approved: false,
                approvedTag: "검수 통과",
                rejectedTag: "보류",
              },
            ],
            reviewTitle: "사용자 검수 확인 · 2안 채택 완료",
            reviewAction: "확정 후 Amazon에 업로드",
            uploadedToast: "검수 통과한 2안을 Amazon Seller Central 갤러리에 업로드했습니다",
          },
          save: {
            headerEyebrow: "자동화 / WORKFLOW BUILDER",
            workflowName: "Seedance 이커머스 비주얼 워크플로",
            generating: "생성·업로드 흐름 패키징 중",
            testing: "사용자 검수 게이트 및 업로드 검증 중",
            saved: "검증 완료 · 워크플로 저장됨",
            planLabel: "워크플로 패키징 단계",
            plan: [
              { title: "AI 동적 프롬프트 노드 유지", note: "신상품마다 AI가 셀링 포인트로 새 프롬프트 작성" },
              { title: "Seedance 일괄 생성 스크립트화", note: "후보 3안 생성의 반복 클릭을 안정적으로 실행" },
              { title: "‘사용자 결과 검수’ 승인 단계 연결", note: "생성 완료 시 자동 멈춤으로 품질을 직접 확인" },
              { title: "재사용 스킬 패키지 저장", note: "seedance-visuals.js와 skill.md 저장" },
            ],
            businessAdvice: "역할 분담: 프롬프트 작성은 AI가, 비주얼 품질 판단은 사람이, 반복 생성과 스토어 업로드는 WebCross가 맡습니다.",
            files: ["seedance-ecom.workflow.ts", "seedance-visuals.js", "skill.md"],
            script: [
              'import { WebCross } from "@webcross/sdk";',
              'export async function run(productBrief, targetStore) {',
              '  const prompts = await WebCross.ai.writePrompts(productBrief);',
              '  const studio = await WebCross.open("seedance.volcengine.com");',
              '  const candidates = await studio.generateBatch(prompts, { count: 3 });',
              '  const approved = await WebCross.human.confirmAssets(candidates);',
              '  const seller = await WebCross.useProfile(targetStore);',
              '  await seller.uploadProductGallery(productBrief.sku, approved);',
              '}',
              'export const skill = WebCross.toSkill("seedance-ecom-visuals");',
            ],
            deliveryEyebrow: "저장 완료 · AI 프롬프트 + 사람 검수 포함",
            deliveryCaption: "AI 프롬프트 작성 · 사람 검수 · 스토어 자동 업로드",
          },
          reuse: {
            url: "seedance.volcengine.com/studio/generate",
            studioName: "Dreamina AI · Seedance2.5 · 재사용 실행",
            skill: "seedance-ecom-visuals",
            script: "seedance-visuals.js",
            runTitle: "자동화 / 신상품 비주얼 대량 제작",
            enterHint: "Enter 키로 워크플로 재사용",
            running: "AI가 보온병 프롬프트를 작성해 Seedance에서 생성 중",
            complete: "2안 검수 확정 · Amazon 업로드 완료",
            logLines: [
              "$ webcross run seedance-visuals.js --sku=HRB-BOTTLE-750",
              "› AI 작성: 보온병 포인트 기반 새 프롬프트 3종 생성",
              "› 검수 게이트: 후보 3안 완성, 사용자 최종 확인 대기",
            ],
            steps: [
              "Seedance 비주얼 워크플로 불러오기",
              "AI가 신상품용 프롬프트 3종 작성",
              "일괄 생성 후 사람 검수 단계에서 대기",
              "승인된 이미지를 이커머스 백엔드에 업로드",
            ],
            flowBadges: ["AI 프롬프트", "Seedance 3안", "사람 효과 검수", "스토어 업로드"],
            aiPromptLabel: "AI 자동 작성 프롬프트 · HRB-BOTTLE-750",
            aiPrompt: "미니멀 트래버틴 받침대와 야외 자연광, Harbor 750ml 매트 세이지 보온병, 부드러운 나뭇잎 그림자와 감성 보케, 프리미엄 이커머스 대표컷",
            humanGateWaiting: "일시 정지 · 생성된 이미지 효과를 확인해 주세요",
            humanGateApproved: "사용자 2안 확정 · Amazon 자동 업로드 완료",
            candidates: [
              {
                label: "시안 01 · 트래버틴 스튜디오",
                kind: "IMAGE · 4:5",
                image: "/demo/bottle-studio.webp",
                approved: true,
                approvedTag: "확정 · 대표 1",
                rejectedTag: "제외",
              },
              {
                label: "시안 02 · 야외 햇살 연출컷",
                kind: "IMAGE · 4:5",
                image: "/demo/bottle-outdoor.webp",
                approved: true,
                approvedTag: "확정 · 연출컷",
                rejectedTag: "제외",
              },
              {
                label: "시안 03 · 화이트 팩샷",
                kind: "VIDEO · 5s",
                image: "/demo/bottle-packshot.webp",
                approved: false,
                approvedTag: "확정",
                rejectedTag: "미선택",
              },
            ],
            resultTitle: "HRB-BOTTLE-750 · 2안 업로드 완료",
            resultNote: "AI 프롬프트 + 사람 검수 + 자동 업로드 전 과정 완료",
            uploadSummary: "Amazon 스토어 상품 갤러리에 직접 업로드 · HRB-BOTTLE-750",
          },
        },
        publish: {
          sectionTitleAccent: "Omnichannel",
          sectionTitle: "완성된 소재 하나로 5대 소셜 채널에 자동 작성·발행",
          sectionSubtitle: "검수된 상품 이미지와 영상을 바탕으로 AI가 플랫폼별 제목·본문·해시태그를 작성하고 Facebook, X, Instagram, Threads, Pinterest에 자동 발행한 뒤 다음 신상품에도 재사용합니다.",
          moreCasesLabel: "더 많은 활용 사례 보기",
          tabLabel: "5대 소셜 자동 발행",
          steps: [
            { title: "AI가 5개 채널 발행 완주", description: "채널별 맞춤 제목·본문·해시태그 생성 및 게시" },
            { title: "재사용 워크플로 구축", description: "5개 독립 계정 세션과 배포 규칙을 스킬로 저장" },
            { title: "다음 신상품 작업 재사용", description: "신상품 비주얼만 넣으면 5개 채널 동시 론칭" },
          ],
          prompts: [
            "검수 완료된 Harbor 500ml 세라믹 머그 이미지와 짧은 영상을 사용해 Facebook, X, Instagram, Threads, Pinterest용 제목·본문·해시태그를 작성하고 자동 발행해 줘.",
            "방금 완주한 5개 채널 맞춤 카피 작성 및 동시 발행 흐름을 각 소셜 계정의 독립 환경을 유지한 워크플로로 저장해 줘.",
            "저장된 소셜 배포 워크플로를 신상품 'Harbor 750ml 보온병' 소재에 재사용해 5개 채널 문안을 새로 쓰고 동시 발행해 줘.",
          ],
          run: {
            assetLabel: "검수 완료 소재 · Seedance 연동",
            assetTitle: "Harbor 500ml 세라믹 머그 · 이미지 2장 + 영상 1편",
            assetMeta: "4:5 연출컷 · 1:1 팩샷 · 5초 스팀 릴스",
            assetImage: "/demo/mug-lifestyle.webp",
            aiStatusWriting: "AI가 5개 소셜 채널에 맞춘 제목·본문·해시태그를 작성 중입니다...",
            aiStatusDone: "5개 소셜 채널 모두 맞춤 카피 작성 및 발행 완료",
            posts: [
              {
                platform: "facebook",
                name: "Facebook",
                handle: "Harbor Goods Official",
                formatTag: "공식 페이지 · 스토어 링크",
                headline: "아침 첫 커피를 380g 매트 스톤화이트 세라믹에 담다",
                body: "Harbor 500ml 머그가 가을 시즌 재입고되었습니다. 식기세척기 지원, 기프트 박스 포함, 미국/영국 창고 출고.",
                hashtags: "#HarborGoods #HomeCoffee #CeramicMug",
                publishedMetric: "페이지 게시 완료 · 스토어 링크 연결",
              },
              {
                platform: "x",
                name: "X",
                handle: "@harborgoods",
                formatTag: "임팩트 단문 · 4:5 사진",
                headline: "하루 열 번 손이 가는 데스크 머그의 기준.",
                body: "500ml 매트 세라믹 머그가 US/UK 창고에 동시 재입고되었습니다. 구매 링크는 첫 답글에.",
                hashtags: "#DeskSetup #MinimalHome #CoffeeTime",
                publishedMetric: "게시 완료 · 답글 링크 자동 등록",
              },
              {
                platform: "instagram",
                name: "Instagram",
                handle: "@harbor.studio",
                formatTag: "캐러셀 + 5초 릴스",
                headline: "Morning light meets matte stone-white.",
                body: "오크 데스크의 아침 햇살과 커피 스팀 클로즈업. 프로필 링크에서 가을 컬렉션을 만나보세요.",
                hashtags: "#MinimalLiving #CoffeeAesthetic #CeramicDesign #HarborStudio",
                publishedMetric: "피드 + 릴스 동시 발행",
              },
              {
                platform: "threads",
                name: "Threads",
                handle: "@harbor.studio",
                formatTag: "대화형 질문 포스트",
                headline: "책상 위에서 매일 제일 오래 쓰는 머그컵은 어떤 건가요?",
                body: "Harbor 500ml 매트 화이트 머그 재입고 끝냈어요. 책상에 올려두기만 해도 분위기가 정리되는 느낌.",
                hashtags: "#데스크테리어 #홈카페 #HarborStudio",
                publishedMetric: "발행 완료 · 댓글 감지 연동",
              },
              {
                platform: "pinterest",
                name: "Pinterest",
                handle: "Harbor Home Boards",
                formatTag: "쇼핑 SEO 핀",
                headline: "Nordic Matte Stone-White Ceramic Coffee Mug 500ml",
                body: "미니멀 홈카페 데스크 스타일링과 도자기 선물 아이디어 — 상품 상세 페이지 직접 연결.",
                hashtags: "#KitchenAesthetic #CeramicMug #NordicHome #GiftIdeas",
                publishedMetric: "Autumn Tableware 보드에 저장",
              },
            ],
          },
          save: {
            headerEyebrow: "자동화 / WORKFLOW BUILDER",
            workflowName: "omnichannel-social-publish",
            generating: "5개 채널 맞춤 카피·발행 템플릿 추상화 중",
            testing: "소셜별 독립 로그인 세션과 게시 권한 검증 중",
            saved: "멀티 소셜 자동 발행 Skill 저장 완료",
            planLabel: "재사용 가능한 5대 소셜 배포 파이프라인",
            plan: [
              { title: "검수된 비주얼 소재 자동 입력", note: "플랫폼별 비율에 맞춰 이미지·영상 자동 구성" },
              { title: "AI 채널별 제목·본문·태그 작성", note: "FB / X / IG / Threads / Pinterest 톤앤매너 분리" },
              { title: "5개 독립 계정 환경 바인딩", note: "쿠키·핑거프린트·IP를 채널별로 완전 격리" },
              { title: "재사용 배포 Skill 내보내기", note: "다음 신상품 소재만 바꿔 즉시 5개 채널 동시 론칭" },
            ],
            businessAdvice: "AI가 플랫폼마다 어조와 해시태그를 다르게 써 주어 동일 문구 복붙으로 인한 노출 제한을 방지합니다.",
            files: ["omnichannel.ts", "social-publish.js", "skill.md"],
            script: [
              "export async function run(mediaAssets, brief) {",
              "  const platforms = ['facebook', 'x', 'instagram', 'threads', 'pinterest'];",
              "  const copies = await WebCross.ai.adaptCopy(brief, platforms);",
              "  await Promise.all(platforms.map(async (site) => {",
              "    const env = await WebCross.useProfile(`brand-${site}`);",
              "    await env.publishPost({ media: mediaAssets, ...copies[site] });",
              "  }));",
              "}",
              "export const skill = WebCross.toSkill('omnichannel-social-publish');",
            ],
            deliveryEyebrow: "SKILL DELIVERED",
            deliveryCaption: "스킬 라이브러리에 저장됨 · 다음 신상품에 바로 재사용",
          },
          reuse: {
            skill: "omnichannel-social-publish",
            script: "social-publish.js",
            assetLabel: "신상품 재사용 · HRB-BOTTLE-750",
            assetTitle: "Harbor 750ml 세이지그린 보온병 · 검수 완료 2장",
            assetMeta: "신상품 소재 자동 교체 · 5개 독립 소셜 환경 재사용",
            assetImage: "/demo/bottle-outdoor.webp",
            aiStatusRunning: "AI가 신상품 보온병용 5개 채널 문안을 새로 작성하고 병렬 발행 중...",
            aiStatusDone: "신상품 5대 소셜 채널 동시 론칭 완료 · 수동 복붙 0회",
            posts: [
              {
                platform: "facebook",
                name: "Facebook",
                handle: "Harbor Goods Official",
                formatTag: "신상품 론칭 포스트",
                headline: "24시간 보냉, 매트 세이지그린을 모든 외출에",
                body: "Harbor 750ml 진공 보온병 출시! 누수 방지 루프 캡과 차분한 매트 코팅, £50 이상 영국 무료 배송.",
                hashtags: "#HarborOutdoor #InsulatedBottle #NewDrop",
                publishedMetric: "게시 완료 · 전환 추적 활성화",
              },
              {
                platform: "x",
                name: "X",
                handle: "@harborgoods",
                formatTag: "신상품 드롭 알림",
                headline: "Harbor 750ml 세이지그린 보온병이 출시됐습니다.",
                body: "스튜디오 & 야외 비주얼 검수 완료 후 미국·영국 스토어에 동시 오픈했습니다.",
                hashtags: "#EDC #OutdoorGear #Harbor750",
                publishedMetric: "발행 완료 · 상품 카드 연동",
              },
              {
                platform: "instagram",
                name: "Instagram",
                handle: "@harbor.studio",
                formatTag: "4:5 아웃도어 캐러셀",
                headline: "Slate-sage steel, built for sunlit trails.",
                body: "조용한 작업 책상부터 주말 트레일까지 하루 종일 함께하는 750ml 매트 보온병.",
                hashtags: "#SageGreen #EverydayCarry #HarborStudio #OutdoorStyle",
                publishedMetric: "피드 발행 · 상품 태그 자동 연결",
              },
              {
                platform: "threads",
                name: "Threads",
                handle: "@harbor.studio",
                formatTag: "커뮤니티 질문 포스트",
                headline: "데일리 텀블러는 500ml 컴팩트 vs 750ml 대용량 어느 쪽?",
                body: "새로 나온 750ml 세이지그린 보온병을 공개했어요. 햇빛 아래 매트 질감이 정말 깔끔합니다.",
                hashtags: "#데일리보틀 #미니멀디자인 #HarborGoods",
                publishedMetric: "발행 완료 · 댓글 모니터링 연동",
              },
              {
                platform: "pinterest",
                name: "Pinterest",
                handle: "Harbor Home Boards",
                formatTag: "쇼핑 핀",
                headline: "Matte Slate-Sage 750ml Insulated Travel Bottle",
                body: "아웃도어 피크닉과 미니멀 워크스페이스에 어울리는 스테인리스 보온병 스타일링.",
                hashtags: "#TravelBottle #MinimalAesthetic #OutdoorEssentials",
                publishedMetric: "Outdoor Lifestyle 보드에 등록",
              },
            ],
            summaryTitle: "신상품 5대 소셜 채널 동시 발행 완료",
            summaryNote: "소재 하나로 5개 채널 맞춤 제목·본문·해시태그를 생성해 로그인 전환 없이 자동 배포",
          },
        },
      },
    },
  },
  background: {
    title: "기기 한 대로 100개 이상의 계정을 안전하게 관리",
    description: "WebCross는 계정마다 쓰던 핑거프린트와 프록시, 로그인 상태를 그대로 유지합니다. 다시 로그인하지 않고도 여러 계정에 작업을 나눠 맡기고 결과를 따로 확인할 수 있습니다.",
    ordinaryTitle: "AI 에이전트 + 일반 브라우저",
    ordinaryItems: ["현재 브라우저의 페이지와 상태 사용", "현재 계정으로 작업 실행", "계정 전환 시 상태 다시 확인", "현재 작업 결과 반환"],
    webcrossTitle: "WebCross AI Agent",
    ordinaryScope: "현재 세션 · 단일 계정",
    webcrossScope: "독립 환경 · 여러 계정",
    comparisonRows: [
      { ordinary: "현재 세션의 브라우저 환경만 사용", webcross: "계정별 기존 독립 환경 사용" },
      { ordinary: "계정 전환마다 설정 변경 및 로그인 확인", webcross: "핑거프린트, 프록시, 로그인 상태 유지" },
      { ordinary: "여러 계정의 작업을 개별 할당", webcross: "계정별 작업 일괄 할당" },
      { ordinary: "현재 계정의 진행 상황과 결과만 확인", webcross: "계정별 진행 상황과 결과 기록" },
    ],
    accounts: [{ name: "미국 스토어 · 계정 A", task: "행사 가격과 재고 확인", status: "실행 중" }, { name: "영국 스토어 · 계정 B", task: "쿠폰 상태 재확인", status: "완료" }, { name: "소셜 미디어 · 계정 C", task: "게시물과 댓글 정리", status: "실행 대기" }],
    stage: {
      ordinaryChrome: "현재 브라우저 · 단일 세션",
      ordinaryBadge: "단일 계정 고정",
      ordinaryInterruptTitle: "계정 B로 전환 시 추가 인증 요청",
      ordinaryInterruptNote: "쿠키가 공유되어 로그아웃 및 2단계 인증 필요",
      ordinaryQueueLabel: "나머지 계정 대기열 정체",
      ordinaryBlockedBadge: "대기 중",
      ordinarySingleOnly: "현재 세션 결과만 반환",
      webcrossPoolBadge: "100+ 독립 환경 풀",
      webcrossDispatchLabel: "병렬 작업 분배",
      webcrossSyncedBadge: "상태 독립 유지",
      beatCaptions: [
        "계정별 독립 컨테이너 준비",
        "재로그인 없이 핑거프린트·IP 유지",
        "여러 계정 작업 동시 실행",
        "계정별 진행 및 결과 개별 기록",
      ],
      profiles: [
        {
          name: "미국 스토어 · A",
          account: "ops•••@harbor.com",
          regionIp: "US · 34.212.•••.128",
          fingerprint: "macOS 15",
          task: "상품 등록 및 접수 기록",
          result: "완료 #AMZ-8421",
        },
        {
          name: "영국 스토어 · B",
          account: "uk•••@harbor.com",
          regionIp: "UK · 51.140.•••.42",
          fingerprint: "Win 11",
          task: "SKU 3건 일괄 등록",
          result: "제출 완료 3/3",
        },
        {
          name: "브랜드 SNS · C",
          account: "@harbor.studio",
          regionIp: "US · 104.28.•••.19",
          fingerprint: "macOS 15",
          task: "댓글 문의 및 DM 응대",
          result: "문의 3 · DM 2",
        },
      ],
    },
  },
  cases: {
    title: "매일 브라우저에서 하는 일부터 시작하세요",
    description: "각 사례에서 어떤 자료를 넣고 어떤 작업이 실행되며 어떤 결과를 받는지 확인하세요.",
    items: [
      { tab: "상품 등록", title: "상품 자료부터 플랫폼의 등록 응답까지", description: "AI가 상품 정보를 입력하고 이미지를 업로드해 플랫폼 응답을 기록합니다. 자주 쓰는 절차는 다음 상품에도 재사용할 수 있습니다.", input: "상품 자료, 이미지, 판매자 계정, 대상 사이트", action: "제목과 규격을 입력하고 이미지를 올린 뒤 제출 응답 확인", output: "제출 기록, 플랫폼 상태, 처리할 항목", visualTitle: "Amazon Seller Central · 제출 기록", rows: [{ label: "상품 항목", value: "제목 / 규격 / 이미지", state: "입력 완료" }, { label: "플랫폼 응답", value: "접수 완료 · 처리 중", state: "검토 대기" }, { label: "구매 화면 표시", value: "상품 페이지를 별도로 열어 확인", state: "확인 대기" }] },
      { tab: "행사 및 쿠폰 점검", title: "행사 시작 후 가격과 재고 차이를 빠르게 발견", description: "플랫폼 간 동일 SKU를 대조하고 승인된 계획에 따라 쿠폰을 설정한 뒤 변경 결과를 다시 확인합니다.", input: "SKU 매핑, 행사 가격, 재고 기준, 쿠폰 규칙", action: "스토어별로 대조하고 승인된 쿠폰 설정과 변경을 기록", output: "차이 목록, 쿠폰 변경 기록, 재확인 상태", visualTitle: "행사 점검 · 차이와 재확인", rows: [{ label: "스토어 A", value: "$29 · 재고 12 · 쿠폰 적용 중", state: "일치" }, { label: "스토어 B", value: "$32 · 재고 8 · 쿠폰 적용 예정", state: "차이 있음" }, { label: "다음 조치", value: "승인된 계획대로 조정하고 다시 확인", state: "처리 대기" }] },
      { tab: "경쟁 계정 게시물과 댓글 분석", title: "경쟁 계정의 게시물과 댓글에 달린 질문을 파악", description: "지정 기간의 게시물과 접근 가능한 댓글을 수집하고 주제, 질문, 콘텐츠 기회를 출처와 함께 정리합니다.", input: "경쟁 계정, 기간, 언어, 분석 질문", action: "게시물과 실제로 표시되는 댓글을 읽고 출처와 주제를 정리", output: "출처 목록, 토론 주제, 콘텐츠 제안과 조사 범위", visualTitle: "경쟁 분석 · 최근 7일", rows: [{ label: "최근 게시물", value: "원본 게시물 링크와 게시 날짜", state: "보관 완료" }, { label: "댓글 질문", value: "실제로 표시된 댓글 표본", state: "정리 완료" }, { label: "콘텐츠 제안", value: "관련 관찰 내용과 표본 범위", state: "출처 확인 가능" }] },
    ],
  },
  environment: {
    title: "쓰던 에이전트 그대로, 브라우저 환경은 계정별로",
    description: "익숙한 작업 방식 그대로 계정마다 독립 세션, 지역별 IP, 브라우저 핑거프린트를 사용할 수 있습니다.",
    agentsTitle: "평소 쓰는 에이전트 연결",
    agentsText: "지원되는 스킬, CLI, MCP를 통해 평소 쓰는 에이전트로 브라우저를 제어할 수 있습니다. WebCross AI에 직접 작업을 맡겨도 됩니다.",
    agents: ["Claude Code", "Codex", "WebCross AI", "스킬 / CLI / MCP"],
    accountsTitle: "계정마다 별도 세션 사용",
    accountsText: "스토어 A와 B는 서로 다른 IP와 브라우저 핑거프린트를 사용하며 계정 간에 공유하지 않습니다.",
    accountLabels: { login: "로그인한 계정", session: "현재 세션", network: "프록시 출구", fingerprint: "브라우저 핑거프린트" },
    accounts: [
      { name: "스토어 A", account: "스토어 A · ops•••@brand.com", session: "인스턴스 A", region: "미국 · 가정용 회선 프록시", ip: "34.212.•••.128", fingerprint: "Chrome 143 · macOS 15" },
      { name: "스토어 B", account: "스토어 B · uk•••@brand.com", session: "인스턴스 B", region: "영국 · 가정용 회선 프록시", ip: "51.140.•••.42", fingerprint: "Chrome 143 · Windows 11" },
    ],
    localNotice: "WebCross는 사용자의 데이터에 접근하지 않습니다",
    localTitle: "브라우저 데이터는 내 기기에 저장",
    localLines: [
      "브라우저 세션은 사용하는 컴퓨터에만 저장됩니다",
      "페이지를 읽거나 브라우저를 조작할 때마다 사용자의 승인이 필요합니다",
    ],
    localFlow: {
      task: "사용자 작업",
      taskMeta: "한 문장으로 요청",
      harness: "Harness",
      harnessMeta: "WebCross 실행 계층",
      gate: "승인 필요",
      gateMeta: "확인 후 계속",
      browser: "Chromium",
      browserMeta: "로컬 브라우저",
      sites: ["shop.example", "tickets.example", "socialmedia.example"],
      sitesLabel: "대상 사이트",
    },
  },
  marketplace: {
    eyebrow: "COMING SOON · SKILL MARKET",
    title: "스킬 마켓플레이스",
    description: "마켓이 열리면 상품 등록, SNS 관리, 자료 수집 등 100가지 이상의 웹 업무에 맞는 스킬을 골라 다운로드할 수 있습니다.",
    comingSoon: "공개 예정",
    sidebarTitle: "사이트 분류",
    searchPlaceholder: "스킬, 스크립트 또는 사이트 검색",
    creatorAction: "스킬 또는 스크립트 제출",
    creatorTitle: "스킬 제작자 사전 모집",
    creatorText: "마켓이 열리면 직접 만든 스킬을 올려 다른 사용자와 공유할 수 있습니다.",
    footerNote: "첫 스킬과 스크립트를 준비하고 있습니다. 공개 일정은 공식 안내에서 확인하세요.",
    categories: [
      { id: "amazon", name: "Amazon", cards: [
        {
          title: "상품 가격·재고 점검", description: "가격, 재고, 행사 상태를 일괄 확인해 시각이 포함된 변경 내역표를 만듭니다", kind: "script",
        },
        {
          title: "경쟁 상품의 낮은 평점 분석", description: "공개된 부정적 리뷰에서 제품 결함, 배송, 고객 지원 문제를 분류합니다", kind: "skill",
        },
        {
          title: "상품 등록 전체 과정", description: "상품 자료부터 제목, 규격, 이미지, 플랫폼 응답까지 등록 과정을 기록합니다", kind: "skill",
        },
        {
          title: "프로모션 표시 일치 여부 확인", description: "행사 가격, 쿠폰, 구매 화면 표시를 대조하고 이상 항목과 출처를 기록합니다", kind: "script",
        },
      ] },
      { id: "tiktok-shop", name: "TikTok Shop", cards: [
        {
          title: "상품·가격 수집", description: "대상 스토어의 상품, 가격, 행사 정보를 비교 목록으로 만듭니다", kind: "skill",
        },
        {
          title: "쇼핑 영상 업로드", description: "기기의 쇼핑 영상을 올리고 상품을 연결한 뒤 게시 상태와 응답을 기록합니다", kind: "script",
        },
        {
          title: "댓글과 구매 후 문제 분석", description: "공개 댓글과 구매 후 문의 키워드를 모아 자주 나오는 문제와 개선 기회를 찾습니다", kind: "skill",
        },
        {
          title: "스토어 정기 점검", description: "상품 등록, 재고, 행사 상태를 정기 점검해 이상 내역을 보고서로 정리합니다", kind: "script",
        },
      ] },
      { id: "airbnb", name: "Airbnb", cards: [
        {
          title: "숙소 요금과 예약 가능 일정", description: "공개 숙소 요금, 예약 가능 날짜와 기본 정보를 표로 내보냅니다", kind: "script",
        },
        {
          title: "경쟁 숙소 비교", description: "같은 지역 숙소의 요금, 평점, 시설을 비교해 재사용할 수 있는 조사표를 만듭니다", kind: "skill",
        },
        {
          title: "지역별 검색 결과 수집", description: "지역과 날짜로 검색 결과를 읽고 숙소 링크와 주요 항목을 기록합니다", kind: "skill",
        },
        {
          title: "리뷰에서 시설 정보 추출", description: "공개 리뷰에서 시설에 대한 의견과 이용 중 겪은 문제를 정리합니다", kind: "script",
        },
      ] },
      { id: "youtube", name: "YouTube", cards: [
        {
          title: "채널 업데이트와 영상 선별", description: "새 영상을 추적하고 게시일과 주제로 주목할 영상을 고릅니다", kind: "script",
        },
        {
          title: "자막과 요약 내보내기", description: "공개 자막이나 전사본을 읽고 요약과 출처 링크를 정리합니다", kind: "skill",
        },
        {
          title: "댓글 의견 분류", description: "관련 댓글을 모아 시청자 의견, 쟁점과 다음 콘텐츠 기회를 찾습니다", kind: "skill",
        },
        {
          title: "경쟁 채널의 콘텐츠 주제 분석", description: "경쟁 채널의 최근 영상 성과와 제목 패턴을 모아 기획 참고 자료를 만듭니다", kind: "script",
        },
      ] },
      { id: "reddit", name: "Reddit", cards: [
        {
          title: "서브레딧 주제 추적", description: "키워드와 서브레딧으로 게시물을 선별하고 반응, 게시 시각, 링크를 기록합니다", kind: "script",
        },
        {
          title: "추천 댓글과 쟁점", description: "공개 댓글에서 추천이 많은 의견, 반대 의견과 핵심 쟁점을 정리합니다", kind: "skill",
        },
        {
          title: "브랜드와 상품 언급 추적", description: "브랜드명과 상품명 언급을 추적해 반응과 문제 유형을 분류합니다", kind: "skill",
        },
        {
          title: "게시물과 댓글 출처 내보내기", description: "게시물, 댓글과 고유 링크를 다시 확인할 수 있는 출처 표로 만듭니다", kind: "script",
        },
      ] },
      { id: "x", name: "X", cards: [
        {
          title: "키워드와 화제 추적", description: "키워드, 화제와 계정 활동을 추적해 관련 게시물을 시간순으로 정리합니다", kind: "script",
        },
        {
          title: "게시물과 답글 수집", description: "공개 게시물과 보이는 답글을 읽어 주요 의견과 확산 단서를 정리합니다", kind: "skill",
        },
        {
          title: "트렌드와 반응 요약", description: "인기 주제와 반응 변화를 정리하고 대표 게시물을 근거로 남깁니다", kind: "script",
        },
        {
          title: "경쟁 계정 활동 조사", description: "경쟁 계정의 최근 게시물, 반응, 콘텐츠 방향을 조사 메모로 정리합니다", kind: "skill",
        },
      ] },
      { id: "whatsapp", name: "WhatsApp", cards: [
        {
          title: "그룹 메시지와 할 일 정리", description: "그룹 대화에서 할 일, 일정, 담당자를 뽑아 목록으로 정리합니다", kind: "skill",
        },
        {
          title: "고객 문의 분류", description: "고객 메시지를 주제별로 분류해 자주 묻는 질문과 대응안을 정리합니다", kind: "script",
        },
        {
          title: "대화 요약과 후속 조치", description: "대화의 결론, 미완료 항목과 다음 후속 조치를 정리합니다", kind: "skill",
        },
        {
          title: "메시지 일괄 내보내기", description: "승인된 범위에서 검색 가능한 메시지 기록을 내보냅니다", kind: "script",
        },
      ] },
      { id: "facebook", name: "Facebook", cards: [
        {
          title: "페이지 게시물과 반응 수집", description: "공개 페이지의 게시물, 반응 데이터와 게시 시점을 수집합니다", kind: "script",
        },
        {
          title: "광고 소재 조사", description: "공개 광고 소재와 랜딩 페이지 단서를 정리하고 출처를 기록합니다", kind: "skill",
        },
        {
          title: "그룹 토론 주제 분석", description: "공개 그룹 대화에서 인기 질문과 사용자 요구를 요약합니다", kind: "skill",
        },
        {
          title: "댓글에서 잠재 수요 파악", description: "공개 댓글에서 구매 의향, 질문과 연락처 단서를 정리합니다", kind: "script",
        },
      ] },
      { id: "instagram", name: "Instagram", cards: [
        {
          title: "프로필 데이터 수집", description: "공개 프로필, 게시물과 반응 데이터를 수집합니다", kind: "script",
        },
        {
          title: "게시물과 댓글 분석", description: "콘텐츠 주제, 댓글 반응과 참고할 만한 표현을 정리합니다", kind: "skill",
        },
        {
          title: "경쟁 콘텐츠 주제 조사", description: "경쟁 계정의 최근 주제와 반응을 비교해 콘텐츠 기회를 찾습니다", kind: "skill",
        },
        {
          title: "크리에이터 협업 후보", description: "분야와 반응의 질로 공개 크리에이터 계정을 선별해 협업 후보를 정리합니다", kind: "script",
        },
      ] },
      { id: "linkedin", name: "LinkedIn", cards: [
        {
          title: "채용 공고 수집", description: "키워드와 근무 지역으로 공개 채용 공고를 찾아 게시 시각과 링크를 기록합니다", kind: "script",
        },
        {
          title: "지원서 자동 작성", description: "조건에 맞는 공고를 선별해 지원서를 채웁니다. 제출 전에 확인할 수 있습니다", kind: "skill",
        },
        {
          title: "업계 동향 추적", description: "업계 계정과 주제를 추적해 주목할 의견을 정리합니다", kind: "skill",
        },
        {
          title: "채용 절차 후속 작업", description: "후보자 상태와 할 일을 정리하고 단계마다 다음 조치를 알려 줍니다", kind: "script",
        },
      ] },
      { id: "zillow", name: "Zillow", cards: [
        {
          title: "매물 목록과 가격 수집", description: "공개 매물의 가격, 면적, 침실 수와 링크를 표로 내보냅니다", kind: "script",
        },
        {
          title: "지역 부동산 시장 비교", description: "같은 지역 매물의 등록 가격과 특징을 비교해 시장 동향을 정리합니다", kind: "skill",
        },
        {
          title: "매물 세부 정보 추출", description: "지정한 매물의 시설, 세금과 비용, 가격 이력을 수집합니다", kind: "skill",
        },
        {
          title: "임대료와 과거 가격 추적", description: "임대료와 등록 가격 변화를 정기적으로 기록해 시간순으로 저장합니다", kind: "script",
        },
      ] },
      { id: "google-bing-serp", name: "Google & Bing SERP", cards: [
        {
          title: "검색 결과와 순위 수집", description: "공개 검색 결과의 순위, 제목과 링크를 기록합니다", kind: "script",
        },
        {
          title: "브랜드 검색 노출 추적", description: "브랜드 키워드의 검색 노출과 결과 변화를 추적합니다", kind: "skill",
        },
        {
          title: "경쟁사 광고 노출 조사", description: "공개 광고 위치와 랜딩 페이지 단서를 기록하고 검색 조건을 남깁니다", kind: "script",
        },
        {
          title: "롱테일 키워드 발굴", description: "검색 결과와 관련어에서 유망한 롱테일 키워드를 찾습니다", kind: "skill",
        },
      ] },
    ],
  },
  comparison: {
    dimension: "비교 기능",
    supported: "지원",
    unsupported: "미지원",
    title: "브라우저 자동화 도구 비교",
    description: "쓰는 에이전트와 연동되는지, 여러 계정을 함께 관리할 수 있는지 살펴보세요.",
    promo: "WebCross에 반복 업무를 맡겨 매일 들이는 시간을 줄이세요.",
    note: "방식별 참고 비교입니다. 기능은 제품 버전, 설정, 연결 방식에 따라 다릅니다. 토큰 사용량과 소요 시간은 동일한 조건에서 측정하지 않았습니다.",
    columns: [
      { name: "브라우저 확장 프로그램", meta: "Claude / Codex in Chrome" },
      { name: "내장 브라우저", meta: "Claude / ChatGPT built-in" },
      { name: "클라우드 브라우저", meta: "Browserbase / Browser Use" },
      { name: "Browser CLI", meta: "playwright / chrome devtools mcp" },
      { name: "RPA", meta: "UiPath" },
    ],
    dimensions: [
      {
        feature: "tokens",
        label: "토큰 사용량",
        webcross: { value: "고정 단계 재실행 시 0", note: "처음 페이지를 탐색하거나 재실행 중 AI의 판단이 필요하면 모델 호출에 따라 토큰이 사용됩니다.", tone: "good" },
        values: [
          { value: "많음", note: "단계마다 페이지를 다시 읽음", tone: "bad" },
          { value: "많음", note: "플랫폼의 컨텍스트 과금에 따름", tone: "bad" },
          { value: "보통", note: "작업과 에이전트 기준으로 과금", tone: "mid" },
          { value: "많음", note: "컨텍스트를 직접 관리해야 하며 대체로 사용량이 많음", tone: "bad" },
          { value: "없음", note: "대규모 언어 모델 호출 없음", tone: "neutral" },
        ],
      },
      {
        feature: "agents",
        label: "AI 에이전트 호환성",
        webcross: { value: "높음", note: "스킬, CLI, MCP로 다양한 에이전트 연결", tone: "good" },
        values: [
          { value: "낮음", note: "대체로 해당 확장 프로그램에 종속", tone: "bad" },
          { value: "낮음", note: "플랫폼 자체 AI만 지원", tone: "bad" },
          { value: "높음", note: "SDK 또는 API로 다양한 에이전트 연결", tone: "good" },
          { value: "높음", note: "에이전트별 연동 또는 MCP 연결", tone: "good" },
          { value: "보통", note: "공급업체의 지원 여부에 따름", tone: "mid" },
        ],
      },
      {
        feature: "accounts",
        label: "여러 계정 로그인",
        webcross: { value: "지원", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "fingerprint",
        label: "핑거프린트와 독립 프록시 IP",
        webcross: { value: "지원", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
        ],
      },
      {
        feature: "parallel",
        label: "여러 작업 동시 실행",
        webcross: { value: "지원", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "foreground",
        label: "화면에서 하던 작업을 방해하지 않음",
        webcross: { value: "지원", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "code",
        label: "재사용 가능한 JS 스킬",
        webcross: { value: "지원", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
        ],
      },
      {
        feature: "local",
        label: "데이터 로컬 저장",
        webcross: { value: "지원", mark: "check", tone: "good" },
        values: [
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "dash", tone: "bad" },
          { value: "", mark: "check", tone: "good" },
          { value: "", mark: "check", tone: "good" },
        ],
      },
      {
        feature: "setup",
        label: "설정 및 학습 난이도",
        webcross: { value: "낮음", note: "자연어만으로 사용 가능, 별도 설정 불필요", tone: "good" },
        values: [
          { value: "낮음", note: "설치 후 바로 사용 가능하며 호스트 에이전트에 의존", tone: "good" },
          { value: "낮음", note: "바로 사용 가능하며 접근할 수 있는 사이트는 플랫폼에 따름", tone: "good" },
          { value: "보통", note: "API 키와 SDK 개발 필요", tone: "mid" },
          { value: "높음", note: "CLI 설치, 스크립트 작성 또는 MCP 설정 필요", tone: "bad" },
          { value: "높음", note: "워크플로 구성과 디버깅 필요", tone: "bad" },
        ],
      },
    ],
  },
  faq: {
    title: "자주 묻는 질문",
    description: "",
    items: [
      { q: "WebCross란 무엇인가요?", a: "WebCross는 웹 자동화를 위한 에이전트 브라우저입니다. Chromium 포크를 기반으로 에이전트가 자연어 지시를 받아 상품 가격을 점검하고, 양식을 일괄 입력하고, 여러 플랫폼의 콘텐츠를 수집하거나 상호작용합니다. 작업은 백그라운드에서 실행되며 계정 사용과 진행 상황을 확인하고 제어할 수 있습니다." },
      { q: "Playwright, Puppeteer와 어떻게 다른가요?", a: "Playwright와 Puppeteer는 코드에 넣어 쓰는 자동화 라이브러리입니다. 셀렉터로 페이지를 조작하고 단계마다 코드를 작성하므로 사이트 개편 시 스크립트가 멈출 수 있습니다. WebCross는 Chromium 포크에서 렌더링 흐름으로 명령을 직접 전달해 자연어 지시만으로도 작업을 실행합니다." },
      { q: "Browser Use나 Claude for Chrome과 어떻게 다른가요?", a: "비슷한 도구 대부분은 Chrome 위에 확장 프로그램이나 어댑터를 추가해 매 단계마다 왕복 통신이 발생합니다. WebCross는 계정별 세션, 검토 가능한 실행 기록, 민감한 단계에서의 직접 개입, 개별 핑거프린트 및 출구 IP 설정을 지원해 여러 계정을 독립적으로 동시에 운영할 수 있습니다." },
      { q: "여러 계정을 동시에 운영하면 플랫폼이 서로 연관 짓나요?", a: "계정마다 별도의 브라우저 핑거프린트와 출구 IP를 사용할 수 있습니다. IP 풀을 전환할 수 있고 세션은 서로 분리됩니다. 핑거프린트 템플릿을 복제해 일괄 적용하고 여러 스토어와 계정을 병렬로 운영할 수 있습니다." },
      { q: "어떤 운영체제를 지원하고 비용은 얼마인가요?", a: "macOS 13 이상과 Windows 10 / 11 이상을 지원합니다. 공개 베타 기간에는 모든 기능이 무료입니다. 설치 후 시스템 안내에 따라 권한을 허용하고 제어판에 첫 작업을 자연어로 입력하세요." },
      { q: "스텔스 브라우저란 무엇인가요? WebCross도 해당하나요?", a: "스텔스 브라우저는 계정별로 브라우저 핑거프린트를 구성해 출구 IP, 시간대, 언어, 기기 특성이 자연스럽게 일치하도록 하고 계정 간 환경을 분리합니다. WebCross는 인스턴스별로 핑거프린트와 출구 IP를 설정하고 사람과 유사한 마우스·키보드 입력으로 페이지를 조작합니다. 보호 기능을 무력화하거나 플랫폼 규칙을 우회할 수 있다고 보장하지 않습니다." },
    ],
    firstTitle: "첫 작업은 상품 목록에서 시작하세요",
    firstText: "처음부터 복잡한 시스템을 만들 필요는 없습니다. 오늘 끝내야 할 작업을 하나 고르고 과정과 결과를 확인한 뒤 재사용할 단계를 결정하세요.",
    firstSteps: ["WebCross 다운로드 및 실행", "익숙한 에이전트 연결", "상품 목록과 확인 기준 입력", "결과를 확인하고 재사용할 단계 저장"],
  },
  closing: { title: "반복되는 웹 업무는 WebCross에 맡기고", titleAccent: "중요한 일에 집중하세요", description: "WebCross를 다운로드하고 바로 써 보세요.", secondary: "3분 사용 가이드" },
  tech: {
    title: "WebCross의 작동 방식",
    description: "기술 평가를 위해 에이전트, 브라우저, 워크플로 실행이 맡는 역할과 데이터 흐름, 성능 측정 방법을 설명합니다. 홈페이지에서는 작업과 결과를 소개합니다.",
    back: "제품 홈페이지로 돌아가기",
    architectureTitle: "기능별 역할을 나누어 살펴봅니다.",
    architecture: [
      { title: "에이전트 / 작성 도구", text: "작업을 이해하고 판단합니다. 지원되는 도구에서 워크플로를 작성, 디버깅 및 저장합니다.", items: ["작업 분해 및 의사 결정", "결과 분석 및 예외 판단", "워크플로 작성 경험은 도구마다 다름"] },
      { title: "WebCross", text: "브라우저 전체 제어, 독립 인스턴스, 페이지 관측, 저장된 워크플로 실행을 지원합니다.", items: ["페이지 읽기 및 브라우저 조작", "백그라운드 인스턴스와 사용자 개입", "워크플로 실행 및 실행 기록"] },
      { title: "대상 사이트와 플랫폼", text: "페이지 상태, 작업 응답과 인증 요건을 반환합니다. 최종 결과는 플랫폼의 실제 응답에 따릅니다.", items: ["로그인 상태와 페이지 응답", "제출 처리와 심사 상태", "인증 코드 및 권한 요구 사항"] },
    ],
    engineTitle: "Chromium 포크와 페이지 이해를 실행 계층에 배치합니다.",
    engineDescription: "WebCross는 브라우저 실행 계층에서 페이지를 관측하고 조작해 외부 어댑터 단계를 줄입니다. 여기서는 구조와 역할을 설명하며 동일 조건에서 측정하지 않은 밀리초나 속도 배수는 비교에 사용하지 않습니다.",
    engineLayers: [{ title: "에이전트 명령", text: "클릭, 입력, 읽기 또는 워크플로 단계" }, { title: "WebCross 실행 계층", text: "페이지 관측, 대상 찾기, 작업 실행과 상태 기록" }, { title: "브라우저 페이지", text: "렌더링 결과, 컨트롤 상태와 플랫폼 응답" }],
    observationTitle: "한 번 관측해 페이지 범위와 컨트롤 상태를 보존합니다.",
    observationText: "페이지 개요에서 보이는 내용, 컨트롤과 관계를 확인할 수 있습니다. 변경 내용을 표시하고 필요할 때 요소 세부 정보를 펼칩니다. 위치를 찾는 것과 조작 가능한 것은 별개이며, 표시 여부와 상태를 각각 보여 줍니다.",
    flowTitle: "한 작업의 데이터 흐름",
    flowDescription: "에이전트가 지시를 이해하고 WebCross가 로컬 브라우저를 조작합니다. 필요한 페이지 정보는 선택한 모델 서비스로 전송될 수 있습니다. 구체적인 항목과 범위는 실제 연결 방식과 버전에 따릅니다.",
    flow: [{ title: "사용자의 지시와 자료", text: "상품 목록, 대상 사이트, 계정 인스턴스와 작업 요건" }, { title: "에이전트 이해 및 계획", text: "페이지 작업을 선택하고 필요하면 사용자 개입 요청" }, { title: "WebCross 실행", text: "페이지를 읽고 브라우저를 조작하거나 워크플로를 연속 실행" }, { title: "플랫폼 응답과 결과", text: "플랫폼 응답, 완료 항목과 예외 저장" }],
    workflowTitle: "작성과 재사용의 비용을 각각 측정합니다.",
    workflowDescription: "처음 페이지를 탐색해 워크플로를 만드는 비용과 저장된 워크플로를 실행하는 비용은 다릅니다. 재사용하면 반복 탐색은 줄어들지만 토큰이나 시간 절약률은 일정하지 않습니다.",
    workflowStages: [{ title: "작성", text: "페이지를 탐색하고 단계를 작성·검증해 패키지를 저장합니다. 전체 모델 호출 횟수와 사람의 작업량을 기록합니다." }, { title: "실행", text: "새 입력을 읽고 WebCross가 정해진 단계를 연속 실행합니다. 판단이 필요한 부분은 에이전트에 맡깁니다." }, { title: "결과", text: "완료 항목, 예외, 플랫폼 응답과 실행 기록을 남깁니다. 실제 업무 결과는 실행 성공 여부와 별도로 확인합니다." }],
    recordsTitle: "실행 기록으로 확인할 수 있는 내용",
    recordsDescription: "실행 기록은 검토하고 되짚어 보는 데 사용합니다.",
    records: ["어떤 인스턴스, 계정, 페이지에서 실행했는지", "어떤 작업을 했고 입력과 결과의 요약은 무엇인지", "플랫폼 응답이 처리 중, 성공, 오류 중 무엇이었는지", "사람이 어디에서 개입했고 이후 어떻게 이어갔는지", "이번에 워크플로를 새로 작성했는지 재사용했는지"],
    benchmarkTitle: "성능을 비교하기 전에 원본 기록을 남깁니다.",
    benchmarkDescription: "아래는 평가 표의 예시입니다. 정식 데이터는 같은 작업과 계정 조건을 적용하고 버전을 명시한 검증 가능한 기록에서 얻습니다.",
    benchmarkHeaders: ["지표", "작성 / 첫 실행", "재사용 실행", "함께 기록할 항목"],
    benchmarkRows: [["작업 전체 소요 시간", "측정 예정", "측정 예정", "측정 시작·종료 지점, 기기, 네트워크, 페이지 상태"], ["모델 토큰 사용량", "측정 예정", "측정 예정", "입력, 출력, 캐시 읽기 및 쓰기"], ["모델 호출 횟수", "측정 예정", "측정 예정", "에이전트, 모델, 워크플로 버전"], ["작업 결과", "측정 예정", "측정 예정", "플랫폼 응답, 완료 항목, 예외"], ["사용자 개입", "측정 예정", "측정 예정", "개입 이유, 횟수, 대기 시간"]],
    benchmarkNote: "페이지 조작 한 번의 지연과 전체 작업 시간은 별개입니다. 과거 페이지의 속도 배수나 토큰 비율은 원본 실행 기록을 확인할 수 있을 때만 사용합니다.",
    dataTitle: "서비스별로 데이터 처리 범위를 설명합니다.",
    dataDescription: "로컬 브라우저, 모델 서비스, WebCross에서 제공할 수 있는 온라인 서비스는 데이터 처리 방식이 다릅니다.",
    data: [{ title: "로컬 브라우저", text: "계정 세션과 브라우저 저장소는 기기에 보관됩니다. 독립 인스턴스로 계정과 작업을 분리합니다." }, { title: "선택한 에이전트 / 모델", text: "클라우드 AI가 작업에 필요한 페이지 정보를 받을 수 있습니다. 범위는 연결 방법, 도구 호출 및 모델 제공업체에 따라 달라집니다." }, { title: "프록시와 대상 플랫폼", text: "네트워크 출구는 설정한 프록시에 따라 결정됩니다. 제출 내용, 로그인, 업무 결과는 대상 플랫폼이 처리합니다." }],
  },
};

const copies: Record<Locale, HomeCopy> = { zh, en, ja, ko };
export function getHomeCopy(locale: Locale): HomeCopy {
  return copies[locale];
}
