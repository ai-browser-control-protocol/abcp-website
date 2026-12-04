"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { HomeCopy, PublishPlatformPost, WorkflowProfileMeta } from "@/content/home";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import {
  WcAgentHeading,
  WcCheck,
  WcNewSessionHandoff,
  WcSpark,
  WcTargetCursor,
  WcTaskChecklist,
  WcWorkbenchView,
  WebCrossClientWindow,
  type WcTelemetryBar,
  type WcWorkbenchCardItem,
} from "./WebCrossClientShell";

const TICK_MS = 120;
// Stage 0 (AI explore): leisurely step-by-step across 5 tabs (22 ticks/tab = 110 ticks)
// Stage 1 (Save -> Workbench briskly clicking "让 AI 运行"): 44 ticks
// Stage 2 (New Session pre-filled prompt 18 ticks + 5 tabs * 10 ticks 2.2x turbo + 10 hold = 78 ticks)
const STAGE_DURATIONS = [110, 44, 78] as const;
const STAGE_OFFSETS = [0, STAGE_DURATIONS[0], STAGE_DURATIONS[0] + STAGE_DURATIONS[1]] as const;
const TOTAL_TICKS = STAGE_DURATIONS[0] + STAGE_DURATIONS[1] + STAGE_DURATIONS[2];
const ease = [0.22, 1, 0.36, 1] as const;

const PLATFORM_META: Record<
  PublishPlatformPost["platform"],
  {
    icon: string;
    url: string;
    accent: string;
    submitLabel: Record<Locale, string>;
    composerTitle: Record<Locale, string>;
  }
> = {
  facebook: {
    icon: "/brand/platforms/facebook.svg",
    url: "business.facebook.com/harbor.studio/composer",
    accent: "#1877f2",
    submitLabel: { zh: "发布帖子", en: "Publish", ja: "投稿する", ko: "게시" },
    composerTitle: { zh: "Facebook 专页发帖", en: "Create Facebook Post", ja: "Facebook 投稿作成", ko: "Facebook 게시물 작성" },
  },
  x: {
    icon: "/brand/platforms/x.svg",
    url: "x.com/compose/post",
    accent: "#0f1419",
    submitLabel: { zh: "发布 Post", en: "Post", ja: "ポストする", ko: "게시하기" },
    composerTitle: { zh: "X 撰写新帖", en: "Compose X Post", ja: "X ポスト作成", ko: "X 게시물 작성" },
  },
  instagram: {
    icon: "/brand/platforms/instagram.svg",
    url: "instagram.com/harbor.studio/create",
    accent: "#0095f6",
    submitLabel: { zh: "分享帖子", en: "Share", ja: "シェア", ko: "공유하기" },
    composerTitle: { zh: "Instagram 新建图文", en: "Create Instagram Post", ja: "Instagram 新規投稿", ko: "Instagram 새 게시물" },
  },
  threads: {
    icon: "/brand/platforms/threads.svg",
    url: "threads.net/@harbor.studio",
    accent: "#141414",
    submitLabel: { zh: "发布串文", en: "Post", ja: "投稿", ko: "게시" },
    composerTitle: { zh: "Threads 新建串文", en: "New Thread", ja: "新規スレッド", ko: "새 스레드" },
  },
  pinterest: {
    icon: "/brand/platforms/pinterest.svg",
    url: "pinterest.com/pin-creation-tool",
    accent: "#e60023",
    submitLabel: { zh: "发布 Pin", en: "Publish Pin", ja: "ピンを公開", ko: "핀 게시" },
    composerTitle: { zh: "Pinterest 创建商品 Pin", en: "Create Product Pin", ja: "商品ピンを作成", ko: "상품 핀 만들기" },
  },
};

const PUB_UI_COPY: Record<
  Locale,
  {
    switchTab: string;
    uploadMedia: string;
    uploaded: string;
    typeCopy: string;
    clickPublish: string;
    publishedToast: string;
    dropMediaHint: string;
    copyPlaceholder: string;
    modeExplore: string;
    modeReuse: string;
    savings: string;
    turboBanner: string;
    channelProgress: string;
  }
