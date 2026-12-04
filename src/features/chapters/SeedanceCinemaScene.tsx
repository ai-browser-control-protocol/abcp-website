"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { HomeCopy } from "@/content/home";
import type { Locale } from "@/content/types";
import {
  WcAgentHeading,
  WcApprovalCard,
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
// Stage 0: Dreamina -> Render -> Approval -> Switch Tab to Amazon Seller Image Manager & Submit (112 ticks)
// Stage 1: Write Script (0..21) -> Real Workbench briskly clicking "让 AI 运行" (22..43)
// Stage 2: New Session pre-filled prompt (0..17) -> 2.2x Turbo Dreamina + Human Gate + Amazon Upload (18..87)
const STAGE_TICKS = [112, 44, 88] as const;
const STAGE_OFFSETS = [0, 112, 112 + 44] as const;
const TOTAL_TICKS = 112 + 44 + 88;
const ease = [0.22, 1, 0.36, 1] as const;

const SD_UI_COPY: Record<
  Locale,
  {
    refUploaded: string;
    rendering: string;
    modeExplore: string;
    modeReuse: string;
    savings: string;
    turboStrip: string;
    amzTabTitle: string;
    amzHeading: string;
    amzSub: string;
    amzDropHint: string;
    amzSubmitBtn: string;
    amzDoneBanner: string;
    approvedUploading: string;
  }
> = {
  zh: {
    refUploaded: "参考图已上传",
    rendering: "Seedance2.5 渲染中",
    modeExplore: "AI 逐步推理",
    modeReuse: "⚡ 工作流直跑 · 2.2× 加速",
    savings: "省 93% Token",
    turboStrip: "⚡ 跳过重复 LLM DOM 思考 · 脚本直连出图与上传",
    amzTabTitle: "Amazon Seller · 图库上传",
    amzHeading: "商品主图与详情图库上传",
    amzSub: "将人工验收通过的 Seedance2.5 素材同步至商品图库",
    amzDropHint: "拖入或点击上传已验收素材",
    amzSubmitBtn: "提交上传至 Amazon 图库",
    amzDoneBanner: "已上传 2 组验收主图并同步至 Amazon Seller 商品页",
    approvedUploading: "已审批 · 正在上传 Amazon",
  },
  en: {
    refUploaded: "Ref uploaded",
    rendering: "Rendering",
    modeExplore: "AI Step Reasoning",
    modeReuse: "⚡ Workflow Replay · 2.2× Faster",
    savings: "-93% Tokens",
    turboStrip: "⚡ Skips repetitive LLM DOM loops · Turbo generate & upload",
    amzTabTitle: "Amazon Seller · Image Upload",
    amzHeading: "Product Image Manager",
    amzSub: "Sync human-approved Seedance2.5 assets to Seller Central",
    amzDropHint: "Attach approved visuals",
    amzSubmitBtn: "Submit Images to Amazon",
    amzDoneBanner: "2 approved visuals uploaded & synced to Amazon Seller",
    approvedUploading: "Approved · Uploading to Amazon",
  },
  ja: {
    refUploaded: "参考画像アップロード済",
    rendering: "生成中",
    modeExplore: "AI ステップ推論",
    modeReuse: "⚡ ワークフロー直実行 · 2.2倍速",
    savings: "Token 93%削減",
    turboStrip: "⚡ 反復 LLM 推論をスキップ・高速生成＆出品",
    amzTabTitle: "Amazon Seller · 画像登録",
    amzHeading: "商品画像マネージャー",
    amzSub: "目視承認済みの Seedance2.5 素材を商品画像へ反映",
    amzDropHint: "承認済み素材をアップロード",
    amzSubmitBtn: "Amazon に画像を登録",
    amzDoneBanner: "承認済み2案を Amazon Seller へ登録完了",
    approvedUploading: "承認済・Amazon へ登録中",
  },
  ko: {
    refUploaded: "참고 이미지 업로드됨",
    rendering: "생성 중",
    modeExplore: "AI 단계 추론",
    modeReuse: "⚡ 워크플로우 직실행 · 2.2배속",
    savings: "토큰 93% 절감",
    turboStrip: "⚡ 반복 LLM 탐색 생략 · 초고속 생성 및 업로드",
    amzTabTitle: "Amazon Seller · 이미지 업로드",
    amzHeading: "상품 이미지 관리자",
    amzSub: "검수 완료된 Seedance2.5 소재를 셀러 센터에 동기화",
    amzDropHint: "승인된 소재 업로드",
    amzSubmitBtn: "Amazon 이미지 제출",
    amzDoneBanner: "승인된 2개 소재가 Amazon Seller에 동기화되었습니다",
    approvedUploading: "승인됨 · Amazon 업로드 중",
  },
};

const SEEDANCE_WORKBENCH_CARDS: Record<Locale, [WcWorkbenchCardItem, WcWorkbenchCardItem, WcWorkbenchCardItem]> = {
  zh: [
    {
      title: "[Seedance2.5] 电商素材批量出图与人工验收",
      description: "自动上传商品参考图并撰写 Prompt 驱动 Seedance2.5 批量生图，人工视觉验收后切换 Amazon Seller 提交上传。",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$", "(^|\\.)sellercentral\\.amazon\\.com$"],
      highlighted: true,
    },
    {
      title: "[Amazon] 跨店商品批量上架与价格换算",
      description: "将已验证的店铺 A 上架动作封装为标准流程，自动在独立环境店铺 B 批量入库并校验回执。",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
    },
    {
      title: "[Instagram] 评论意向识别与主动私信跟进",
      description: "自动扫描品牌官号帖文评论，筛选高意向买家并生成回复草稿，无缝衔接 Instagram Direct 跟进。",
      domains: ["(^|\\.)instagram\\.com$"],
    },
  ],
  en: [
    {
      title: "[Seedance2.5] Batch E-Com Visuals + Human Gate",
      description: "Uploads SKU reference images, writes prompts for Seedance2.5, pauses for review, then uploads to Amazon Seller.",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$", "(^|\\.)sellercentral\\.amazon\\.com$"],
      highlighted: true,
    },
    {
      title: "[Amazon] Cross-Store Listing & SKU Sync",
      description: "Replays verified Store A listing steps across isolated Store B accounts with price and stock conversion.",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
    },
    {
      title: "[Instagram] Inquiry Triage & Direct Follow-up",
      description: "Scans post comments for buyer intent, drafts replies for review, and sends tailored IG Direct links.",
      domains: ["(^|\\.)instagram\\.com$"],
    },
  ],
  ja: [
    {
      title: "[Seedance2.5] 商品素材一括生成・目視承認",
      description: "参考画像からPromptを作成しSeedance2.5で3案生成。目視承認後にAmazon Sellerタブへ切り替えて登録。",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$", "(^|\\.)sellercentral\\.amazon\\.com$"],
      highlighted: true,
    },
    {
      title: "[Amazon] 複数店舗の商品一括出品ワークフロー",
      description: "店舗Aで検証した出品手順を再利用し、独立環境の店舗Bへ複数SKUを自動で一括登録。",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
    },
    {
      title: "[Instagram] 購入意欲コメント抽出・DM連携",
      description: "投稿コメントから購入相談を抽出し返信案を作成、Instagram Directでスムーズに案内。",
      domains: ["(^|\\.)instagram\\.com$"],
    },
  ],
  ko: [
    {
      title: "[Seedance2.5] 이커머스 소재 일괄 생성 및 검수",
      description: "참고 이미지로 프롬프트를 작성해 Seedance2.5 시안 3종 생성 후 사람 승인 거쳐 Amazon Seller 탭에 업로드합니다.",
      domains: ["(^|\\.)dreamina\\.capcut\\.com$", "(^|\\.)sellercentral\\.amazon\\.com$"],
      highlighted: true,
    },
    {
      title: "[Amazon] 멀티 스토어 상품 일괄 등록",
      description: "스토어 A에서 검증된 등록 절차를 독립 환경의 스토어 B에 여러 SKU로 자동 재실행합니다.",
      domains: ["(^|\\.)sellercentral\\.amazon\\.com$"],
    },
    {
      title: "[Instagram] 구매 문의 댓글 분류 및 DM 후속",
      description: "게시물 댓글에서 구매 문의를 식별해 초안을 작성하고 Instagram Direct로 이어서 응대합니다.",
      domains: ["(^|\\.)instagram\\.com$"],
    },
  ],
};

/**
 * Dual-Tab WebCross Browser for Seedance2.5:
 *  - Tab 1: Dreamina AI / Seedance2.5 (Upload Ref -> Type Prompt -> Click Generate -> Render -> Approve)
 *  - Tab 2: Amazon Seller Central Image Manager (Switch Tab -> Drop Approved Assets -> Click Submit -> Synced!)
 */
function SeedanceDualTabBrowser({
  scenario,
  locale,
  isReuse,
  isTurbo,
  phaseRatio,
  picks,
  manualApproved,
  onTogglePick,
}: {
  scenario: HomeCopy["workflow"]["demo"]["scenarios"]["seedance"];
  locale: Locale;
  isReuse: boolean;
  isTurbo: boolean;
  /** 0.00 -> 1.00 normalized progression through Dreamina + Amazon Upload:
   *  0.00 - 0.11: Click '+' Upload reference image
   *  0.11 - 0.29: Click prompt box & type prompt character-by-character
   *  0.29 - 0.36: Click ↑ Generate button
   *  0.36 - 0.52: Seedance2.5 rendering spinner (32% -> 94%)
   *  0.52 - 0.67: 3 renders complete! Inspect / Wait human approval
   *  0.67 - 0.72: Click Tab 2 (Amazon Seller · 图库上传)
   *  0.72 - 0.80: Click upload dropzone -> 2 approved assets attach to MAIN & PT01
   *  0.80 - 0.91: AI cursor moves to & clicks "提交上传至 Amazon 图库"
   *  0.91 - 1.00: Amazon confirmation banner ✓
   */
  phaseRatio: number;
  picks: boolean[];
  manualApproved: boolean;
  onTogglePick: (index: number) => void;
}) {
  const browserRef = useRef<HTMLDivElement>(null);
  const ui = SD_UI_COPY[locale];
  const candidates = isReuse ? scenario.reuse.candidates : scenario.generate.candidates;
  const approvedItems = candidates.filter((_, idx) => picks[idx]);
  const displayApproved = approvedItems.length > 0 ? approvedItems : [candidates[0], candidates[1]];
  const fullPrompt = isReuse ? scenario.reuse.aiPrompt : scenario.generate.aiPrompt;
  const refThumb = isReuse ? "/demo/bottle-packshot.webp" : "/demo/mug-packshot.webp";
  const skuTitle = isReuse ? "Harbor 750ml 保温杯 · HRB-BOTTLE-750" : "Harbor 500ml 哑光陶瓷杯 · HRB-MUG-500";

  const onAmazonTab = manualApproved || phaseRatio >= 0.67;
  const refUploaded = onAmazonTab || phaseRatio >= 0.09;
  const isTypingPrompt = !onAmazonTab && phaseRatio >= 0.11 && phaseRatio < 0.29;
  const promptRatio = onAmazonTab || phaseRatio >= 0.29
    ? 1
    : phaseRatio < 0.11
      ? 0
      : Math.min(1, (phaseRatio - 0.11) / 0.18);
  const typedPrompt = fullPrompt.slice(0, Math.floor(promptRatio * fullPrompt.length));

  const generatePressed = !onAmazonTab && phaseRatio >= 0.29 && phaseRatio < 0.36;
  const isRendering = !onAmazonTab && phaseRatio >= 0.36 && phaseRatio < 0.52;
  const renderPct = isRendering ? Math.min(96, Math.round(28 + ((phaseRatio - 0.36) / 0.16) * 68)) : 100;
  const rendersReady = onAmazonTab || phaseRatio >= 0.52;

  const amzDropped = manualApproved || phaseRatio >= 0.76;
  const amzHoverSubmit = !manualApproved && phaseRatio >= 0.8 && phaseRatio < 0.91;
  const amzClickingSubmit = !manualApproved && phaseRatio >= 0.85 && phaseRatio < 0.91;
  const amzSubmitted = manualApproved || phaseRatio >= 0.91;

  // Determine exact DOM cursor target (always renders uniform "AI" badge!)
  let cursorTarget: string | null = null;
  let cursorClicking = false;
  if (!amzSubmitted) {
    if (!onAmazonTab) {
      if (phaseRatio < 0.11) {
        cursorTarget = "dm-ref-upload";
        cursorClicking = phaseRatio >= 0.04;
      } else if (phaseRatio < 0.29) {
        cursorTarget = "dm-prompt-box";
        cursorClicking = phaseRatio < 0.15;
      } else if (phaseRatio < 0.36) {
        cursorTarget = "dm-generate-btn";
        cursorClicking = true;
      } else if (phaseRatio < 0.52) {
        cursorTarget = "dm-card-1";
        cursorClicking = false;
      } else if (phaseRatio < 0.61) {
        cursorTarget = "dm-pick-0";
        cursorClicking = phaseRatio >= 0.57;
      } else {
        cursorTarget = "sd-tab-1";
        cursorClicking = phaseRatio >= 0.64;
      }
    } else {
      if (phaseRatio < 0.72) {
        cursorTarget = "sd-tab-1";
        cursorClicking = true;
      } else if (phaseRatio < 0.8) {
        cursorTarget = "amz-img-drop";
        cursorClicking = phaseRatio >= 0.74;
      } else if (amzHoverSubmit) {
        cursorTarget = "amz-img-submit";
        cursorClicking = amzClickingSubmit;
      }
    }
  }

  return (
    <div className="wfc-research-browser" ref={browserRef}>
      <div className="wfc-browser-chrome" aria-hidden="true">
        <div className="wfc-browser-tabstrip wfc-pub-tabstrip">
          <div
            data-cursor-target="sd-tab-0"
            className={`wfc-pub-mini-tab${!onAmazonTab ? " is-active" : ""}${rendersReady ? " is-done" : ""}`}
          >
            <Image src="/brand/platforms/dreamina.svg" alt="" width={11} height={11} unoptimized />
            <span>{isReuse ? scenario.reuse.studioName : scenario.generate.studioName}</span>
            {rendersReady && <b className="wfc-tab-done-tick">✓</b>}
          </div>

          <div
            data-cursor-target="sd-tab-1"
            className={`wfc-pub-mini-tab${onAmazonTab ? " is-active" : ""}${amzSubmitted ? " is-done" : ""}`}
          >
            <i className="wfc-tab-favicon is-store-a">a</i>
            <span>{ui.amzTabTitle}</span>
            {amzSubmitted && <b className="wfc-tab-done-tick">✓</b>}
          </div>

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
            {onAmazonTab ? "sellercentral.amazon.com/catalog/images" : "dreamina.capcut.com/ai-tool/home"}
            <span className="wfc-address-star">☆</span>
          </div>
          <span className={`wfc-pub-counter${amzSubmitted ? " is-done" : ""}${isTurbo ? " is-turbo" : ""}`}>
            {amzSubmitted ? "✓ Amazon Synced" : onAmazonTab ? "Amazon Upload" : isRendering ? `${renderPct}%` : "Seedance2.5"}
          </span>
        </div>
      </div>

      <div className={`wfc-env-strip ${isTurbo ? "is-turbo" : onAmazonTab ? "is-store-a" : "is-seedance"}`} aria-hidden="true">
        <span className="wfc-env-dot" />
        <strong>{isTurbo ? ui.turboStrip : onAmazonTab ? "Amazon Seller · US" : scenario.profile.store}</strong>
        {!isTurbo && (
          <>
            <span>{scenario.profile.account}</span>
            <span>{scenario.profile.regionIp}</span>
          </>
        )}
        <small>{scenario.profile.fingerprint}</small>
      </div>

      {/* Tab 1: High-Fidelity Dark Dreamina AI / Seedance2.5 Studio */}
      {!onAmazonTab ? (
        <div className="wfc-dm-viewport">
          <div className="wfc-dm-header">
            <div className="wfc-dm-brand">
              <Image src="/brand/platforms/dreamina.svg" alt="Dreamina AI" width={17} height={17} unoptimized />
              <strong>
                Dreamina<em>AI</em>
              </strong>
              <span className="wfc-dm-model-pill">Seedance2.5</span>
            </div>
            <div className="wfc-dm-headline">
              Bring your <em>{isReuse ? "next SKU" : "designs"}</em> to life
            </div>
            <span className={`wfc-dm-sync-pill${rendersReady ? " is-done" : ""}`}>
              {rendersReady ? "3/3 Ready" : isRendering ? `${renderPct}%` : isReuse ? "AI Prompt" : "3 Renders"}
            </span>
          </div>

          <div className="wfc-dm-cards">
            {candidates.map((item, idx) => {
              const picked = picks[idx];
              return (
                <div
                  key={item.label}
                  data-cursor-target={`dm-card-${idx}`}
                  className={`wfc-dm-card${rendersReady ? (picked ? " is-approved" : " is-skipped") : " is-idle"}`}
                >
                  <div className="wfc-dm-media">
                    {rendersReady ? (
                      <>
                        <Image src={item.image} alt="" fill sizes="(max-width: 900px) 100vw, 180px" unoptimized />
                        <div className="wfc-dm-media-scrim" />
                        <span className="wfc-dm-kind">{item.kind}</span>
                        <button
                          type="button"
                          data-cursor-target={`dm-pick-${idx}`}
                          className={`wfc-dm-pick${picked ? " is-picked" : ""}`}
                          onClick={() => onTogglePick(idx)}
                        >
                          {picked ? (
                            <>
                              <WcCheck />
                              {item.approvedTag}
                            </>
                          ) : (
                            item.rejectedTag
                          )}
                        </button>
                      </>
                    ) : isRendering ? (
                      <div className="wfc-dm-rendering-box">
                        <span className="wfc-dm-spinner" />
                        <b>{Math.min(99, renderPct + idx * 3)}%</b>
                        <small>{ui.rendering}</small>
                      </div>
                    ) : (
                      <div className="wfc-dm-empty-slot">
                        <span>0{idx + 1}</span>
                        <small>{item.kind}</small>
                      </div>
                    )}
                  </div>
                  <div className="wfc-dm-meta">
                    <strong>{item.label}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={`wfc-dm-dock${isTypingPrompt ? " is-focused" : ""}`}>
            <div className="wfc-dm-dock-top">
              <div
                data-cursor-target="dm-ref-upload"
                className={`wfc-dm-ref${refUploaded ? " is-uploaded" : ""}${phaseRatio < 0.11 ? " is-active" : ""}`}
                aria-hidden="true"
              >
                {refUploaded ? (
                  <>
                    <Image src={refThumb} alt="" fill sizes="34px" unoptimized />
                    <b className="wfc-dm-ref-ok">✓</b>
                  </>
                ) : (
                  <span>+</span>
                )}
              </div>
              <div className="wfc-dm-prompt" data-cursor-target="dm-prompt-box">
                <small>
                  <WcSpark />
                  {refUploaded
                    ? `${ui.refUploaded} · ${isReuse ? scenario.reuse.aiPromptLabel : scenario.generate.promptLabel}`
                    : isReuse
                      ? scenario.reuse.aiPromptLabel
                      : scenario.generate.promptLabel}
                </small>
                <p>
                  {typedPrompt || "Describe your image or upload reference..."}
                  {isTypingPrompt && <i className="wfc-dm-caret" />}
                </p>
              </div>
            </div>
            <div className="wfc-dm-controls" aria-hidden="true">
              <span className="is-cyan">◫ AI Image ▾</span>
              <span>✧ Seedance2.5</span>
              <span>⊞ 4:5 · 2K</span>
              <span>◰ 3 images</span>
              <b
                data-cursor-target="dm-generate-btn"
                className={`wfc-dm-go${generatePressed ? " is-pressed" : ""}${refUploaded && promptRatio > 0 ? " is-ready" : ""}`}
              >
                ↑
              </b>
            </div>
          </div>
        </div>
      ) : (
        /* Tab 2: Authentic Amazon Seller Central Image Upload Manager */
        <div className="wfc-amz-shell">
          <div className="wfc-amz-header" aria-hidden="true">
            <div className="wfc-amz-brand">
              <span className="wfc-amz-burger">≡</span>
              <span className="wfc-amz-wordmark">
                <b>amazon</b>
                <i>seller central</i>
              </span>
            </div>
            <span className="wfc-amz-market">Harbor US | Images</span>
            <div className="wfc-amz-navlinks">
              <span>Catalog</span>
              <span className="is-active">Image Manager</span>
              <span>Inventory</span>
            </div>
          </div>

          <div className="wfc-sd-amz-body">
            <div className="wfc-sd-amz-head">
              <div>
                <strong>{ui.amzHeading}</strong>
                <small>{skuTitle}</small>
              </div>
              <span className={`wfc-amz-sku-pill${amzSubmitted ? " is-done" : ""}`}>
                {amzSubmitted ? "SYNCED ✓" : `${amzDropped ? displayApproved.length : 0}/${displayApproved.length} UPLOADED`}
              </span>
            </div>

            <div
              data-cursor-target="amz-img-drop"
              className={`wfc-sd-amz-grid${amzDropped ? " is-filled" : ""}`}
            >
              {displayApproved.slice(0, 2).map((item, idx) => (
                <div className={`wfc-sd-amz-slot${amzDropped ? " is-ready" : ""}`} key={item.label}>
                  <div className="wfc-sd-amz-media">
                    {amzDropped ? (
                      <>
                        <Image src={item.image} alt="" fill sizes="200px" unoptimized />
                        <span className="wfc-sd-amz-tag">{idx === 0 ? "MAIN" : `PT0${idx}`} · ✓</span>
                      </>
                    ) : (
                      <div className="wfc-sd-amz-empty">
                        <span>＋</span>
                        <small>{ui.amzDropHint}</small>
                      </div>
                    )}
                  </div>
                  <div className="wfc-sd-amz-caption">
                    <strong>{item.label}</strong>
                    <small>{item.kind}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="wfc-sd-amz-footer">
              <span className="wfc-sd-amz-note">{ui.amzSub}</span>
              <span
                data-cursor-target="amz-img-submit"
                className={`wfc-amz-submit${amzHoverSubmit ? " is-hovered" : ""}${amzClickingSubmit || amzSubmitted ? " is-pressed" : ""}`}
              >
                {ui.amzSubmitBtn}
              </span>
            </div>

            {amzSubmitted && (
              <motion.div className="wfc-sd-amz-toast" initial={false} animate={{ opacity: 1, y: 0 }}>
                <WcCheck />
                <span>{ui.amzDoneBanner}</span>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {cursorTarget && (
        <WcTargetCursor
          containerRef={browserRef}
          targetId={cursorTarget}
          clicking={cursorClicking}
          fast={isTurbo}
          offsetX={cursorTarget === "dm-prompt-box" ? 0.42 : 0.52}
          offsetY={cursorTarget === "dm-prompt-box" ? 0.42 : 0.52}
        />
      )}
    </div>
  );
}

export function SeedanceCinemaScene({ copy, locale = "zh" }: { copy: HomeCopy; locale?: Locale }) {
  const demo = copy.workflow.demo;
  const scenario = demo.scenarios.seedance;
  const ui = SD_UI_COPY[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");
  const [frame, setFrame] = useState(() => (reducedMotion ? 64 : 0));

  const [picksGen, setPicksGen] = useState<boolean[]>(() =>
    scenario.generate.candidates.map((c) => c.approved),
  );
  const [picksReuse, setPicksReuse] = useState<boolean[]>(() =>
    scenario.reuse.candidates.map((c) => c.approved),
  );
  const [manualApprovedStage, setManualApprovedStage] = useState<number | null>(null);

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
  const stageTotal = STAGE_TICKS[stage];
  const progress = Math.min(1, stageTick / stageTotal);

  const isReuse = stage === 2;
  const NEW_SESSION_TICKS = 18;
  const isNewSessionHandoff = isReuse && stageTick < NEW_SESSION_TICKS;
  const reuseRunRatio = isReuse ? Math.min(1, Math.max(0, stageTick - NEW_SESSION_TICKS) / (stageTotal - NEW_SESSION_TICKS)) : 0;
  const activePhaseRatio = stage === 0 ? progress : reuseRunRatio;

  const picks = isReuse ? picksReuse : picksGen;
  const approvedCount = picks.filter(Boolean).length;
  const rendersReady = manualApprovedStage === stage || (!isNewSessionHandoff && activePhaseRatio >= 0.52);
  const approved = manualApprovedStage === stage || (!isNewSessionHandoff && activePhaseRatio >= 0.67);
  const amzUploaded = manualApprovedStage === stage || (!isNewSessionHandoff && activePhaseRatio >= 0.91);

  const togglePick = (index: number) => {
    setManualApprovedStage(null);
    if (isReuse) {
      setPicksReuse((prev) => prev.map((v, i) => (i === index ? !v : v)));
    } else {
      setPicksGen((prev) => prev.map((v, i) => (i === index ? !v : v)));
    }
  };

  const selectStage = (index: number) => {
    setManualApprovedStage(null);
    setFrame(STAGE_OFFSETS[index]);
  };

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
  const composerBusy = stage === 0 ? !amzUploaded : stage === 1 ? stageTick < 38 : !amzUploaded;
  const visibleCodeLines = Math.min(
    scenario.save.script.length,
    Math.max(2, Math.floor((stageTick / 22) * (scenario.save.script.length + 2))),
  );

  const checklistBeat = amzUploaded
    ? 10
    : approved
      ? 7
      : rendersReady
        ? 5
        : activePhaseRatio >= 0.29
          ? 3
          : 1;

  const telemetry: WcTelemetryBar | undefined =
    stage === 0
      ? {
          mode: ui.modeExplore,
          elapsed: `${(4.2 + progress * 42.0).toFixed(1)}s`,
          tokens: `${(2.1 + progress * 12.7).toFixed(1)}k tok`,
        }
      : stage === 2 && !isNewSessionHandoff
        ? {
            mode: ui.modeReuse,
            elapsed: `${(1.4 + reuseRunRatio * 10.0).toFixed(1)}s (-75%)`,
            tokens: `${Math.round(280 + reuseRunRatio * 700)} tok`,
            savingsBadge: ui.savings,
            fast: true,
          }
        : undefined;

  return (
    <section className="scene-band scene-seedance-cinema" id="workflow-seedance" ref={sectionRef}>
      <div className="cinema-light-bridge">
        <div className="scene-inner">
          <motion.div
            className="editorial-heading is-split"
            initial={reducedMotion ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease }}
          >
            <div>
              <span className="editorial-accent-word">Seedance2.5</span>
              <h2>{scenario.sectionTitle}</h2>
            </div>
            <p>{scenario.sectionSubtitle}</p>
          </motion.div>
        </div>
      </div>

      <div className="cinema-dark-stage">
        <div className="cinema-spotlight" aria-hidden="true" />

        <div className="scene-inner cinema-inner">
          <div className="editorial-tabs is-dark is-seedance-bar" role="tablist" aria-label={scenario.sectionTitle}>
            {scenario.steps.map((step, index) => {
              const active = index === stage;
              return (
                <button
                  key={step.title}
                  type="button"
                  role="tab"
                  id={`workflow-seedance-tab-${index}`}
                  aria-selected={active}
                  className={`editorial-tab${active ? " is-active" : ""}`}
                  onClick={() => selectStage(index)}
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
            profile={scenario.profile}
            tone="seedance"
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
            className="is-cinema-client"
          >
            {/* Stage 0: 会话 — Dreamina Upload/Generate/Approve -> Switch Tab to Amazon Seller Image Upload */}
            {stage === 0 && (
              <div className="wfc-execute-view">
                <div className="wfc-agent-thread">
                  <WcAgentHeading />
                  <div className="wfc-user-message">{scenario.prompts[0]}</div>
                  <div className="wfc-agent-answer">
                    <Image className="wfc-agent-avatar" src="/brand/webcross-icon.webp" alt="" width={28} height={21} unoptimized />
                    <div>
                      <strong>{scenario.generate.taskTitle}</strong>
                      <p>{amzUploaded ? scenario.generate.done : scenario.generate.running}</p>
                    </div>
                  </div>
                  <WcTaskChecklist
                    steps={scenario.generate.taskSteps}
                    beat={checklistBeat}
                    doneAt={[2, 4, 6, 9]}
                  />
                  {rendersReady && (
                    <WcApprovalCard
                      locale={locale}
                      approved={approved}
                      description={`${scenario.generate.reviewTitle} (${approvedCount}/3)`}
                      approveLabel={scenario.generate.reviewAction}
                      approvedLabel={amzUploaded ? scenario.generate.uploadedToast : ui.approvedUploading}
                      onApprove={() => setManualApprovedStage(0)}
                    />
                  )}
                </div>

                <SeedanceDualTabBrowser
                  scenario={scenario}
                  locale={locale}
                  isReuse={false}
                  isTurbo={false}
                  phaseRatio={activePhaseRatio}
                  picks={picksGen}
                  manualApproved={manualApprovedStage === 0}
                  onTogglePick={togglePick}
                />
              </div>
            )}

            {/* Stage 1: 任务 (写脚本 0..21) -> 工作台 (22..43，光标干脆移至「让 AI 运行」并点击) */}
            {stage === 1 &&
              (stageTick >= 22 ? (
                <WcWorkbenchView
                  locale={locale}
                  cards={SEEDANCE_WORKBENCH_CARDS[locale]}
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

            {/* Stage 2: Opens fresh "会话" with pre-filled Workflow.execute prompt -> 2.2x Turbo Replay */}
            {stage === 2 &&
              (isNewSessionHandoff ? (
                <WcNewSessionHandoff
                  locale={locale}
                  composerMode={demo.labels.composerMode}
                  workflowTitle={SEEDANCE_WORKBENCH_CARDS[locale][0].title}
                  workshopId="wc-sd-8492e1a7"
                  clickingSend={stageTick >= 9}
                />
              ) : (
                <div className="wfc-reuse-view">
                  <div className="wfc-reuse-head">
                    <div>
                      <small>{scenario.reuse.studioName}</small>
                      <h4>{scenario.reuse.runTitle}</h4>
                    </div>
                    <span className={amzUploaded ? "is-complete" : ""}>
                      {amzUploaded ? scenario.reuse.complete : scenario.reuse.running}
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
                        <span className={amzUploaded ? "is-done" : ""}>{amzUploaded ? <WcCheck /> : "2.2×"}</span>
                      </div>
                      <div className="wfc-script-prompt">{scenario.prompts[2]}</div>
                      <div className="wfc-script-log">
                        {scenario.reuse.logLines.map((line) => (
                          <span key={line}>
                            <b>›</b> {line.replace(/^[›$]\s*/, "")}
                          </span>
                        ))}
                      </div>
                      <WcTaskChecklist
                        steps={scenario.reuse.steps}
                        beat={checklistBeat}
                        doneAt={[1, 3, 6, 9]}
                      />
                      {rendersReady && (
                        <WcApprovalCard
                          locale={locale}
                          approved={approved}
                          description={`${scenario.reuse.humanGateWaiting} (${approvedCount}/3)`}
                          approveLabel={scenario.generate.reviewAction}
                          approvedLabel={amzUploaded ? scenario.reuse.uploadSummary : ui.approvedUploading}
                          onApprove={() => setManualApprovedStage(2)}
                        />
                      )}
                    </div>

                    <SeedanceDualTabBrowser
                      scenario={scenario}
                      locale={locale}
                      isReuse={true}
                      isTurbo={true}
                      phaseRatio={activePhaseRatio}
                      picks={picksReuse}
                      manualApproved={manualApprovedStage === 2}
                      onTogglePick={togglePick}
                    />
                  </div>
                </div>
              ))}
          </WebCrossClientWindow>
        </div>
      </div>
    </section>
  );
}
