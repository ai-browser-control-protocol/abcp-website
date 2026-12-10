/**
 * "About us" page copy: what WebCross is, our story (a dated timeline from the
 * first personal agents to launch, then the move from the browser towards the
 * whole computer), and contact details.
 *
 * Company name, address and email are not translated copy: they live in
 * `site.ts` so the footer, this page and structured data stay in sync.
 */
import type { Locale } from "./types";

export interface AboutStoryChapter {
  stage: string;
  /** Optional status, e.g. "规划中" for work that has not shipped. */
  status?: string;
  title: string;
  text: string;
}

export interface AboutCopy {
  seo: { title: string; description: string };
  intro: {
    title: string;
    paragraphs: string[];
  };
  story: {
    title: string;
    lead: string;
    chapters: AboutStoryChapter[];
    closing: string;
    /**
     * Labels inside the story illustration. One scene per chapter, in chapter
     * order: re-running from scratch, the ban, the launch, beyond the browser.
     */
    scenes: {
      /** Chip over the typing figure; `{n}` is replaced by a run counter. */
      rerun: string;
      /** Stamp across the storefront window. */
      banned: string;
      /** Badge over the launch present. */
      launch: string;
      /** Apps floating around the last figure. */
      apps: string[];
    };
  };
  contact: {
    title: string;
    lead: string;
    emailLabel: string;
    wechatLabel: string;
    wechatNote: string;
    wechatAlt: string;
    addressLabel: string;
    companyLabel: string;
  };
}

const zh: AboutCopy = {
  seo: {
    title: "关于我们",
    description: "WebCross 由深圳一页知行科技有限公司打造，是专为 AI 设计的下一代浏览器。了解我们的故事、未来方向与联系方式。",
  },
  intro: {
    title: "关于 WebCross",
    paragraphs: [
      "WebCross 是专为 AI 设计的下一代浏览器，基于 Chromium 内核深度定制。你可以继续使用熟悉的 Agent，比如 Claude Code、Codex 等，或内置的 WebCross AI，用一句自然语言把任务交给它，由它在完整的浏览器里完成日常任务。",
      "任务在后台运行，不占用你的屏幕（不同于无头浏览器）；关键步骤需要你确认，随时可以人工接手。跑通一次的流程可以保存为脚本与 Skill，下次直接复用，不必从零开始。",
    ],
  },
  story: {
    title: "我们的故事",
    lead: "WebCross 的每一步，都来自我们在 Agent 浪潮里看到的真实问题。",
    chapters: [
      {
        stage: "2026 年 1 月",
        title: "OpenClaw 横空出世",
        text: "个人 Agent 第一次让所有人看到了把工作交给 AI 的可能。但我们很快发现，它很难把日常重复的工作真正固定下来：每一次执行都要重新交给大模型推理，能完成多少任务、结果是否稳定，都受制于模型当下的预测。",
      },
      {
        stage: "2026 年 9 月",
        title: "Agent 撞上平台的墙",
        text: "不少个人 Agent 相继被主流电商平台封禁。我们意识到，问题不只在模型够不够聪明，更在于 Agent 缺少一个可信、稳定的操作环境。从浏览器入手，既能大幅提升 Agent 的任务完成度，也能降低账号风险。",
      },
      {
        stage: "2026 年 12 月",
        title: "WebCross 正式发布",
        text: "AI 助手与浏览器合为一体的新形态。WebCross 是你的 Agent 的得力助手：给它一个完整、真实的浏览器环境，把跑通的流程沉淀为可复用的脚本，解决自动化的最后一公里。",
      },
      {
        stage: "未来",
        status: "规划中",
        title: "不只是浏览器",
        text: "工作并不只发生在网页里。我们正把 WebCross 的能力延伸到整台电脑，通过 Computer Use 让 Agent 在浏览器、表格、本地文件与桌面软件之间协同完成任务。",
      },
    ],
    closing: "无论能力延伸到哪里，我们的目标都没有变：把重复工作交给 WebCross，把时间还给生活。",
    scenes: {
      rerun: "第 {n} 次从头推理",
      banned: "账号已封禁",
      launch: "正式发布",
      apps: ["浏览器", "表格", "文件", "桌面应用"],
    },
  },
  contact: {
    title: "联系我们",
    lead: "产品咨询、商务合作或使用反馈，都可以通过下面的方式找到我们。",
    emailLabel: "邮箱",
    wechatLabel: "微信",
    wechatNote: "用微信扫码，添加我们的企业微信",
    wechatAlt: "WebCross 企业微信联系二维码",
    addressLabel: "地址",
    companyLabel: "公司",
  },
};