> = {
  zh: {
    switchTab: "切换标签",
    uploadMedia: "上传素材",
    uploaded: "已上传高清素材",
    typeCopy: "填写文案",
    clickPublish: "点击发布",
    publishedToast: "已成功发布上线",
    dropMediaHint: "点击上传已验收图片 / 短视频",
    copyPlaceholder: "正在按平台语境生成标题、正文与 Hashtag...",
    modeExplore: "AI 逐步推理",
    modeReuse: "⚡ 工作流直跑 · 2.2× 加速",
    savings: "省 96% Token",
    turboBanner: "⚡ 跳过重复 LLM DOM 思考 · 脚本高速切页直发",
    channelProgress: "多端发布进度",
  },
  en: {
    switchTab: "Switch Tab",
    uploadMedia: "Upload Media",
    uploaded: "HD visual attached",
    typeCopy: "Write Copy",
    clickPublish: "Publish",
    publishedToast: "Published live",
    dropMediaHint: "Click to attach approved image / video",
    copyPlaceholder: "Adapting title, body copy & hashtags...",
    modeExplore: "AI Step Reasoning",
    modeReuse: "⚡ Workflow Replay · 2.2× Faster",
    savings: "-96% Tokens",
    turboBanner: "⚡ Skips repetitive LLM DOM loops · Turbo script replay",
    channelProgress: "Publish Progress",
  },
  ja: {
    switchTab: "タブ切替",
    uploadMedia: "素材追加",
    uploaded: "素材アップロード完了",
    typeCopy: "本文入力",
    clickPublish: "公開クリック",
    publishedToast: "公開完了",
    dropMediaHint: "承認済み画像・動画をアップロード",
    copyPlaceholder: "媒体向けタイトル・本文・タグを入力中...",
    modeExplore: "AI ステップ推論",
    modeReuse: "⚡ ワークフロー直実行 · 2.2倍速",
    savings: "Token 96%削減",
    turboBanner: "⚡ 反復 LLM 推論をスキップ・高速一括投稿",
    channelProgress: "公開進捗",
  },
  ko: {
    switchTab: "탭 전환",
    uploadMedia: "소재 업로드",
    uploaded: "고화질 소재 첨부됨",
    typeCopy: "카피 입력",
    clickPublish: "게시 클릭",
    publishedToast: "게시 완료",
    dropMediaHint: "검수된 이미지 / 동영상 업로드",
    copyPlaceholder: "플랫폼 맞춤 제목·본문·해시태그 입력 중...",
    modeExplore: "AI 단계 추론",
    modeReuse: "⚡ 워크플로우 직실행 · 2.2배속",
    savings: "토큰 96% 절감",
    turboBanner: "⚡ 반복 LLM 탐색 생략 · 초고속 스크립트 발행",
    channelProgress: "채널별 발행 현황",
  },
};

const PUBLISH_PROFILE: Record<Locale, WorkflowProfileMeta> = {
  zh: {
    store: "五端社媒矩阵",
    account: "@harbor.studio",
    regionIp: "5 独立 IP 环境",
    fingerprint: "5 Profiles",
    badge: "独立环境",
  },
  en: {
    store: "5-Channel Matrix",
    account: "@harbor.studio",
    regionIp: "5 Isolated IPs",
    fingerprint: "5 Profiles",
    badge: "Isolated",
  },
  ja: {
    store: "5媒体アカウント群",
    account: "@harbor.studio",
    regionIp: "5 独立 IP 環境",
    fingerprint: "5 Profiles",
    badge: "独立環境",
  },
  ko: {
    store: "5채널 소셜 매트릭스",
    account: "@harbor.studio",
    regionIp: "5개 독립 IP",
    fingerprint: "5 Profiles",
    badge: "독립 환경",
  },
};

