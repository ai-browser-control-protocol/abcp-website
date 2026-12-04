"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type {
  HomeCopy,
  WorkflowListingScenario,
  WorkflowProfileMeta,
  WorkflowSeedanceScenario,
  WorkflowSocialScenario,
} from "@/content/home";
import type { Locale } from "@/content/types";
import {
  WcNewSessionHandoff,
  WcTargetCursor,
  WcWorkbenchView,
  WebCrossClientWindow,
  type WcTelemetryBar,
  type WcWorkbenchCardItem,
} from "./WebCrossClientShell";
import "./workflow-demo.css";

const LISTING_TICK_MS = 120;
const LISTING_STAGE_TICKS = [96, 44, 86] as const;
const LISTING_STAGE_OFFSETS = [0, 96, 96 + 44] as const;
const LISTING_TOTAL_TICKS = 96 + 44 + 86;

const AMZ_WORKBENCH_CARDS: Record<Locale, [WcWorkbenchCardItem, WcWorkbenchCardItem, WcWorkbenchCardItem]> = {
  zh: [
    {
      title: "[Amazon] 跨店商品批量上架与价格换算",
      description: "将已验证的店铺 A 上架动作封装为标准流程，自动在独立环境店铺 B 批量入库、换算币种并校验回执。",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
      highlighted: true,
    },
    {
      title: "[Seedance2.5] 电商素材批量出图与人工验收",
      description: "自动上传商品参考图并撰写 Prompt 驱动 Seedance2.5 批量生图，人工验收后直传 Amazon 店铺图库。",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$"],
    },
    {
      title: "[跨社媒五端] 自动配文与多平台发布",
      description: "逐个切换 5 大海外社媒标签页，自动上传素材、适配标题正文与 Hashtag 并一键发布。",
      domains: ["(^|\\.)facebook\\.com$", "(^|\\.)x\\.com$"],
    },
  ],
  en: [
    {
      title: "[Amazon] Cross-Store Listing & SKU Sync",
      description: "Replays verified Store A listing steps across isolated Store B accounts with currency conversion and receipts.",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
      highlighted: true,
    },
    {
      title: "[Seedance2.5] Batch E-Com Visuals + Human Gate",
      description: "Uploads SKU reference images, writes prompts for Seedance2.5, pauses for visual review, then uploads.",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$"],
    },
    {
      title: "[5-Channel Social] Auto-Copy & Multi-Publish",
      description: "Switches across 5 social browser tabs, uploads visuals, enters tailored copy & hashtags, and publishes.",
      domains: ["(^|\\.)facebook\\.com$", "(^|\\.)x\\.com$"],
    },
  ],
  ja: [
    {
      title: "[Amazon] 複数店舗の商品一括出品ワークフロー",
      description: "店舗Aで検証した出品手順を再利用し、独立環境の店舗Bへ複数SKUを通貨換算して高速一括登録。",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
      highlighted: true,
    },
    {
      title: "[Seedance2.5] 商品素材一括生成・目視承認",
      description: "参考画像からPromptを作成しSeedance2.5で3案生成。目視承認後にAmazon管理画面へ自動出品。",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$"],
    },
    {
      title: "[5大SNS横断] 自動コピー作成・一括投稿",
      description: "5つのブラウザタブを順次切り替え、素材アップロード・本文入力・公開まで超低Tokenで自動実行。",
      domains: ["(^|\\.)facebook\\.com$", "(^|\\.)x\\.com$"],
    },
  ],
  ko: [
    {
      title: "[Amazon] 멀티 스토어 상품 일괄 등록",
      description: "스토어 A에서 검증된 등록 절차를 독립 환경의 스토어 B에 여러 SKU로 통화 환산 후 초고속 일괄 등록합니다.",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
      highlighted: true,
    },
    {
      title: "[Seedance2.5] 이커머스 소재 일괄 생성 및 검수",
      description: "참고 이미지로 프롬프트를 작성해 Seedance2.5 시안 3종 생성 후 사람 승인 거쳐 업로드합니다.",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$"],
    },
    {
      title: "[5대 SNS 통합] 자동 카피 작성 및 동시 발행",
      description: "5개 브라우저 탭을 차례로 전환하며 소재 업로드·맞춤 카피 입력·발행을 초저토큰으로 자동 처리합니다.",
      domains: ["(^|\\.)facebook\\.com$", "(^|\\.)x\\.com$"],
    },
  ],
};

const AMZ_TELE_COPY: Record<
  Locale,
  { modeExplore: string; modeReuse: string; savings: string; turboStrip: string }
> = {
  zh: {
    modeExplore: "AI 逐步推理",
    modeReuse: "⚡ 工作流直跑 · 2.5× 加速",
    savings: "省 97% Token",
    turboStrip: "⚡ 跳过重复 LLM DOM 思考 · 脚本高速批量入库",
  },
  en: {
    modeExplore: "AI Step Reasoning",
    modeReuse: "⚡ Workflow Replay · 2.5× Faster",
    savings: "-97% Tokens",
    turboStrip: "⚡ Skips repetitive LLM DOM loops · Turbo batch listing",
  },
  ja: {
    modeExplore: "AI ステップ推論",
    modeReuse: "⚡ ワークフロー直実行 · 2.5倍速",
    savings: "Token 97%削減",
    turboStrip: "⚡ 反復 LLM 推論をスキップ・高速一括出品",
  },
  ko: {
    modeExplore: "AI 단계 추론",
    modeReuse: "⚡ 워크플로우 직실행 · 2.5배속",
    savings: "토큰 97% 절감",
    turboStrip: "⚡ 반복 LLM 탐색 생략 · 초고속 일괄 등록",
  },
};

const BEATS_PER_STAGE = 10;
const STAGES_PER_SCENARIO = 3;
const TOTAL_FRAMES = STAGES_PER_SCENARIO * BEATS_PER_STAGE;
const BEAT_MS = 1000;
const motionQuery = "(prefers-reduced-motion: reduce)";
const ease = [0.22, 1, 0.36, 1] as const;

type Demo = HomeCopy["workflow"]["demo"];
export type WorkflowScenarioKey = "listing" | "social" | "seedance";

function subscribeMotionPreference(notify: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 10 4 4 8-9" />
    </svg>
  );
}

function Spark() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 2.5 11.6 8l5.4 1.7-5.4 1.7L10 17l-1.6-5.6L3 9.7 8.4 8Z" />
    </svg>
  );
}

function Cursor() {
  return (
    <svg viewBox="0 0 20 24" aria-hidden="true">
      <path d="m3 2 14 12-7 1-3 6Z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 2.8 4 5.2v4.4c0 3.6 2.4 5.8 6 7.6 3.6-1.8 6-4 6-7.6V5.2Z" />
      <path d="m7.5 10 1.7 1.7 3.4-3.8" />
    </svg>
  );
}

function Sidebar({ copy }: { copy: Demo }) {
  return (
    <aside className="wfc-sidebar" aria-hidden="true">
      <Image className="wfc-logo" src="/brand/webcross-horizontal.webp" alt="" width={1200} height={314} />
      <div className="wfc-side-group">
        <small>{copy.workspace}</small>
        <span>{copy.window}</span>
        <span className="is-current">{copy.assistant}</span>
      </div>
      <div className="wfc-side-group">
        <small>{copy.system}</small>
        <span>{copy.settings}</span>
        <span>{copy.guide}</span>
      </div>
      <div className="wfc-connections">
        <div>
          <strong>{copy.access}</strong>
          <span>＋</span>
        </div>
        <p>
          <i />
          WebSocket
          <small>○</small>
        </p>
        <p>
          <i />
          MCP
          <small>○</small>
        </p>
        <p className="is-ready">
          <i />
          CLI
          <small>●</small>
        </p>
      </div>
    </aside>
  );
}

function ClientTopbar({
  copy,
  stage,
  profile,
  tone,
}: {
  copy: Demo;
  stage: number;
  profile: WorkflowProfileMeta;
  tone: "store-a" | "store-b" | "social" | "seedance";
}) {
  const activeTab = stage === 0 ? 0 : stage === 1 ? 1 : 2;
  return (
    <div className="wfc-topbar" aria-hidden="true">
      <div className="wfc-history">
        <span>↶ {copy.history}</span>
        <span>＋ {copy.newChat}</span>
      </div>
      <div className="wfc-view-tabs">
        {copy.tabs.map((tab, index) => (
          <span className={activeTab === index ? "is-active" : ""} key={tab}>
            {tab}
          </span>
        ))}
      </div>
      <span className={`wfc-env-pill is-${tone}`}>
        <i />
        <b>{profile.store}</b>
        <small>{profile.badge}</small>
      </span>
    </div>
  );
}