const en: AboutCopy = {
  seo: {
    title: "About us",
    description: "WebCross is the next-generation browser built for AI, made by a team in Shenzhen. Read our story, where we are heading, and how to reach us.",
  },
  intro: {
    title: "About WebCross",
    paragraphs: [
      "WebCross is the next-generation browser built for AI, running on a deeply customised Chromium engine. Keep the agent you already use, such as Claude Code or Codex, or use the built-in WebCross AI: hand it a task in one plain sentence, and it gets your everyday work done in a full browser.",
      "Tasks run in the background without taking over your screen (and unlike a headless browser, it is a real, complete browser). Key steps wait for your approval, and you can take over at any time. Once a workflow works, save it as a script or Skill and reuse it next time instead of starting from scratch.",
    ],
  },
  story: {
    title: "Our story",
    lead: "Every step WebCross has taken comes from a real problem we ran into during the rise of AI agents.",
    chapters: [
      {
        stage: "January 2026",
        title: "OpenClaw arrives",
        text: "Personal agents showed everyone, for the first time, what handing work to AI could look like. But we soon found they struggled to lock in everyday, repetitive work: every run went back to the model to reason from scratch, so how much got done, and how reliably, depended on what the model predicted that time.",
      },
      {
        stage: "September 2026",
        title: "Agents hit the platform wall",
        text: "One personal agent after another was banned by major e-commerce platforms. We realised the problem was not only how smart the model was, but that agents lacked a trusted, stable environment to work in. Starting from the browser could greatly raise how many tasks agents complete, while lowering the risk to accounts.",
      },
      {
        stage: "December 2026",
        title: "WebCross launches",
        text: "A new form: an AI assistant and a browser in one. WebCross is your agent's right hand. It gives the agent a complete, real browser, turns workflows that work into reusable scripts, and closes the last mile of automation.",
      },
      {
        stage: "What's next",
        status: "Planned",
        title: "More than a browser",
        text: "Work does not only happen on web pages. We are extending WebCross from the browser to the whole computer, using computer use so agents can complete tasks across the browser, spreadsheets, local files and desktop apps.",
      },
    ],
    closing: "Wherever these capabilities reach, our goal stays the same: hand repetitive work to WebCross and get your time back.",
    scenes: {
      rerun: "Run {n}: from scratch",
      banned: "Account banned",
      launch: "Now live",
      apps: ["Browser", "Sheets", "Files", "Desktop apps"],
    },
  },
  contact: {
    title: "Contact us",
    lead: "Product questions, partnerships or feedback: here is how to reach us.",
    emailLabel: "Email",
    wechatLabel: "WeChat",
    wechatNote: "Scan with WeChat to add us on WeCom",
    wechatAlt: "WebCross WeCom contact QR code",
    addressLabel: "Address",
    companyLabel: "Company",
  },
};