const PUBLISH_WORKBENCH_CARDS: Record<Locale, [WcWorkbenchCardItem, WcWorkbenchCardItem, WcWorkbenchCardItem]> = {
  zh: [
    {
      title: "[跨社媒五端] 自动配文与多平台发布",
      description: "逐个切换 5 大社媒标签页，上传已验收素材、填入平台原生文案与 Hashtag 并自动发布，复用耗极低 Token。",
      domains: ["(^|\\.)facebook\\.com$", "(^|\\.)x\\.com$", "(^|\\.)instagram\\.com$"],
      highlighted: true,
    },
    {
      title: "[Seedance2.5] 电商素材批量出图与人工验收",
      description: "自动上传商品参考图并撰写 Prompt 驱动 Seedance2.5 批量生图，人工确认效果后直传店铺后台。",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$"],
    },
    {
      title: "[Amazon] 跨店商品批量上架与价格换算",
      description: "将已验证的店铺 A 上架动作封装为标准流程，自动在独立环境店铺 B 批量入库并校验回执。",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
    },
  ],
  en: [
    {
      title: "[5-Channel Social] Auto-Copy & Multi-Publish",
      description: "Switches across 5 social browser tabs, uploads visuals, enters tailored copy & hashtags, and publishes at 2.2x speed.",
      domains: ["(^|\\.)facebook\\.com$", "(^|\\.)x\\.com$", "(^|\\.)instagram\\.com$"],
      highlighted: true,
    },
    {
      title: "[Seedance2.5] Batch E-Com Visuals + Human Gate",
      description: "Uploads SKU reference images, writes prompts for Seedance2.5, pauses for approval, then uploads.",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$"],
    },
    {
      title: "[Amazon] Cross-Store Listing & SKU Sync",
      description: "Replays verified Store A listing steps across isolated Store B accounts with price and stock conversion.",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
    },
  ],
  ja: [
    {
      title: "[5大SNS横断] 自動コピー作成・一括投稿",
      description: "5つのブラウザタブを順次切り替え、素材アップロード・本文入力・公開まで超低Tokenで自動実行。",
      domains: ["(^|\\.)facebook\\.com$", "(^|\\.)x\\.com$", "(^|\\.)instagram\\.com$"],
      highlighted: true,
    },
    {
      title: "[Seedance2.5] 商品素材一括生成・目視承認",
      description: "参考画像からPromptを作成しSeedance2.5で3案生成。目視承認後にAmazon管理画面へ出品。",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$"],
    },
    {
      title: "[Amazon] 複数店舗の商品一括出品ワークフロー",
      description: "店舗Aで検証した出品手順を再利用し、独立環境の店舗Bへ複数SKUを自動で一括登録。",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
    },
  ],
  ko: [
    {
      title: "[5대 SNS 통합] 자동 카피 작성 및 동시 발행",
      description: "5개 브라우저 탭을 차례로 전환하며 소재 업로드·맞춤 카피 입력·발행을 초저토큰으로 자동 처리합니다.",
      domains: ["(^|\\.)facebook\\.com$", "(^|\\.)x\\.com$", "(^|\\.)instagram\\.com$"],
      highlighted: true,
    },
    {
      title: "[Seedance2.5] 이커머스 소재 일괄 생성 및 검수",
      description: "참고 이미지로 프롬프트를 작성해 Seedance2.5 시안 3종을 생성하고, 사람 승인 후 업로드합니다.",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$"],
    },
    {
      title: "[Amazon] 멀티 스토어 상품 일괄 등록",
      description: "스토어 A에서 검증된 등록 절차를 독립 환경의 스토어 B에 여러 SKU로 자동 재실행합니다.",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
    },
  ],
};

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11m-4-4 4 4-4 4" />
    </svg>
  );
}

/**
 * Authentic Single-Tab-at-a-Time Social Publisher inside WebCross Browser.
 * Literally switches tabs one by one (Facebook -> X -> Instagram -> Threads -> Pinterest).
 * Inside each platform's native composer, the DOM-anchored AI cursor physically:
 *   1) Clicks the browser tab to switch platform
 *   2) Clicks the Upload Media zone -> attaches Seedance asset
 *   3) Clicks the Copy Editor -> fills platform-tailored headline, body & hashtags
 *   4) Clicks the platform's real colored Publish button -> tab lights up green ✓!
 */