function Composer({
  copy,
  text,
  active,
  busy,
  selectedSkill,
}: {
  copy: Demo;
  text: string;
  active: boolean;
  busy: boolean;
  selectedSkill?: { skill: string; script: string };
}) {
  return (
    <div className="wfc-composer" aria-hidden="true">
      <div className={`wfc-composer-input${active ? " is-typing" : ""}`} title={text || copy.composer}>
        <span>{text || copy.composer}</span>
        {active && <i />}
      </div>
      <div className="wfc-composer-tools">
        <span className="wfc-composer-plus">＋</span>
        {selectedSkill && (
          <>
            <span className="wfc-composer-skill">
              <b>SKILL</b>
              {selectedSkill.skill}
              <Check />
            </span>
            <span className="wfc-composer-script">
              <b>JS</b>
              {selectedSkill.script}
            </span>
          </>
        )}
        <span className="wfc-composer-mode">{copy.labels.composerMode}</span>
        <b className={`wfc-composer-send${active ? "" : busy ? " is-busy" : " is-idle"}`}>{busy ? "■" : "↑"}</b>
      </div>
    </div>
  );
}

function AgentThreadHeading() {
  return (
    <div className="wfc-thread-heading">
      <Image className="wfc-agent-avatar" src="/brand/webcross-icon.webp" alt="" width={28} height={21} />
      <strong>WebCross Agent</strong>
      <small>ONLINE</small>
    </div>
  );
}

function BrowserShell({
  favicon,
  faviconTone,
  url,
  tabTitle,
  profile,
  tone,
  children,
}: {
  favicon: string;
  faviconTone: "store-a" | "store-b" | "social" | "seedance";
  url: string;
  tabTitle: string;
  profile: WorkflowProfileMeta;
  tone: "store-a" | "store-b" | "social" | "seedance";
  children: React.ReactNode;
}) {
  return (
    <div className="wfc-research-browser">
      <div className="wfc-browser-chrome">
        <div className="wfc-browser-tabstrip">
          <div className="wfc-browser-tab">
            <i className={`wfc-tab-favicon is-${faviconTone}`}>{favicon}</i>
            <span>{tabTitle}</span>
            <b>×</b>
          </div>
          <span className="wfc-browser-newtab">＋</span>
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
            {url}
            <span className="wfc-address-star">☆</span>
          </div>
          <span className="wfc-browser-menu">⋯</span>
        </div>
      </div>
      <div className={`wfc-env-strip is-${tone}`} aria-hidden="true">
        <span className="wfc-env-dot" />
        <strong>{profile.store}</strong>
        <span>{profile.account}</span>
        <span>{profile.regionIp}</span>
        <small>{profile.fingerprint}</small>
      </div>
      {children}
    </div>
  );
}