const ja: AboutCopy = {
  seo: {
    title: "会社概要",
    description: "WebCross は深圳のチームが開発する、AI のために設計された次世代ブラウザーです。私たちのストーリー、これからの方向性、お問い合わせ先をご紹介します。",
  },
  intro: {
    title: "WebCross について",
    paragraphs: [
      "WebCross は AI のために設計された次世代ブラウザーで、Chromium エンジンを深くカスタマイズしています。Claude Code や Codex など使い慣れたエージェント、または内蔵の WebCross AI に、自然な言葉でひとことタスクを伝えるだけで、フル機能のブラウザー上で日々の作業を進めます。",
      "タスクはバックグラウンドで実行され、画面を占有しません（ヘッドレスブラウザーとは異なります）。重要なステップはあなたの確認を待ち、いつでも手動で引き継げます。一度うまくいった手順はスクリプトや Skill として保存し、次回はゼロから始めずに再利用できます。",
    ],
  },
  story: {
    title: "私たちのストーリー",
    lead: "WebCross の一歩一歩は、AI エージェントの波の中で私たちが直面した、現実の課題から生まれています。",
    chapters: [
      {
        stage: "2026 年 1 月",
        title: "OpenClaw の登場",
        text: "個人向けエージェントは、仕事を AI に任せられる可能性を初めて誰の目にも見せてくれました。しかしすぐに、日々の繰り返し作業を固定化するのは難しいとわかりました。実行のたびに大規模言語モデルがゼロから推論し直すため、こなせるタスクの量も結果の安定性も、その時々のモデルの予測に左右されてしまうのです。",
      },
      {
        stage: "2026 年 9 月",
        title: "エージェントがプラットフォームの壁に",
        text: "個人向けエージェントが、主要な EC プラットフォームで相次いで利用禁止になりました。問題はモデルの賢さだけでなく、エージェントに信頼できる安定した作業環境がないことだと私たちは気づきました。ブラウザーから取り組めば、エージェントのタスク完了率を大きく高め、アカウントのリスクも下げられます。",
      },
      {
        stage: "2026 年 12 月",
        title: "WebCross 正式リリース",
        text: "AI アシスタントとブラウザーがひとつになった新しいかたち。WebCross はあなたのエージェントの頼れる相棒です。完全で本物のブラウザー環境を用意し、うまくいった手順を再利用できるスクリプトとして残し、自動化のラストワンマイルを埋めます。",
      },
      {
        stage: "これから",
        status: "計画中",
        title: "ブラウザーの先へ",
        text: "仕事はウェブページの中だけで完結しません。私たちは WebCross をブラウザーからパソコン全体へ広げ、Computer Use によって、エージェントがブラウザー、表計算、ローカルファイル、デスクトップアプリをまたいでタスクを進められるようにしていきます。",
      },
    ],
    closing: "対応できる範囲が広がっても、目指すものは変わりません。繰り返しの作業は WebCross に任せて、時間を暮らしに取り戻すことです。",
    scenes: {
      rerun: "{n} 回目のゼロから推論",
      banned: "アカウント停止",
      launch: "正式リリース",
      apps: ["ブラウザー", "表計算", "ファイル", "アプリ"],
    },
  },
  contact: {
    title: "お問い合わせ",
    lead: "製品に関するご質問、協業のご相談、ご意見は、こちらからご連絡ください。",
    emailLabel: "メール",
    wechatLabel: "WeChat",
    wechatNote: "WeChat でスキャンして WeCom の連絡先を追加",
    wechatAlt: "WebCross の WeCom 連絡先 QR コード",
    addressLabel: "所在地",
    companyLabel: "会社名",
  },
};