function RealMultiTabSocialBrowser({
  posts,
  assetImage,
  assetMeta,
  profile,
  locale,
  ticksPerTab,
  elapsedTicks,
  isTurbo,
}: {
  posts: readonly PublishPlatformPost[];
  assetImage: string;
  assetMeta: string;
  profile: WorkflowProfileMeta;
  locale: Locale;
  ticksPerTab: number;
  elapsedTicks: number;
  isTurbo: boolean;
}) {
  const browserRef = useRef<HTMLDivElement>(null);
  const ui = PUB_UI_COPY[locale];

  const totalRunTicks = ticksPerTab * posts.length;
  const allDone = elapsedTicks >= totalRunTicks;
  const activeTabIdx = allDone ? posts.length - 1 : Math.min(posts.length - 1, Math.floor(elapsedTicks / ticksPerTab));
  const subRatio = allDone ? 1 : (elapsedTicks % ticksPerTab) / ticksPerTab;

  // Sub-phase ratios inside the active tab:
  // 0.00 - 0.16: Click tab to switch to this platform
  // 0.16 - 0.38: Click Upload Media box -> asset attaches at >= 0.28
  // 0.38 - 0.72: Click Editor & type Headline + Body + Hashtags progressively
  // 0.72 - 0.86: Click real colored Publish button
  // 0.86 - 1.00: Published confirmation toast + tab green checkmark
  const mediaAttached = allDone || subRatio >= 0.26;
  const copyStarted = allDone || subRatio >= 0.38;
  const copyProgress = allDone
    ? 1
    : !copyStarted
      ? 0
      : Math.min(1, (subRatio - 0.38) / 0.34);
  const pressingPublish = !allDone && subRatio >= 0.72 && subRatio < 0.86;
  const currentTabPublished = allDone || subRatio >= 0.86;
  const completedCount = allDone ? posts.length : activeTabIdx + (currentTabPublished ? 1 : 0);

  const activePost = posts[activeTabIdx];
  const meta = PLATFORM_META[activePost.platform];

  const fullBody = activePost.body;
  const visibleHeadline = copyProgress > 0.15 ? activePost.headline : "";
  const visibleBody = fullBody.slice(0, Math.floor(copyProgress * fullBody.length));
  const visibleTags = copyProgress >= 0.82 ? activePost.hashtags : "";

  let cursorTarget: string | null = null;
  let cursorClicking = false;
  let cursorBadge = "AI";

  if (!allDone) {
    if (subRatio < 0.16) {
      cursorTarget = `pub-tab-${activeTabIdx}`;
      cursorClicking = true;
      cursorBadge = ui.switchTab;
    } else if (subRatio < 0.38) {
      cursorTarget = "pub-upload";
      cursorClicking = subRatio >= 0.2;
      cursorBadge = ui.uploadMedia;
    } else if (subRatio < 0.72) {
      cursorTarget = "pub-editor";
      cursorClicking = subRatio < 0.44;
      cursorBadge = ui.typeCopy;
    } else if (subRatio < 0.86) {
      cursorTarget = "pub-submit";
      cursorClicking = true;
      cursorBadge = ui.clickPublish;
    }
  }

  return (
    <div className="wfc-research-browser" ref={browserRef}>
      <div className="wfc-browser-chrome" aria-hidden="true">
        <div className="wfc-browser-tabstrip wfc-pub-tabstrip">
          {posts.map((post, idx) => {
            const isTabDone = idx < activeTabIdx || (idx === activeTabIdx && currentTabPublished);
            const isTabActive = idx === activeTabIdx;
            return (
              <div
                key={post.platform}
                data-cursor-target={`pub-tab-${idx}`}
                className={`wfc-pub-mini-tab${isTabActive ? " is-active" : ""}${isTabDone ? " is-done" : ""}`}
              >
                <Image src={PLATFORM_META[post.platform].icon} alt="" width={11} height={11} unoptimized />
                <span>{post.name}</span>
                {isTabDone && <b className="wfc-tab-done-tick">✓</b>}
              </div>
            );
          })}
          <span className="wfc-browser-window">
            <i>—</i>
            <i>□</i>
            <i>×</i>
          </span>
        </div>

        <div className="wfc-browser-bar">
          <div className="wfc-browser-nav">
            <span>‹</span>
            <span>›</span>
            <span>↻</span>
          </div>
          <div className="wfc-browser-address">
            <span className="wfc-address-lock">◇</span>
            {meta.url}
            <span className="wfc-address-star">☆</span>
          </div>
          <span className={`wfc-pub-counter${allDone ? " is-done" : ""}${isTurbo ? " is-turbo" : ""}`}>
            {allDone ? "✓ 5/5 LIVE" : `${isTurbo ? "⚡ " : ""}${completedCount}/5 LIVE`}
          </span>
        </div>
      </div>

      <div className={`wfc-env-strip ${isTurbo ? "is-turbo" : "is-store-a"}`} aria-hidden="true">
        <span className="wfc-env-dot" />
        <strong>{isTurbo ? ui.turboBanner : profile.store}</strong>
        {!isTurbo && (
          <>
            <span>{activePost.handle}</span>
            <span>{profile.regionIp}</span>
          </>
        )}
        <small>{profile.fingerprint}</small>
      </div>

      {/* Native Single-Platform Post Composer for the Currently Active Tab */}
      <div className={`wfc-social-stage is-${activePost.platform}`}>
        <div className="wfc-social-composer">
          {/* Platform-Native Header */}
          <div className="wfc-sc-header">
            <span className="wfc-sc-brand-badge">
              <Image src={meta.icon} alt="" width={18} height={18} unoptimized />
            </span>
            <div className="wfc-sc-identity">
              <strong>{meta.composerTitle[locale]}</strong>
              <small>
                {activePost.handle} · {activePost.formatTag}
              </small>
            </div>
            <span className={`wfc-sc-live-badge${currentTabPublished ? " is-done" : ""}`}>
              {currentTabPublished ? `✓ ${ui.publishedToast}` : `${activeTabIdx + 1} / 5`}
            </span>
          </div>

          {/* Two-Column Native Composer Body: Left Media Upload Zone | Right Title + Copy + Hashtags */}
          <div className="wfc-sc-body">
            <div
              data-cursor-target="pub-upload"
              className={`wfc-sc-upload-zone${mediaAttached ? " is-attached" : ""}`}
            >
              {mediaAttached ? (
                <>
                  <Image src={assetImage} alt="" fill sizes="220px" unoptimized />
                  <div className="wfc-sc-upload-scrim" />
                  <span className="wfc-sc-upload-ok">
                    <WcCheck />
                    {ui.uploaded}
                  </span>
                  <small className="wfc-sc-upload-meta">{assetMeta}</small>
                </>
              ) : (
                <div className="wfc-sc-upload-empty">
                  <span>＋</span>
                  <strong>{ui.dropMediaHint}</strong>
                </div>
              )}
            </div>

            <div
              data-cursor-target="pub-editor"
              className={`wfc-sc-editor${copyStarted && !currentTabPublished ? " is-typing" : ""}`}
            >
              <div className="wfc-sc-field-title">
                {visibleHeadline || <span className="wfc-sc-placeholder">{ui.copyPlaceholder}</span>}
              </div>
              <div className="wfc-sc-field-body">
                {visibleBody}
                {copyStarted && copyProgress < 1 && <i className="wfc-sc-caret" />}
              </div>
              <div className="wfc-sc-field-tags">{visibleTags}</div>
            </div>
          </div>

          {/* Native Footer Bar with Real Platform-Colored Publish Button */}
          <div className="wfc-sc-footer">
            <span
              data-cursor-target="pub-submit"
              style={{ backgroundColor: meta.accent }}
              className={`wfc-sc-publish-btn${pressingPublish ? " is-pressed" : ""}${currentTabPublished ? " is-done" : ""}`}
            >
              {currentTabPublished ? (
                <>
                  <WcCheck />
                  {activePost.publishedMetric}
                </>
              ) : (
                meta.submitLabel[locale]
              )}
            </span>
          </div>
        </div>
      </div>

      {cursorTarget && (
        <WcTargetCursor
          containerRef={browserRef}
          targetId={cursorTarget}
          clicking={cursorClicking}
          fast={isTurbo}
          badge={cursorBadge}
          offsetX={cursorTarget.startsWith("pub-tab-") ? 0.5 : 0.54}
          offsetY={0.54}
        />
      )}
    </div>
  );
}