function TaskChecklist({ steps, beat, doneAt }: { steps: readonly string[]; beat: number; doneAt: readonly number[] }) {
  return (
    <div className="wfc-task-checklist">
      {steps.map((step, index) => {
        const done = beat >= doneAt[index];
        const previous = index === 0 ? 0 : doneAt[index - 1];
        const active = beat >= previous && !done;
        return (
          <div className={`${done ? "is-done" : ""}${active ? " is-active" : ""}`} key={step}>
            <span>{done ? <Check /> : index + 1}</span>
            <p>{step}</p>
            {active && <i />}
          </div>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   Scenario 1: Authentic Amazon Seller Central (Store A -> Save -> Store B)
   ========================================================================== */

const AMZ_GALLERY_THUMBS = [
  "/demo/mug-packshot.webp",
  "/demo/mug-lifestyle.webp",
  "/demo/mug-steam.webp",
  "/demo/mug-packshot.webp",
  "/demo/mug-lifestyle.webp",
  "/demo/mug-steam.webp",
] as const;

const STORE_B_SKU_GALLERIES = [
  [
    "/demo/bottle-studio.webp",
    "/demo/bottle-outdoor.webp",
    "/demo/bottle-packshot.webp",
    "/demo/bottle-studio.webp",
    "/demo/bottle-outdoor.webp",
    "/demo/bottle-packshot.webp",
  ],
  [
    "/demo/mug-steam.webp",
    "/demo/mug-lifestyle.webp",
    "/demo/mug-packshot.webp",
    "/demo/mug-steam.webp",
    "/demo/mug-lifestyle.webp",
    "/demo/mug-packshot.webp",
  ],
  [
    "/demo/mug-lifestyle.webp",
    "/demo/mug-packshot.webp",
    "/demo/bottle-packshot.webp",
    "/demo/mug-lifestyle.webp",
    "/demo/mug-packshot.webp",
    "/demo/bottle-packshot.webp",
  ],
] as const;

const STORE_B_BULLETS: Record<Locale, [string, string, string]> = {
  zh: [
    "316 医用级不锈钢 · 24h 保冷 / 12h 保温 · 英国站直发",
    "高硼硅耐热玻璃 · 304 精滤网 · 冰箱侧门适配",
    "天然硅藻土瞬吸防滑 · 10cm 通用口径 · 礼盒 4 片装",
  ],
  en: [
    "316 stainless steel · 24h cold / 12h hot · UK FBA Ready",
    "Borosilicate carafe · 304 fine mesh · Fridge-door fit",
    "Fast-dry diatomite stone · 10cm diameter · Gift set of 4",
  ],
  ja: [
    "316ステンレス二重真空 · 保冷24h/保温12h · 英国FBA対応",
    "耐熱ホウケイ酸ガラス · 304微細フィルター · 冷蔵庫ポケット対応",
    "天然珪藻土で瞬間吸水 · 直径10cm · ギフト4枚セット",
  ],
  ko: [
    "316 스테인리스 진공 · 24시간 보냉/12시간 보온 · 영국 FBA",
    "내열 붕규산 유리 · 304 미세 필터 · 냉장고 도어 맞춤",
    "천연 규조토 순간 흡수 · 10cm 공용 · 기프트 4매 세트",
  ],
};

function AmazonHeader({ marketplace, section }: { marketplace: string; section: string }) {
  return (
    <div className="wfc-amz-header" aria-hidden="true">
      <div className="wfc-amz-brand">
        <span className="wfc-amz-burger">≡</span>
        <span className="wfc-amz-wordmark">
          <b>amazon</b>
          <i>seller central</i>
        </span>
      </div>
      <span className="wfc-amz-market">{marketplace}</span>
      <div className="wfc-amz-navlinks">
        <span className={section === "Catalog" ? "is-active" : ""}>Catalog</span>
        <span className={section === "Add via Upload" ? "is-active" : ""}>Inventory</span>
        <span>Orders</span>
      </div>
    </div>
  );
}

function StoreABrowser({
  data,
  stageTick,
  showReceipt = true,
}: {
  data: WorkflowListingScenario["storeA"];
  stageTick: number;
  showReceipt?: boolean;
}) {
  const shellRef = useRef<HTMLDivElement>(null);
  const filledCount = Math.min(data.fields.length, Math.floor(stageTick / 12) + 1);
  const uploadedCount = stageTick < 48 ? 0 : stageTick < 60 ? 3 : data.galleryFiles.length;
  const hoveringSubmit = stageTick >= 72 && stageTick < 86;
  const clickingSubmit = stageTick >= 78 && stageTick < 86;
  const submitted = showReceipt && stageTick >= 86;

  let cursorTarget: string | null = null;
  let cursorClicking = false;
  if (!submitted) {
    if (stageTick < 12) {
      cursorTarget = "amz-field-0";
      cursorClicking = stageTick >= 4;
    } else if (stageTick < 24) {
      cursorTarget = "amz-field-1";
      cursorClicking = stageTick >= 16;
    } else if (stageTick < 36) {
      cursorTarget = "amz-field-2";
      cursorClicking = stageTick >= 28;
    } else if (stageTick < 48) {
      cursorTarget = "amz-field-3";
      cursorClicking = stageTick >= 40;
    } else if (stageTick < 60) {
      cursorTarget = "amz-gallery-0";
      cursorClicking = stageTick >= 52;
    } else if (stageTick < 72) {
      cursorTarget = "amz-gallery-3";
      cursorClicking = stageTick >= 64;
    } else if (hoveringSubmit) {
      cursorTarget = "amz-submit";
      cursorClicking = clickingSubmit;
    }
  }

  return (
    <BrowserShell
      favicon="a"
      faviconTone="store-a"
      url={data.url}
      tabTitle={data.platformTitle}
      profile={data.profile}
      tone="store-a"
    >
      <div className="wfc-amz-shell" ref={shellRef}>
        <AmazonHeader marketplace="Harbor US | United States" section="Catalog" />

        <div className="wfc-amz-subbar">
          <div className="wfc-amz-tabs">
            <span className={stageTick < 24 ? "is-active" : ""}>Product Identity</span>
            <span className={stageTick >= 24 && stageTick < 48 ? "is-active" : ""}>Offer</span>
            <span className={stageTick >= 48 && stageTick < 72 ? "is-active" : ""}>Images</span>
            <span className={stageTick >= 72 ? "is-active" : ""}>Submit</span>
          </div>
          <span className={`wfc-amz-sku-pill${submitted ? " is-done" : ""}`}>
            {submitted ? data.receiptBadge : data.productSku.split("·")[0]}
          </span>
        </div>

        <div className="wfc-amz-body">
          <div className="wfc-amz-title-row">
            <strong>{data.productTitle}</strong>
            <small>{data.productSku}</small>
          </div>

          <div className="wfc-amz-fields">
            {data.fields.map((field, index) => {
              const filled = index < filledCount;
              const active = index === Math.floor(stageTick / 12) && stageTick < 48;
              return (
                <div
                  data-cursor-target={`amz-field-${index}`}
                  className={`wfc-amz-field${filled ? " is-filled" : ""}${active ? " is-active" : ""}`}
                  key={field.label}
                >
                  <small>
                    <i>*</i> {field.label}
                  </small>
                  <span>{filled ? field.value : "—"}</span>
                  {filled && <Check />}
                </div>
              );
            })}
          </div>

          <div className="wfc-amz-gallery">
            <div className="wfc-amz-gallery-head">
              <span>{data.galleryLabel}</span>
              <small>
                {uploadedCount}/{data.galleryFiles.length}
              </small>
            </div>
            <div className="wfc-amz-thumbs">
              {data.galleryFiles.map((file, index) => {
                const ready = index < uploadedCount;
                return (
                  <div
                    data-cursor-target={`amz-gallery-${index}`}
                    className={`wfc-amz-thumb${ready ? " is-ready" : ""}`}
                    key={file}
                  >
                    {ready ? (
                      <Image
                        src={AMZ_GALLERY_THUMBS[index]}
                        alt=""
                        width={64}
                        height={64}
                        unoptimized
                      />
                    ) : (
                      <span className="wfc-amz-thumb-empty">{index === 0 ? "MAIN" : `PT0${index}`}</span>
                    )}
                    <small>{index === 0 ? "MAIN" : file}</small>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="wfc-amz-footer">
            <span className="wfc-amz-draft-btn">Save as draft</span>
            <span
              data-cursor-target="amz-submit"
              className={`wfc-amz-submit${hoveringSubmit ? " is-hovered" : ""}${clickingSubmit || submitted ? " is-pressed" : ""}`}
            >
              {data.submitLabel}
            </span>
          </div>

          {submitted && (
            <motion.div className="wfc-seller-receipt" initial={false} animate={{ opacity: 1, y: 0 }}>
              <div className="wfc-receipt-check">
                <Check />
              </div>
              <div>
                <small>{data.receiptId}</small>
                <strong>{data.receiptTitle}</strong>
                <p>{data.receiptNote}</p>
              </div>
              <span>{data.receiptBadge}</span>
            </motion.div>
          )}
        </div>

        {!submitted && cursorTarget && (
          <WcTargetCursor
            containerRef={shellRef}
            targetId={cursorTarget}
            clicking={cursorClicking}
            offsetX={cursorTarget === "amz-submit" ? 0.5 : 0.56}
            offsetY={0.54}
          />
        )}
      </div>
    </BrowserShell>
  );
}

function ListingStoreAView({ scenario, stageTick }: { scenario: WorkflowListingScenario; stageTick: number }) {
  const data = scenario.storeA;
  const beat = Math.min(9, Math.floor((stageTick / 96) * 10));
  const doneAt = [2, 5, 7, 9] as const;
  const complete = stageTick >= 86;

  return (
    <div className="wfc-execute-view">
      <div className="wfc-agent-thread">
        <AgentThreadHeading />
        <div className="wfc-user-message">{scenario.prompts[0]}</div>
        <div className="wfc-agent-answer">
          <Image className="wfc-agent-avatar" src="/brand/webcross-icon.webp" alt="" width={28} height={21} />
          <div>
            <strong>{data.taskTitle}</strong>
            <p>{complete ? data.done : data.running}</p>
          </div>
        </div>
        <TaskChecklist steps={data.taskSteps} beat={complete ? 10 : beat} doneAt={doneAt} />
        {complete && (
          <motion.div className="wfc-agent-digest" initial={false} animate={{ opacity: 1 }}>
            <Spark />
            <span>{data.digestArchive}</span>
            <strong>{data.digestResult}</strong>
          </motion.div>
        )}
      </div>

      <StoreABrowser data={data} stageTick={stageTick} />
    </div>
  );
}

function ListingSaveView({
  scenario,
  locale,
  stageTick,
}: {
  scenario: WorkflowListingScenario;
  locale: Locale;
  stageTick: number;
}) {
  const save = scenario.save;
  if (stageTick >= 22) {
    return (
      <WcWorkbenchView
        locale={locale}
        cards={AMZ_WORKBENCH_CARDS[locale]}
        cursorBeat={stageTick >= 25 ? 7 : 5}
        targetRunNow={stageTick >= 25}
        clickingRun={stageTick >= 35}
      />
    );
  }

  const visibleLines = Math.min(save.script.length, Math.max(2, Math.floor((stageTick / 22) * (save.script.length + 2))));

  return (
    <div className="wfc-authoring-view">
      <div className="wfc-authoring-head">
        <div>
          <small>{save.headerEyebrow}</small>
          <h4>{save.workflowName}</h4>
        </div>
        <span className="wfc-authoring-status">
          <i />
          {save.generating}
        </span>
      </div>

      <div className="wfc-authoring-body">
        <div className="wfc-plan-panel">
          <div className="wfc-panel-label">{save.planLabel}</div>
          <div className="wfc-plan-list">
            {save.plan.map((item, index) => {
              const done = stageTick >= [3, 8, 13, 18][index];
              return (
                <div className={done ? "is-done" : ""} key={item.title}>
                  <span>{done ? <Check /> : `0${index + 1}`}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.note}</small>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="wfc-business-advice">
            <Spark />
            <p>{save.businessAdvice}</p>
          </div>
        </div>

        <div className="wfc-authoring-workspace">
          <div className="wfc-code-editor">
            <div className="wfc-code-tab">
              {save.files[1]}
              <span>×</span>
            </div>
            <div className="wfc-code-body">
              {save.script.map((line, index) => (
                <motion.div key={line} initial={false} animate={{ opacity: index < visibleLines ? 1 : 0.14 }}>
                  <span>{index + 1}</span>
                  <code>{line}</code>
                </motion.div>
              ))}
            </div>
            <div className="wfc-code-status">
              <span>JavaScript</span>
              <span>{visibleLines >= save.script.length ? "READY" : "WRITING..."}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ListingStoreBView({
  scenario,
  locale,
  runTicks,
}: {
  scenario: WorkflowListingScenario;
  locale: Locale;
  runTicks: number;
}) {
  const a = scenario.storeA;
  const b = scenario.storeB;
  const tele = AMZ_TELE_COPY[locale];
  const storeBRef = useRef<HTMLDivElement>(null);

  // 3 UK SKUs × 20 ticks (2.4s per SKU — 2.5×+ accelerated exact parity with Store A's Add-Product form)
  const TICKS_PER_SKU = 20;
  const skuCount = b.items.length;
  const allDone = runTicks >= skuCount * TICKS_PER_SKU;
  const activeSkuIdx = Math.min(skuCount - 1, Math.floor(runTicks / TICKS_PER_SKU));
  const skuTick = allDone ? TICKS_PER_SKU - 1 : runTicks % TICKS_PER_SKU;
  const currentSku = b.items[activeSkuIdx];
  const currentThumbs = STORE_B_SKU_GALLERIES[activeSkuIdx] ?? STORE_B_SKU_GALLERIES[0];
  const currentBullet = STORE_B_BULLETS[locale][activeSkuIdx] ?? STORE_B_BULLETS[locale][0];

  const beat = allDone ? 9 : Math.min(8, Math.floor((runTicks / (skuCount * TICKS_PER_SKU)) * 8) + 1);
  const doneAt = [1, 3, 6, 8] as const;

  // Same 4-stage Amazon form cadence as Store A (Product Identity -> Offer -> Images -> Submit), accelerated 2.5×
  const filledCount = allDone ? 4 : Math.min(4, Math.floor(skuTick / 2) + 1);
  const uploadedCount = allDone ? a.galleryFiles.length : skuTick < 8 ? 0 : skuTick < 10 ? 3 : a.galleryFiles.length;
  const hoveringSubmit = !allDone && skuTick >= 12 && skuTick < 16;
  const clickingSubmit = !allDone && skuTick >= 14 && skuTick < 16;
  const skuSubmitted = allDone || skuTick >= 16;

  const storeBFields = [
    { label: a.fields[0]?.label ?? "Product Title", value: currentSku.name },
    { label: a.fields[1]?.label ?? "SKU / Category", value: `${currentSku.sku} · Home & Kitchen` },
    { label: a.fields[2]?.label ?? "Price / Stock", value: `${currentSku.price} · ${currentSku.stock} · FBA UK` },
    { label: a.fields[3]?.label ?? "Key Bullets", value: currentBullet },
  ] as const;

  let cursorTarget: string | null = null;
  let cursorClicking = false;
  if (!allDone && !skuSubmitted) {
    if (skuTick < 2) {
      cursorTarget = "amz-b-field-0";
      cursorClicking = skuTick >= 1;
    } else if (skuTick < 4) {
      cursorTarget = "amz-b-field-1";
      cursorClicking = skuTick >= 3;
    } else if (skuTick < 6) {
      cursorTarget = "amz-b-field-2";
      cursorClicking = skuTick >= 5;
    } else if (skuTick < 8) {
      cursorTarget = "amz-b-field-3";
      cursorClicking = skuTick >= 7;
    } else if (skuTick < 10) {
      cursorTarget = "amz-b-gallery-0";
      cursorClicking = skuTick >= 9;
    } else if (skuTick < 12) {
      cursorTarget = "amz-b-gallery-3";
      cursorClicking = skuTick >= 11;
    } else if (hoveringSubmit) {
      cursorTarget = "amz-b-submit";
      cursorClicking = clickingSubmit;
    }
  }

  return (
    <div className="wfc-reuse-view">
      <div className="wfc-reuse-head">
        <div>
          <small>{b.platformTitle}</small>
          <h4>{b.runTitle}</h4>
        </div>
        <span className={allDone ? "is-complete" : ""}>{allDone ? b.complete : b.running}</span>
      </div>

      <div className="wfc-reuse-execute">
        <div className="wfc-script-thread">
          <div className="wfc-script-head">
            <span className="wfc-script-icon">JS</span>
            <div>
              <strong>{b.script}</strong>
              <small>SKILL · {b.skill}</small>
            </div>
            <span className={allDone ? "is-done" : ""}>{allDone ? <Check /> : "2.5×"}</span>
          </div>
          <div className="wfc-script-prompt">{scenario.prompts[2]}</div>
          <div className="wfc-script-log">
            {b.logLines.map((line) => (
              <span key={line}>
                <b>›</b> {line.replace(/^[›$]\s*/, "")}
              </span>
            ))}
          </div>
          <TaskChecklist steps={b.steps} beat={beat} doneAt={doneAt} />
          {allDone && (
            <motion.div className="wfc-script-output" initial={false} animate={{ opacity: 1 }}>
              <Check />
              <div>
                <strong>{b.resultTitle}</strong>
                <small>{b.resultNote}</small>
              </div>
            </motion.div>
          )}
        </div>

        <BrowserShell
          favicon="a"
          faviconTone="store-b"
          url="sellercentral.amazon.co.uk/catalog/add-product"
          tabTitle={b.platformTitle}
          profile={{ ...b.profile, store: tele.turboStrip }}
          tone="store-b"
        >
          <div className="wfc-amz-shell is-storeb-replay" ref={storeBRef}>
            <AmazonHeader marketplace="Harbor UK | United Kingdom" section="Catalog" />

            {/* Compact 3-SKU UK Batch Progress Bar above the exact same Store A Add-Product form */}
            <div className="wfc-amz-batch-strip" aria-hidden="true">
              {b.items.map((item, idx) => {
                const isItemDone = allDone || idx < activeSkuIdx || (idx === activeSkuIdx && skuSubmitted);
                const isItemActive = !allDone && idx === activeSkuIdx;
                return (
                  <span
                    key={item.sku}
                    className={`wfc-amz-batch-pill${isItemDone ? " is-done" : ""}${isItemActive ? " is-active" : ""}`}
                  >
                    <i>{isItemDone ? "✓" : idx + 1}</i>
                    <b>{item.sku}</b>
                    <em>{item.price}</em>
                  </span>
                );
              })}
            </div>

            <div className="wfc-amz-subbar">
              <div className="wfc-amz-tabs">
                <span className={!allDone && skuTick < 4 ? "is-active" : ""}>Product Identity</span>
                <span className={!allDone && skuTick >= 4 && skuTick < 8 ? "is-active" : ""}>Offer</span>
                <span className={!allDone && skuTick >= 8 && skuTick < 12 ? "is-active" : ""}>Images</span>
                <span className={allDone || skuTick >= 12 ? "is-active" : ""}>Submit</span>
              </div>
              <span className={`wfc-amz-sku-pill${skuSubmitted ? " is-done" : ""}`}>
                {skuSubmitted ? currentSku.doneState : `${activeSkuIdx + 1}/${skuCount} · ${currentSku.sku}`}
              </span>
            </div>

            <div className="wfc-amz-body">
              <div className="wfc-amz-title-row">
                <strong>{currentSku.name}</strong>
                <small>
                  {currentSku.sku} · {currentSku.price} · {currentSku.stock}
                </small>
              </div>

              <div className="wfc-amz-fields">
                {storeBFields.map((field, index) => {
                  const filled = index < filledCount;
                  const active = !allDone && index === Math.floor(skuTick / 2) && skuTick < 8;
                  return (
                    <div
                      data-cursor-target={`amz-b-field-${index}`}
                      className={`wfc-amz-field${filled ? " is-filled" : ""}${active ? " is-active" : ""}`}
                      key={`${currentSku.sku}-${field.label}`}
                    >
                      <small>
                        <i>*</i> {field.label}
                      </small>
                      <span>{filled ? field.value : "—"}</span>
                      {filled && <Check />}
                    </div>
                  );
                })}
              </div>

              <div className="wfc-amz-gallery">
                <div className="wfc-amz-gallery-head">
                  <span>{a.galleryLabel}</span>
                  <small>
                    {uploadedCount}/{a.galleryFiles.length}
                  </small>
                </div>
                <div className="wfc-amz-thumbs">
                  {a.galleryFiles.map((file, index) => {
                    const ready = index < uploadedCount;
                    return (
                      <div
                        data-cursor-target={`amz-b-gallery-${index}`}
                        className={`wfc-amz-thumb${ready ? " is-ready" : ""}`}
                        key={`${currentSku.sku}-${file}`}
                      >
                        {ready ? (
                          <Image src={currentThumbs[index]} alt="" width={64} height={64} unoptimized />
                        ) : (
                          <span className="wfc-amz-thumb-empty">{index === 0 ? "MAIN" : `PT0${index}`}</span>
                        )}
                        <small>{index === 0 ? "MAIN" : file}</small>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="wfc-amz-footer">
                <span className="wfc-amz-draft-btn">Save as draft</span>
                <span
                  data-cursor-target="amz-b-submit"
                  className={`wfc-amz-submit${hoveringSubmit ? " is-hovered" : ""}${clickingSubmit || skuSubmitted ? " is-pressed" : ""}`}
                >
                  {a.submitLabel}
                </span>
              </div>

              {skuSubmitted && (
                <motion.div className="wfc-seller-receipt" initial={false} animate={{ opacity: 1, y: 0 }}>
                  <div className="wfc-receipt-check">
                    <Check />
                  </div>
                  <div>
                    <small>{allDone ? b.exportLabel : `${activeSkuIdx + 1}/${skuCount} · ${currentSku.sku}`}</small>
                    <strong>{allDone ? b.resultTitle : `${currentSku.name} · ${currentSku.doneState}`}</strong>
                    <p>{allDone ? b.resultNote : `${currentSku.price} · ${currentSku.stock} · FBA UK`}</p>
                  </div>
                  <span>{allDone ? "3/3 CSV" : currentSku.doneState}</span>
                </motion.div>
              )}
            </div>

            {!allDone && cursorTarget && (
              <WcTargetCursor
                containerRef={storeBRef}
                targetId={cursorTarget}
                clicking={cursorClicking}
                fast={true}
                offsetX={cursorTarget === "amz-b-submit" ? 0.5 : 0.56}
                offsetY={0.54}
              />
            )}
          </div>
        </BrowserShell>
      </div>
    </div>
  );
}

/* ==========================================================================
   Scenario 2: Authentic Instagram UI (Comments -> Reply Drafts -> Direct DMs)
   ========================================================================== */

const socialCursor = [
  [66, 26],
  [66, 36],
  [64, 52],
  [64, 66],
  [64, 80],
  [78, 42],
  [78, 74],
  [82, 86],
  [82, 86],
  [82, 86],
] as const;

function InstagramRail({ active }: { active: "post" | "dm" }) {
  return (
    <div className="wfc-ig-rail" aria-hidden="true">
      <span className="wfc-ig-mark">
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className={active === "post" ? "is-active" : ""}>
        <svg viewBox="0 0 20 20">
          <path d="M3.5 9.5 10 4l6.5 5.5v7h-4.5v-4.5h-4v4.5H3.5Z" />
        </svg>
      </span>
      <span>
        <svg viewBox="0 0 20 20">
          <circle cx="9" cy="9" r="5" />
          <path d="m13 13 3.5 3.5" />
        </svg>
      </span>
      <span className={active === "dm" ? "is-active" : ""}>
        <svg viewBox="0 0 20 20">
          <path d="M16.5 4.5 9.5 11.5M16.5 4.5l-4.5 12-2.5-5-5-2.5Z" />
        </svg>
      </span>
      <span>
        <svg viewBox="0 0 20 20">
          <path d="M10 16.2s-6-3.7-6-8a3.4 3.4 0 0 1 6-2.2 3.4 3.4 0 0 1 6 2.2c0 4.3-6 8-6 8Z" />
        </svg>
      </span>
    </div>
  );
}

function SocialCaptureView({ scenario, beat }: { scenario: WorkflowSocialScenario; beat: number }) {
  const c = scenario.capture;
  const doneAt = [2, 4, 6, 7] as const;
  const complete = beat >= 7;
  const scannedCount = Math.min(c.comments.length, Math.max(0, beat));
  const point = socialCursor[Math.min(beat, socialCursor.length - 1)];

  return (
    <div className="wfc-execute-view">
      <div className="wfc-agent-thread">
        <AgentThreadHeading />
        {beat >= 1 && (
          <motion.div className="wfc-user-message" initial={false} animate={{ opacity: 1 }}>
            {scenario.prompts[0]}
          </motion.div>
        )}
        <div className="wfc-agent-answer">
          <Image className="wfc-agent-avatar" src="/brand/webcross-icon.webp" alt="" width={28} height={21} />
          <div>
            <strong>{c.taskTitle}</strong>
            <p>{complete ? c.done : c.running}</p>
          </div>
        </div>
        <TaskChecklist steps={c.taskSteps} beat={beat} doneAt={doneAt} />
        {complete && (
          <motion.div className="wfc-agent-digest" initial={false} animate={{ opacity: 1 }}>
            <Spark />
            <span>{c.digestFound}</span>
            <strong>{c.digestNext}</strong>
          </motion.div>
        )}
      </div>

      <BrowserShell
        favicon="IG"
        faviconTone="social"
        url={c.url}
        tabTitle={`Instagram · ${c.postBadge}`}
        profile={scenario.profile}
        tone="social"
      >
        <div className="wfc-ig-shell">
          <InstagramRail active="post" />

          <div className="wfc-ig-post-split">
            <div className="wfc-ig-media">
              <div className="wfc-ig-media-photo">
                <Image src="/demo/mug-lifestyle.webp" alt="" fill sizes="260px" unoptimized />
                <span className="wfc-ig-media-tag">@harbor.studio</span>
              </div>
              <div className="wfc-ig-media-actions">
                <div className="wfc-ig-icons">
                  <span className="is-heart">♥</span>
                  <span>◯</span>
                  <span>➤</span>
                  <span className="is-save">口</span>
                </div>
                <strong>{c.postTitle}</strong>
                <small>{c.postStats}</small>
              </div>
            </div>

            <div className="wfc-ig-comments-pane">
              <div className="wfc-ig-author-bar">
                <span className="wfc-ig-ring">
                  <b>H</b>
                </span>
                <div>
                  <strong>
                    harbor.studio <i className="wfc-ig-verified">✓</i>
                  </strong>
                  <small>Instagram</small>
                </div>
                <span className="wfc-ig-more">•••</span>
              </div>

              <div className="wfc-ig-comment-list">
                {c.comments.map((comment, index) => {
                  const scanned = index < scannedCount;
                  const cls = !scanned ? "" : comment.isInquiry ? " is-inquiry" : " is-skip";
                  return (
                    <article className={`wfc-ig-comment${cls}`} key={comment.handle}>
                      <span className={`wfc-ig-avatar${comment.isInquiry ? " is-ring" : ""}`}>
                        {comment.author.slice(0, 1)}
                      </span>
                      <div className="wfc-ig-comment-body">
                        <header>
                          <strong>{comment.handle.replace(/^@/, "")}</strong>
                          <small>{comment.time}</small>
                          {scanned && (
                            <span className={`wfc-comment-tag${comment.isInquiry ? " is-inquiry" : " is-skip"}`}>
                              {comment.isInquiry ? comment.intentTag : c.skipTag}
                            </span>
                          )}
                        </header>
                        <p>{comment.text}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {!complete && (
            <motion.div
              className="wfc-agent-cursor"
              aria-hidden="true"
              animate={{ left: `${point[0]}%`, top: `${point[1]}%` }}
              transition={{ duration: 0.65, ease }}
            >
              <Cursor />
              <span>AI</span>
            </motion.div>
          )}
        </div>
      </BrowserShell>
    </div>
  );
}

function SocialDraftsView({ scenario, beat }: { scenario: WorkflowSocialScenario; beat: number }) {
  const d = scenario.drafts;
  const ready = beat >= 7;
  const doneAt = [2, 4, 6, 7] as const;

  return (
    <div className="wfc-authoring-view">
      <div className="wfc-authoring-head">
        <div>
          <small>{d.headerEyebrow}</small>
          <h4>{d.title}</h4>
        </div>
        <span className={`wfc-authoring-status${ready ? " is-saved" : " is-testing"}`}>
          {ready ? <Check /> : <i />}
          {ready ? d.statusReady : d.statusGenerating}
        </span>
      </div>

      <div className="wfc-authoring-body">
        <div className="wfc-plan-panel">
          <div className="wfc-panel-label">{d.taskTitle}</div>
          <TaskChecklist steps={d.steps} beat={beat} doneAt={doneAt} />
          <div className="wfc-guardrail-box">
            <ShieldIcon />
            <div>
              <strong>{d.guardLabel}</strong>
              <p>{d.guardNote}</p>
            </div>
          </div>
        </div>

        <div className="wfc-ig-drafts-workspace">
          <div className="wfc-ig-draft-head">
            <Image src="/demo/mug-lifestyle.webp" alt="" width={28} height={28} unoptimized />
            <div>
              <strong>Instagram · @harbor.studio</strong>
              <small>{scenario.capture.postTitle}</small>
            </div>
            <span className={`wfc-draft-badge${ready ? " is-approved" : ""}`}>
              {ready ? d.approvedBadge : d.draftBadge}
            </span>
          </div>

          <div className="wfc-drafts-list">
            {d.items.map((item, index) => {
              const visible = beat >= 1 + index * 2;
              const itemReady = beat >= 2 + index * 2;
              return (
                <motion.article
                  className={`wfc-draft-card${visible ? " is-visible" : ""}${itemReady ? " is-ready" : ""}`}
                  key={item.handle}
                  initial={false}
                  animate={{ opacity: visible ? 1 : 0.35 }}
                >
                  <div className="wfc-draft-top">
                    <span className="wfc-ig-mini-dot" />
                    <strong>{item.handle}</strong>
                    <span className="wfc-draft-intent">{item.intent}</span>
                    <span className={`wfc-draft-badge${ready ? " is-approved" : ""}`}>
                      {ready ? d.approvedBadge : d.draftBadge}
                    </span>
                  </div>
                  <p className="wfc-draft-quote">“{item.commentSnippet}”</p>
                  <div className="wfc-draft-reply">
                    <span>IG</span>
                    <p>{visible ? item.draftReply : "..."}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialDmView({ scenario, beat }: { scenario: WorkflowSocialScenario; beat: number }) {
  const dm = scenario.dm;
  const sent = beat >= 1;
  const complete = beat >= 8;
  const doneAt = [2, 4, 6, 8] as const;
  const activeThreadIndex = beat >= 5 ? 1 : 0;
  const activeThread = dm.threads[activeThreadIndex];
  const replySentForThread = activeThreadIndex === 0 ? beat >= 3 : beat >= 6;

  return (
    <div className="wfc-reuse-view">
      <div className="wfc-reuse-head">
        <div>
          <small>Instagram Direct · {dm.inboxTitle}</small>
          <h4>{dm.runTitle}</h4>
        </div>
        <span className={complete ? "is-complete" : ""}>{complete ? dm.complete : sent ? dm.running : dm.enterHint}</span>
      </div>

      <div className="wfc-reuse-execute">
        <div className="wfc-script-thread">
          <div className="wfc-script-head">
            <span className="wfc-script-icon">JS</span>
            <div>
              <strong>{dm.script}</strong>
              <small>SKILL · {dm.skill}</small>
            </div>
            <span className={complete ? "is-done" : ""}>{complete ? <Check /> : "RUNNING"}</span>
          </div>
          {sent && (
            <motion.div className="wfc-script-prompt" initial={false} animate={{ opacity: 1 }}>
              {scenario.prompts[2]}
            </motion.div>
          )}
          <div className="wfc-script-log">
            {dm.logLines.map((line) => (
              <span key={line}>
                <b>›</b> {line.replace(/^[›$]\s*/, "")}
              </span>
            ))}
          </div>
          <TaskChecklist steps={dm.steps} beat={beat} doneAt={doneAt} />
          {complete && (
            <motion.div className="wfc-script-output" initial={false} animate={{ opacity: 1 }}>
              <Check />
              <div>
                <strong>{dm.summaryTitle}</strong>
                <small>{dm.summaryNote}</small>
              </div>
            </motion.div>
          )}
        </div>

        <BrowserShell
          favicon="IG"
          faviconTone="social"
          url={dm.url}
          tabTitle={`Instagram · ${dm.inboxTitle}`}
          profile={scenario.profile}
          tone="social"
        >
          <div className="wfc-ig-shell">
            <InstagramRail active="dm" />

            <div className="wfc-dm-ui">
              <div className="wfc-dm-list">
                <div className="wfc-dm-list-head">
                  <strong>harbor.studio</strong>
                  <span>{dm.inboxBadge}</span>
                </div>
                {dm.threads.map((thread, index) => {
                  const isActive = index === activeThreadIndex;
                  const threadSent = index === 0 ? beat >= 3 : beat >= 6;
                  return (
                    <div className={`wfc-dm-thread-item${isActive ? " is-active" : ""}`} key={thread.handle}>
                      <span className="wfc-ig-ring is-sm">
                        <b>{thread.name.slice(0, 1)}</b>
                      </span>
                      <div>
                        <strong>{thread.handle.replace(/^@/, "")}</strong>
                        <small>{thread.tag}</small>
                      </div>
                      {threadSent ? (
                        <span className="wfc-dm-sent-mark">
                          <Check />
                        </span>
                      ) : (
                        <span className="wfc-ig-unread-dot" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="wfc-dm-chat">
                <div className="wfc-ig-chat-top">
                  <span className="wfc-ig-ring is-sm">
                    <b>{activeThread.name.slice(0, 1)}</b>
                  </span>
                  <div>
                    <strong>{activeThread.name}</strong>
                    <small>{activeThread.handle} · Active now</small>
                  </div>
                </div>

                <div className="wfc-dm-context">
                  <span>{dm.linkedContextLabel}</span>
                  <p>{activeThread.linkedComment}</p>
                </div>

                <div className="wfc-dm-messages">
                  <div className="wfc-dm-bubble is-inbound">
                    <small>
                      {activeThread.handle} · {activeThread.time}
                    </small>
                    <p>{activeThread.inboundMessage}</p>
                  </div>

                  {beat >= 1 && (
                    <motion.div
                      className={`wfc-dm-bubble is-ig-outbound${replySentForThread ? " is-sent" : ""}`}
                      initial={false}
                      animate={{ opacity: 1 }}
                    >
                      <small>
                        WebCross AI · {replySentForThread ? dm.replyStatusSent : dm.replyStatusDraft}
                      </small>
                      <p>{activeThread.replyMessage}</p>
                    </motion.div>
                  )}
                </div>

                {complete ? (
                  <motion.div className="wfc-dm-crm-bar" initial={false} animate={{ opacity: 1 }}>
                    <Check />
                    <span>{dm.summaryNote}</span>
                    <b>{dm.crmBadge}</b>
                  </motion.div>
                ) : (
                  <div className="wfc-ig-dm-input">
                    <span>Message...</span>
                    <b>Send</b>
                  </div>
                )}
              </div>
            </div>
          </div>
        </BrowserShell>
      </div>
    </div>
  );
}

/* ==========================================================================
   Scenario 3: ByteDance Seedance Visual Studio (Prompt -> Generate -> Human Review -> Upload -> Save -> Reuse)
   ========================================================================== */

function SeedanceStudioBrowser({
  profile,
  url,
  studioName,
  modelBadge,
  modeTabs,
  promptLabel,
  aiPrompt,
  candidates,
  reviewTitle,
  reviewAction,
  uploadedToast,
  beat,
  showUploadToast = true,
  flowBadges,
}: {
  profile: WorkflowProfileMeta;
  url: string;
  studioName: string;
  modelBadge?: string;
  modeTabs?: [string, string];
  promptLabel: string;
  aiPrompt: string;
  candidates: WorkflowSeedanceScenario["generate"]["candidates"];
  reviewTitle: string;
  reviewAction?: string;
  uploadedToast: string;
  beat: number;
  showUploadToast?: boolean;
  flowBadges?: [string, string, string, string];
}) {
  const generatedCount = Math.min(3, beat + 1);
  const reviewing = beat >= 4;
  const approved = beat >= 6;

  return (
    <BrowserShell
      favicon="SD"
      faviconTone="seedance"
      url={url}
      tabTitle={studioName}
      profile={profile}
      tone="seedance"
    >
      <div className={`wfc-sd-ui${flowBadges ? " has-flow" : ""}`}>
        <div className="wfc-sd-topbar">
          <div className="wfc-sd-brand">
            <span className="wfc-sd-logo">
              <Spark />
            </span>
            <strong>{studioName}</strong>
          </div>
          {modeTabs ? (
            <div className="wfc-sd-modes">
              <span className="is-active">{modeTabs[0]}</span>
              <span>{modeTabs[1]}</span>
            </div>
          ) : (
            modelBadge && <span className="wfc-sd-model">{modelBadge}</span>
          )}
          {modelBadge && modeTabs && <span className="wfc-sd-model">{modelBadge}</span>}
        </div>

        {flowBadges && (
          <div className="wfc-sd-flow-strip">
            {flowBadges.map((badge, index) => {
              const activeStep = beat < 1 ? 0 : beat < 4 ? 1 : beat < 6 ? 2 : 3;
              const isDone = index < activeStep || (index === 3 && beat >= 7);
              const isCurrent = index === activeStep && !isDone;
              return (
                <span className={`${isDone ? "is-done" : ""}${isCurrent ? " is-active" : ""}`} key={badge}>
                  <b>{isDone ? "✓" : index + 1}</b>
                  {badge}
                </span>
              );
            })}
          </div>
        )}

        <div className="wfc-sd-prompt-box">
          <div className="wfc-sd-prompt-head">
            <Spark />
            <span>{promptLabel}</span>
            <small>{beat >= 1 ? "READY" : "WRITING..."}</small>
          </div>
          <p>{aiPrompt}</p>
        </div>

        <div className="wfc-sd-grid">
          {candidates.map((item, index) => {
            const ready = index < generatedCount;
            const showDecision = reviewing && ready;
            const isPicked = showDecision && item.approved;
            const isSkipped = showDecision && !item.approved;
            return (
              <div
                className={`wfc-sd-card${ready ? " is-ready" : ""}${isPicked ? " is-approved" : ""}${isSkipped ? " is-rejected" : ""}`}
                key={item.label}
              >
                <div className="wfc-sd-thumb">
                  {ready ? (
                    <Image src={item.image} alt="" fill sizes="180px" unoptimized />
                  ) : (
                    <div className="wfc-sd-shimmer" />
                  )}
                  <span className="wfc-sd-kind">{item.kind}</span>
                  {showDecision && (
                    <span className={`wfc-sd-decision${item.approved ? " is-approved" : " is-rejected"}`}>
                      {item.approved ? (
                        <>
                          <Check />
                          {item.approvedTag}
                        </>
                      ) : (
                        item.rejectedTag
                      )}
                    </span>
                  )}
                </div>
                <small>{item.label}</small>
              </div>
            );
          })}
        </div>

        {showUploadToast && approved ? (
          <motion.div className="wfc-sd-upload-bar" initial={false} animate={{ opacity: 1 }}>
            <Check />
            <span>{uploadedToast}</span>
            <b>Amazon</b>
          </motion.div>
        ) : (
          <div className={`wfc-sd-review-bar${reviewing ? " is-waiting" : ""}`}>
            <ShieldIcon />
            <span>{reviewTitle}</span>
            {reviewAction && <b>{reviewAction}</b>}
          </div>
        )}
      </div>
    </BrowserShell>
  );
}

function SeedanceGenerateView({ scenario, beat }: { scenario: WorkflowSeedanceScenario; beat: number }) {
  const g = scenario.generate;
  const doneAt = [2, 4, 6, 8] as const;
  const complete = beat >= 8;

  return (
    <div className="wfc-execute-view">
      <div className="wfc-agent-thread">
        <AgentThreadHeading />
        {beat >= 1 && (
          <motion.div className="wfc-user-message" initial={false} animate={{ opacity: 1 }}>
            {scenario.prompts[0]}
          </motion.div>
        )}
        <div className="wfc-agent-answer">
          <Image className="wfc-agent-avatar" src="/brand/webcross-icon.webp" alt="" width={28} height={21} />
          <div>
            <strong>{g.taskTitle}</strong>
            <p>{complete ? g.done : g.running}</p>
          </div>
        </div>
        <TaskChecklist steps={g.taskSteps} beat={beat} doneAt={doneAt} />
        {complete && (
          <motion.div className="wfc-agent-digest" initial={false} animate={{ opacity: 1 }}>
            <Spark />
            <span>{g.digestLeft}</span>
            <strong>{g.digestRight}</strong>
          </motion.div>
        )}
      </div>

      <SeedanceStudioBrowser
        profile={scenario.profile}
        url={g.url}
        studioName={g.studioName}
        modelBadge={g.modelBadge}
        modeTabs={g.modeTabs}
        promptLabel={g.promptLabel}
        aiPrompt={g.aiPrompt}
        candidates={g.candidates}
        reviewTitle={g.reviewTitle}
        reviewAction={g.reviewAction}
        uploadedToast={g.uploadedToast}
        beat={beat}
      />
    </div>
  );
}

function SeedanceSaveView({
  scenario,
  deliveryLabel,
  beat,
}: {
  scenario: WorkflowSeedanceScenario;
  deliveryLabel: string;
  beat: number;
}) {
  const save = scenario.save;
  const visibleLines = Math.min(save.script.length, (beat + 1) * 2);
  const testing = beat >= 5 && beat < 8;
  const saved = beat >= 8;

  return (
    <div className="wfc-authoring-view">
      <div className="wfc-authoring-head">
        <div>
          <small>{save.headerEyebrow}</small>
          <h4>{save.workflowName}</h4>
        </div>
        <span className={`wfc-authoring-status${testing ? " is-testing" : ""}${saved ? " is-saved" : ""}`}>
          {saved ? <Check /> : <i />}
          {saved ? save.saved : testing ? save.testing : save.generating}
        </span>
      </div>

      <div className="wfc-authoring-body">
        <div className="wfc-plan-panel">
          <div className="wfc-panel-label">{save.planLabel}</div>
          <div className="wfc-plan-list">
            {save.plan.map((item, index) => {
              const done = beat >= [1, 3, 7, 8][index];
              return (
                <div className={done ? "is-done" : ""} key={item.title}>
                  <span>{done ? <Check /> : `0${index + 1}`}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.note}</small>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="wfc-business-advice">
            <Spark />
            <p>{save.businessAdvice}</p>
          </div>
        </div>

        <div className="wfc-authoring-workspace">
          {saved ? (
            <motion.div className="wfc-skill-delivery" initial={false} animate={{ opacity: 1, scale: 1 }}>
              <span className="wfc-delivery-icon">
                <Check />
              </span>
              <small>{save.deliveryEyebrow}</small>
              <h4>{save.workflowName}</h4>
              <p>{save.deliveryCaption}</p>
              <div className="wfc-delivery-files">
                {save.files.map((file, index) => (
                  <span className={index === 1 ? "is-current" : ""} key={file}>
                    {index === 1 ? "JS" : index === 2 ? "MD" : "TS"} {file}
                  </span>
                ))}
              </div>
              <span className="wfc-delivery-caption">{deliveryLabel}</span>
            </motion.div>
          ) : testing ? (
            <SeedanceStudioBrowser
              profile={scenario.profile}
              url={scenario.generate.url}
              studioName={scenario.generate.studioName}
              modelBadge={scenario.generate.modelBadge}
              promptLabel={scenario.generate.promptLabel}
              aiPrompt={scenario.generate.aiPrompt}
              candidates={scenario.generate.candidates}
              reviewTitle={scenario.generate.reviewTitle}
              uploadedToast={scenario.generate.uploadedToast}
              beat={6}
              showUploadToast={false}
            />
          ) : (
            <div className="wfc-code-editor">
              <div className="wfc-code-tab">
                {save.files[1]}
                <span>×</span>
              </div>
              <div className="wfc-code-body">
                {save.script.map((line, index) => (
                  <motion.div key={line} initial={false} animate={{ opacity: index < visibleLines ? 1 : 0.14 }}>
                    <span>{index + 1}</span>
                    <code>{line}</code>
                  </motion.div>
                ))}
                <motion.i
                  animate={{ opacity: visibleLines < save.script.length ? [1, 0, 1] : 0 }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                />
              </div>
              <div className="wfc-code-status">
                <span>JavaScript</span>
                <span>{visibleLines >= save.script.length ? "READY" : "WRITING..."}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SeedanceReuseView({ scenario, beat }: { scenario: WorkflowSeedanceScenario; beat: number }) {
  const r = scenario.reuse;
  const sent = beat >= 1;
  const complete = beat >= 8;
  const doneAt = [2, 4, 6, 8] as const;

  return (
    <div className="wfc-reuse-view">
      <div className="wfc-reuse-head">
        <div>
          <small>{r.studioName}</small>
          <h4>{r.runTitle}</h4>
        </div>
        <span className={complete ? "is-complete" : ""}>{complete ? r.complete : sent ? r.running : r.enterHint}</span>
      </div>

      <div className="wfc-reuse-execute">
        <div className="wfc-script-thread">
          <div className="wfc-script-head">
            <span className="wfc-script-icon">JS</span>
            <div>
              <strong>{r.script}</strong>
              <small>SKILL · {r.skill}</small>
            </div>
            <span className={complete ? "is-done" : ""}>{complete ? <Check /> : "RUNNING"}</span>
          </div>
          {sent && (
            <motion.div className="wfc-script-prompt" initial={false} animate={{ opacity: 1 }}>
              {scenario.prompts[2]}
            </motion.div>
          )}
          <div className="wfc-script-log">
            {r.logLines.map((line) => (
              <span key={line}>
                <b>›</b> {line.replace(/^[›$]\s*/, "")}
              </span>
            ))}
          </div>
          <TaskChecklist steps={r.steps} beat={beat} doneAt={doneAt} />
          {complete && (
            <motion.div className="wfc-script-output" initial={false} animate={{ opacity: 1 }}>
              <Check />
              <div>
                <strong>{r.resultTitle}</strong>
                <small>{r.resultNote}</small>
              </div>
            </motion.div>
          )}
        </div>

        <SeedanceStudioBrowser
          profile={scenario.profile}
          url={r.url}
          studioName={r.studioName}
          promptLabel={r.aiPromptLabel}
          aiPrompt={r.aiPrompt}
          candidates={r.candidates}
          reviewTitle={beat >= 7 ? r.humanGateApproved : r.humanGateWaiting}
          uploadedToast={r.uploadSummary}
          beat={beat}
          flowBadges={r.flowBadges}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
   Main WorkflowDemo — renders one dedicated full-screen workflow band
   ========================================================================== */

export function WorkflowDemo({
  copy,
  locale = "zh",
  scenario = "listing",
  registerJump,
  onStageChange,
}: {
  copy: HomeCopy;
  locale?: Locale;
  scenario?: WorkflowScenarioKey;
  registerJump?: (fn: ((stage: number) => void) | null) => void;
  onStageChange?: (stage: number) => void;
}) {
  const reduceMotion = useSyncExternalStore(
    subscribeMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const [frame, setFrame] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const demo = copy.workflow.demo;

  const isListing = scenario === "listing";
  const stage: 0 | 1 | 2 = isListing
    ? frame < LISTING_STAGE_OFFSETS[1]
      ? 0
      : frame < LISTING_STAGE_OFFSETS[2]
        ? 1
        : 2
    : ((Math.floor(frame / BEATS_PER_STAGE) % STAGES_PER_SCENARIO) as 0 | 1 | 2);

  const stageTick = isListing ? frame - LISTING_STAGE_OFFSETS[stage] : 0;
  const stageTotal = isListing ? LISTING_STAGE_TICKS[stage] : BEATS_PER_STAGE;
  const stageProgress = isListing
    ? reduceMotion
      ? 0.85
      : Math.min(1, stageTick / stageTotal)
    : ((reduceMotion ? BEATS_PER_STAGE - 1 : frame % BEATS_PER_STAGE) + 1) / BEATS_PER_STAGE;

  const beat = reduceMotion ? BEATS_PER_STAGE - 1 : frame % BEATS_PER_STAGE;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const stageScale = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 1 : 0.955, 1]);
  const stageY = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 22, 0]);

  useEffect(() => {
    onStageChange?.(stage);
  }, [stage, onStageChange]);

  useEffect(() => {
    registerJump?.((nextStage) =>
      setFrame(isListing ? LISTING_STAGE_OFFSETS[nextStage] ?? 0 : nextStage * BEATS_PER_STAGE),
    );
    return () => registerJump?.(null);
  }, [registerJump, isListing]);

  useEffect(() => {
    const node = panelRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0,
      rootMargin: "120px 0px",
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const intervalMs = isListing ? LISTING_TICK_MS : BEAT_MS;
    const total = isListing ? LISTING_TOTAL_TICKS : TOTAL_FRAMES;
    const timer = window.setInterval(() => {
      setFrame((current) => (current + 1) % total);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [inView, reduceMotion, isListing]);

  const selectStage = (index: number) => {
    setFrame(isListing ? LISTING_STAGE_OFFSETS[index] ?? 0 : index * BEATS_PER_STAGE);
  };

  const sectionTitle =
    scenario === "listing"
      ? copy.workflow.title
      : scenario === "social"
        ? demo.scenarios.social.sectionTitle
        : demo.scenarios.seedance.sectionTitle;

  const sectionSubtitle =
    scenario === "listing"
      ? copy.workflow.subtitle
      : scenario === "social"
        ? demo.scenarios.social.sectionSubtitle
        : demo.scenarios.seedance.sectionSubtitle;

  const activeScenario =
    scenario === "listing"
      ? demo.scenarios.listing
      : scenario === "social"
        ? demo.scenarios.social
        : demo.scenarios.seedance;

  const steps = activeScenario.steps;
  const prompt = activeScenario.prompts[stage];
  const typedLength = beat >= 2 ? 0 : Math.ceil(prompt.length * ((beat + 1) / 2));
  const busy = beat >= 1 && beat < 8;

  // Listing-specific stage choreography (exact parity with Seedance2.5 & Omnichannel)
  const listingNewSession = isListing && stage === 2 && stageTick < 18;
  const listingRunTicks = isListing && stage === 2 ? Math.max(0, stageTick - 18) : 0;
  const listingActiveTab: 0 | 1 | 2 | 3 =
    stage === 0 ? 0 : stage === 1 ? (stageTick >= 22 ? 3 : 1) : listingNewSession ? 0 : 2;
  const tele = AMZ_TELE_COPY[locale];
  const listingTelemetry: WcTelemetryBar | undefined = isListing
    ? stage === 0
      ? {
          mode: tele.modeExplore,
          elapsed: `${(2.1 + stageProgress * 32.7).toFixed(1)}s`,
          tokens: `${(1.6 + stageProgress * 13.6).toFixed(1)}k tok`,
        }
      : stage === 2 && !listingNewSession
        ? {
            mode: tele.modeReuse,
          elapsed: `${(0.4 + Math.min(1, listingRunTicks / 60) * 3.4).toFixed(1)}s (-89%)`,
          tokens: `${Math.round(140 + Math.min(1, listingRunTicks / 60) * 340)} tok`,
            savingsBadge: tele.savings,
            fast: true,
          }
        : undefined
    : undefined;

  const topbarProfile =
    scenario === "listing"
      ? stage === 2
        ? demo.scenarios.listing.storeB.profile
        : demo.scenarios.listing.storeA.profile
      : scenario === "social"
        ? demo.scenarios.social.profile
        : demo.scenarios.seedance.profile;

  const topbarTone: "store-a" | "store-b" | "social" | "seedance" =
    scenario === "listing"
      ? stage === 2
        ? "store-b"
        : "store-a"
      : scenario === "social"
        ? "social"
        : "seedance";

  const selectedSkill =
    stage === 2
      ? scenario === "listing"
        ? { skill: demo.scenarios.listing.storeB.skill, script: demo.scenarios.listing.storeB.script }
        : scenario === "social"
          ? { skill: demo.scenarios.social.dm.skill, script: demo.scenarios.social.dm.script }
          : { skill: demo.scenarios.seedance.reuse.skill, script: demo.scenarios.seedance.reuse.script }
      : undefined;

  const sectionId = scenario === "listing" ? "workflow" : `workflow-${scenario}`;
  const titleId = `${sectionId}-title`;
  const panelId = `${sectionId}-panel`;
  const accentLabel =
    scenario === "listing" ? "Amazon Seller" : scenario === "social" ? "Instagram" : "Seedance2.5";

  return (
    <section
      className="scene-band scene-listing-theater workflow-section"
      id={sectionId}
      ref={sectionRef}
      aria-labelledby={titleId}
    >
      <div className="scene-inner">
        <motion.header
          className="editorial-heading is-split"
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease }}
        >
          <div>
            <span className="editorial-accent-word">{accentLabel}</span>
            <h2 id={titleId}>{sectionTitle}</h2>
          </div>
          <p>{sectionSubtitle}</p>
        </motion.header>

        <div className="editorial-tabs is-seedance-bar" role="tablist" aria-label={sectionTitle}>
          {steps.map((step, index) => {
            const isActive = stage === index;
            return (
              <button
                type="button"
                role="tab"
                id={`${sectionId}-tab-${index}`}
                aria-controls={panelId}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                className={`editorial-tab${isActive ? " is-active" : ""}`}
                onClick={() => selectStage(index)}
                onKeyDown={(event) => {
                  const keys: Record<string, number> = {
                    ArrowRight: (index + 1) % STAGES_PER_SCENARIO,
                    ArrowLeft: (index + STAGES_PER_SCENARIO - 1) % STAGES_PER_SCENARIO,
                    Home: 0,
                    End: STAGES_PER_SCENARIO - 1,
                  };
                  const next = keys[event.key];
                  if (next === undefined) return;
                  event.preventDefault();
                  selectStage(next);
                  document.getElementById(`${sectionId}-tab-${next}`)?.focus();
                }}
                key={`${scenario}-${step.title}`}
              >
                <span className="editorial-tab-idx">0{index + 1}</span>
                <span>{step.title}</span>
                <i
                  className="editorial-tab-line"
                  style={{ width: `${isActive ? Math.max(8, stageProgress * 100) : 0}%` }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <motion.div
          className="workflow-product-stage"
          role="tabpanel"
          id={panelId}
          ref={panelRef}
          aria-labelledby={`${sectionId}-tab-${stage}`}
          style={{ scale: stageScale, y: stageY }}
        >
          {isListing ? (
            <WebCrossClientWindow
              demo={demo}
              locale={locale}
              activeTabIndex={listingActiveTab}
              profile={topbarProfile}
              tone={topbarTone}
              composerText={stage === 0 && stageTick < 8 ? prompt : ""}
              composerTyping={stage === 0 && stageTick < 8}
              composerBusy={stage === 0 ? stageTick < 86 : stage === 1 ? stageTick < 60 : listingRunTicks < 36}
              selectedSkill={stage === 2 && !listingNewSession ? selectedSkill : undefined}
              telemetry={listingTelemetry}
              hideBottomComposer={listingNewSession}
              className="is-publish-client"
            >
              {stage === 0 && (
                <ListingStoreAView
                  scenario={demo.scenarios.listing}
                  stageTick={reduceMotion ? 78 : stageTick}
                />
              )}
              {stage === 1 && (
                <ListingSaveView
                  scenario={demo.scenarios.listing}
                  locale={locale}
                  stageTick={reduceMotion ? 52 : stageTick}
                />
              )}
              {stage === 2 &&
                (listingNewSession ? (
                  <WcNewSessionHandoff
                    locale={locale}
                    composerMode={demo.labels.composerMode}
                    workflowTitle={AMZ_WORKBENCH_CARDS[locale][0].title}
                    workshopId="wc-amz-6931f0b2"
                    clickingSend={stageTick >= 9}
                  />
                ) : (
                  <ListingStoreBView
                    scenario={demo.scenarios.listing}
                    locale={locale}
                    runTicks={reduceMotion ? 38 : listingRunTicks}
                  />
                ))}
            </WebCrossClientWindow>
          ) : (
            <div className="wfc-client">
              <Sidebar copy={demo} />
              <div className="wfc-main">
                <ClientTopbar copy={demo} stage={stage} profile={topbarProfile} tone={topbarTone} />
                <div className="wfc-canvas">
                  <motion.div
                    className="wfc-view"
                    key={`${scenario}-${stage}`}
                    initial={false}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
                  >
                    {scenario === "social" && stage === 0 && (
                      <SocialCaptureView scenario={demo.scenarios.social} beat={beat} />
                    )}
                    {scenario === "social" && stage === 1 && (
                      <SocialDraftsView scenario={demo.scenarios.social} beat={beat} />
                    )}
                    {scenario === "social" && stage === 2 && (
                      <SocialDmView scenario={demo.scenarios.social} beat={beat} />
                    )}
                    {scenario === "seedance" && stage === 0 && (
                      <SeedanceGenerateView scenario={demo.scenarios.seedance} beat={beat} />
                    )}
                    {scenario === "seedance" && stage === 1 && (
                      <SeedanceSaveView
                        scenario={demo.scenarios.seedance}
                        deliveryLabel={demo.labels.delivery}
                        beat={beat}
                      />
                    )}
                    {scenario === "seedance" && stage === 2 && (
                      <SeedanceReuseView scenario={demo.scenarios.seedance} beat={beat} />
                    )}
                  </motion.div>
                </div>
                <Composer
                  copy={demo}
                  text={prompt.slice(0, typedLength)}
                  active={beat < 2}
                  busy={busy}
                  selectedSkill={selectedSkill}
                />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