const ko: AboutCopy = {
  seo: {
    title: "회사 소개",
    description: "WebCross는 중국 선전의 팀이 만드는, AI를 위해 설계된 차세대 브라우저입니다. 우리의 이야기와 앞으로의 방향, 연락처를 소개합니다.",
  },
  intro: {
    title: "WebCross 소개",
    paragraphs: [
      "WebCross는 AI를 위해 설계된 차세대 브라우저로, Chromium 엔진을 깊이 맞춤화했습니다. Claude Code, Codex처럼 익숙한 에이전트나 내장된 WebCross AI에게 자연어 한 문장으로 작업을 맡기면, 완전한 브라우저에서 일상 업무를 처리합니다.",
      "작업은 백그라운드에서 실행되어 화면을 차지하지 않습니다(헤드리스 브라우저와는 다릅니다). 중요한 단계는 당신의 확인을 기다리며, 언제든 직접 이어받을 수 있습니다. 한 번 성공한 흐름은 스크립트와 Skill로 저장해 다음에는 처음부터 다시 하지 않고 바로 재사용할 수 있습니다.",
    ],
  },
  story: {
    title: "우리의 이야기",
    lead: "WebCross의 모든 걸음은 AI 에이전트의 물결 속에서 우리가 마주한 실제 문제에서 시작되었습니다.",
    chapters: [
      {
        stage: "2026년 1월",
        title: "OpenClaw의 등장",
        text: "개인 에이전트는 일을 AI에게 맡길 수 있다는 가능성을 처음으로 모두에게 보여 주었습니다. 하지만 곧 일상의 반복 업무를 고정하기는 어렵다는 것을 알게 되었습니다. 실행할 때마다 대규모 언어 모델이 처음부터 다시 추론하기 때문에, 처리할 수 있는 작업의 양도 결과의 안정성도 그때그때 모델의 예측에 달려 있었습니다.",
      },
      {
        stage: "2026년 9월",
        title: "플랫폼의 벽에 부딪힌 에이전트",
        text: "개인 에이전트가 주요 전자상거래 플랫폼에서 잇따라 차단되었습니다. 문제는 모델이 얼마나 똑똑한가만이 아니라, 에이전트에게 믿을 수 있고 안정적인 작업 환경이 없다는 데 있다는 것을 깨달았습니다. 브라우저에서 시작하면 에이전트의 작업 완료율을 크게 높이고 계정 위험도 줄일 수 있습니다.",
      },
      {
        stage: "2026년 12월",
        title: "WebCross 정식 출시",
        text: "AI 어시스턴트와 브라우저가 하나가 된 새로운 형태. WebCross는 당신의 에이전트를 돕는 든든한 조력자입니다. 완전하고 실제적인 브라우저 환경을 제공하고, 성공한 흐름을 재사용 가능한 스크립트로 남겨 자동화의 마지막 1마일을 해결합니다.",
      },
      {
        stage: "다음 단계",
        status: "계획 중",
        title: "브라우저를 넘어",
        text: "일은 웹 페이지 안에서만 일어나지 않습니다. 우리는 WebCross를 브라우저에서 컴퓨터 전체로 넓혀, Computer Use로 에이전트가 브라우저, 스프레드시트, 로컬 파일, 데스크톱 앱을 넘나들며 작업을 완료할 수 있도록 준비하고 있습니다.",
      },
    ],
    closing: "역량이 어디까지 넓어지든 목표는 같습니다. 반복되는 일은 WebCross에 맡기고, 시간은 삶에 돌려주는 것입니다.",
    scenes: {
      rerun: "{n}번째 처음부터 추론",
      banned: "계정 차단",
      launch: "정식 출시",
      apps: ["브라우저", "시트", "파일", "데스크톱 앱"],
    },
  },
  contact: {
    title: "문의하기",
    lead: "제품 문의, 비즈니스 협업, 사용 피드백은 아래 연락처로 보내 주세요.",
    emailLabel: "이메일",
    wechatLabel: "WeChat",
    wechatNote: "WeChat으로 스캔해 WeCom 연락처를 추가하세요",
    wechatAlt: "WebCross WeCom 연락처 QR 코드",
    addressLabel: "주소",
    companyLabel: "회사명",
  },
};

const copies: Record<Locale, AboutCopy> = { zh, en, ja, ko };

export function getAboutCopy(locale: Locale): AboutCopy {
  return copies[locale] ?? copies.zh;
}