export function PublishOmnichannelScene({ copy, locale = "zh" }: { copy: HomeCopy; locale?: Locale }) {
  const demo = copy.workflow.demo;
  const scenario = demo.scenarios.publish;
  const ui = PUB_UI_COPY[locale];
  const profile = PUBLISH_PROFILE[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");
  const [frame, setFrame] = useState(() => (reducedMotion ? 52 : 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0, rootMargin: "120px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const id = window.setInterval(() => {
      setFrame((current) => (current + 1) % TOTAL_TICKS);
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [inView, reducedMotion]);

  const stage: 0 | 1 | 2 =
    frame < STAGE_OFFSETS[1] ? 0 : frame < STAGE_OFFSETS[2] ? 1 : 2;
  const stageTick = frame - STAGE_OFFSETS[stage];
  const stageDuration = STAGE_DURATIONS[stage];
  const progress = Math.min(1, stageTick / stageDuration);

  const isReuse = stage === 2;
  const NEW_SESSION_TICKS = 18;
  const isNewSessionHandoff = isReuse && stageTick < NEW_SESSION_TICKS;
  const reuseRunTicks = Math.max(0, stageTick - NEW_SESSION_TICKS);

  // Stage 0: 22 ticks per tab (slow step-by-step AI reasoning)
  // Stage 2: 10 ticks per tab (2.2x turbo script replay!)
  const activeTicksPerTab = isReuse ? 10 : 22;
  const activeElapsedTicks = isReuse ? reuseRunTicks : stageTick;
  const totalRunTicks = activeTicksPerTab * 5;
  const runRatio = Math.min(1, activeElapsedTicks / totalRunTicks);
  const completedChannels = Math.min(5, Math.floor((activeElapsedTicks + activeTicksPerTab * 0.14) / activeTicksPerTab));
  const allPublished = activeElapsedTicks >= totalRunTicks;

  const visibleCodeLines = Math.min(
    scenario.save.script.length,
    Math.max(2, Math.floor((stageTick / 22) * (scenario.save.script.length + 2))),
  );

  const activeTopbarTab: 0 | 1 | 2 | 3 =
    stage === 0
      ? 0
      : stage === 1
        ? stageTick >= 22
          ? 3
          : 1
        : isNewSessionHandoff
          ? 0
          : 2;

  const composerTyping = stage === 0 && stageTick < 8;
  const composerBusy = stage === 0 ? !allPublished : stage === 1 ? stageTick < 38 : !allPublished;

  const telemetry: WcTelemetryBar | undefined =
    stage === 0
      ? {
          mode: ui.modeExplore,
          elapsed: `${(2.4 + runRatio * 36.0).toFixed(1)}s`,
          tokens: `${(1.8 + runRatio * 16.8).toFixed(1)}k tok`,
        }
      : stage === 2 && !isNewSessionHandoff
        ? {
            mode: ui.modeReuse,
            elapsed: `${(0.5 + runRatio * 3.7).toFixed(1)}s (-89%)`,
            tokens: `${Math.round(180 + runRatio * 440)} tok`,
            savingsBadge: ui.savings,
            fast: true,
          }
        : undefined;

  const activeData = isReuse ? scenario.reuse : scenario.run;

  return (
    <section className="scene-band scene-publish-hub" id="workflow-publish" ref={sectionRef}>
      <div className="scene-inner">
        <motion.div
          className="editorial-heading is-split"
          initial={reducedMotion ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease }}
        >
          <div>
            <span className="editorial-accent-word">{scenario.sectionTitleAccent}</span>
            <h2>{scenario.sectionTitle}</h2>
          </div>
          <p>{scenario.sectionSubtitle}</p>
        </motion.div>

        <div className="editorial-tabs is-seedance-bar" role="tablist" aria-label={scenario.sectionTitle}>
          {scenario.steps.map((step, index) => {
            const active = index === stage;
            return (
              <button
                key={step.title}
                type="button"
                role="tab"
                id={`workflow-publish-tab-${index}`}
                aria-selected={active}
                className={`editorial-tab${active ? " is-active" : ""}`}
                onClick={() => setFrame(STAGE_OFFSETS[index])}
              >
                <span className="editorial-tab-idx">0{index + 1}</span>
                <span>{step.title}</span>
                <i
                  className="editorial-tab-line"
                  style={{ width: `${active ? Math.max(8, progress * 100) : 0}%` }}
                />
              </button>
            );
          })}
        </div>

        <WebCrossClientWindow
          demo={demo}
          locale={locale}
          activeTabIndex={activeTopbarTab}
          profile={profile}
          tone="store-a"
          composerText={composerTyping ? scenario.prompts[stage] : ""}
          composerTyping={composerTyping}
          composerBusy={composerBusy}
          selectedSkill={
            isReuse && !isNewSessionHandoff
              ? { skill: scenario.reuse.skill, script: scenario.reuse.script }
              : undefined
          }
          telemetry={telemetry}
          hideBottomComposer={isNewSessionHandoff}
          className="is-publish-client"
        >
          {/* Stage 0: 会话 — Left WebCross Agent + 5-Channel Live Queue | Right Real 5-Tab Browser */}
          {stage === 0 && (
            <div className="wfc-execute-view">
              <div className="wfc-agent-thread">
                <WcAgentHeading />
                <div className="wfc-user-message">{scenario.prompts[0]}</div>
                <div className="wfc-pub-source-chip">
                  <div className="wfc-pub-source-thumb">
                    <Image src={activeData.assetImage} alt="" fill sizes="36px" unoptimized />
                  </div>
                  <div>
                    <small>{activeData.assetLabel}</small>
                    <strong>{activeData.assetTitle}</strong>
                  </div>
                </div>

                {/* Live 5-Platform Per-Tab Publish Tracker */}
                <div className="wfc-pub-queue">
                  <small className="wfc-pub-queue-label">
                    {ui.channelProgress} ({completedChannels}/5)
                  </small>
                  {scenario.run.posts.map((post, idx) => {
                    const done = idx < completedChannels;
                    const active = !allPublished && idx === Math.min(4, Math.floor(activeElapsedTicks / activeTicksPerTab)) && !done;
                    return (
                      <div key={post.platform} className={`wfc-pub-queue-row${done ? " is-done" : ""}${active ? " is-active" : ""}`}>
                        <Image src={PLATFORM_META[post.platform].icon} alt="" width={13} height={13} unoptimized />
                        <strong>{post.name}</strong>
                        <span>{done ? "✓ LIVE" : active ? "..." : "—"}</span>
                      </div>
                    );
                  })}
                </div>

                {allPublished && (
                  <motion.div className="wfc-agent-digest" initial={false} animate={{ opacity: 1 }}>
                    <WcSpark />
                    <span>{scenario.run.aiStatusDone}</span>
                    <strong>5/5 LIVE</strong>
                  </motion.div>
                )}
              </div>

              <RealMultiTabSocialBrowser
                posts={scenario.run.posts}
                assetImage={scenario.run.assetImage}
                assetMeta={scenario.run.assetMeta}
                profile={profile}
                locale={locale}
                ticksPerTab={activeTicksPerTab}
                elapsedTicks={activeElapsedTicks}
                isTurbo={false}
              />
            </div>
          )}

          {/* Stage 1: 任务 (写脚本 0..21) -> 工作台 (22..43，光标干脆移至「让 AI 运行」点击) */}
          {stage === 1 &&
            (stageTick >= 22 ? (
              <WcWorkbenchView
                locale={locale}
                cards={PUBLISH_WORKBENCH_CARDS[locale]}
                cursorBeat={stageTick >= 25 ? 7 : 5}
                targetRunNow={stageTick >= 25}
                clickingRun={stageTick >= 35}
              />
            ) : (
              <div className="wfc-authoring-view">
                <div className="wfc-authoring-head">
                  <div>
                    <small>{scenario.save.headerEyebrow}</small>
                    <h4>{scenario.save.workflowName}</h4>
                  </div>
                  <span className="wfc-authoring-status">
                    <i />
                    {scenario.save.generating}
                  </span>
                </div>
                <div className="wfc-authoring-body">
                  <div className="wfc-plan-panel">
                    <div className="wfc-panel-label">{scenario.save.planLabel}</div>
                    <div className="wfc-plan-list">
                      {scenario.save.plan.map((item, idx) => {
                        const done = stageTick >= [3, 8, 13, 18][idx];
                        return (
                          <div className={done ? "is-done" : ""} key={item.title}>
                            <span>{done ? <WcCheck /> : `0${idx + 1}`}</span>
                            <div>
                              <strong>{item.title}</strong>
                              <small>{item.note}</small>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="wfc-business-advice">
                      <WcSpark />
                      <p>{scenario.save.businessAdvice}</p>
                    </div>
                  </div>
                  <div className="wfc-authoring-workspace">
                    <div className="wfc-code-editor">
                      <div className="wfc-code-tab">
                        {scenario.save.files[1]}
                        <span>×</span>
                      </div>
                      <div className="wfc-code-body">
                        {scenario.save.script.map((line, i) => (
                          <motion.div
                            key={line}
                            initial={false}
                            animate={{ opacity: i < visibleCodeLines ? 1 : 0.14 }}
                          >
                            <span>{i + 1}</span>
                            <code>{line}</code>
                          </motion.div>
                        ))}
                      </div>
                      <div className="wfc-code-status">
                        <span>JavaScript</span>
                        <span>{visibleCodeLines >= scenario.save.script.length ? "READY" : "WRITING..."}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

          {/* Stage 2: Opens fresh "会话" with pre-filled Workflow.execute prompt -> 2.2× Turbo Replay */}
          {stage === 2 &&
            (isNewSessionHandoff ? (
              <WcNewSessionHandoff
                locale={locale}
                composerMode={demo.labels.composerMode}
                workflowTitle={PUBLISH_WORKBENCH_CARDS[locale][0].title}
                workshopId="wc-pub-7c41d9e3"
                clickingSend={stageTick >= 9}
              />
            ) : (
              <div className="wfc-reuse-view">
                <div className="wfc-reuse-head">
                  <div>
                    <small>{scenario.reuse.assetLabel}</small>
                    <h4>{scenario.reuse.assetTitle}</h4>
                  </div>
                  <span className={allPublished ? "is-complete" : ""}>
                    {allPublished ? scenario.reuse.aiStatusDone : scenario.reuse.aiStatusRunning}
                  </span>
                </div>

                <div className="wfc-reuse-execute">
                  <div className="wfc-script-thread">
                    <div className="wfc-script-head">
                      <span className="wfc-script-icon">JS</span>
                      <div>
                        <strong>{scenario.reuse.script}</strong>
                        <small>SKILL · {scenario.reuse.skill}</small>
                      </div>
                      <span className={allPublished ? "is-done" : ""}>{allPublished ? <WcCheck /> : "2.2×"}</span>
                    </div>
                    <div className="wfc-script-prompt">{scenario.prompts[2]}</div>
                    <div className="wfc-script-log">
                      <span>
                        <b>›</b> webcross run {scenario.reuse.script} --fast
                      </span>
                      <span>
                        <b>›</b> llm copy-only: 620 tokens (no DOM loop)
                      </span>
                      <span>
                        <b>›</b> replay tabs: fb → x → ig → threads → pin
                      </span>
                    </div>
                    <WcTaskChecklist
                      steps={scenario.save.plan.map((p) => p.title)}
                      beat={allPublished ? 9 : Math.floor(runRatio * 8)}
                      doneAt={[1, 3, 5, 7]}
                    />
                  </div>

                  <RealMultiTabSocialBrowser
                    posts={scenario.reuse.posts}
                    assetImage={scenario.reuse.assetImage}
                    assetMeta={scenario.reuse.assetMeta}
                    profile={profile}
                    locale={locale}
                    ticksPerTab={activeTicksPerTab}
                    elapsedTicks={activeElapsedTicks}
                    isTurbo={true}
                  />
                </div>
              </div>
            ))}
        </WebCrossClientWindow>

        <div className="pub-more-cases-wrap">
          <Link className="pub-more-cases-btn" href="/use-cases">
            <WcSpark />
            <span>{scenario.moreCasesLabel}</span>
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
