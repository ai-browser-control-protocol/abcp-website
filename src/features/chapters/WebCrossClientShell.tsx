"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { HomeCopy, WorkflowProfileMeta } from "@/content/home";
import type { Locale } from "@/content/types";
import "./workflow-demo.css";

const ease = [0.22, 1, 0.36, 1] as const;

type Demo = HomeCopy["workflow"]["demo"];

const WORKBENCH_COPY: Record<
  Locale,
  {
    tab: string;
    groupLabel: string;
    all: string;
    ungrouped: string;
    statusLabel: string;
    enabled: string;
    disabled: string;
    searchPlaceholder: string;
    totalCount: string;
    enabledCount: string;
    quota: string;
    createBtn: string;
    importBtn: string;
    runByAi: string;
    check: string;
    export: string;
    waitingApproval: string;
    approved: string;
    reject: string;
    allowOnce: string;
    mcpConnected: string;
    cliReady: string;
    wsIdle: string;
    invite: string;
  }
> = {
  zh: {
    tab: "工作台",
    groupLabel: "分组",
    all: "全部",
    ungrouped: "未分组",
    statusLabel: "状态",
    enabled: "已启用",
    disabled: "未启用",
    searchPlaceholder: "搜索工作流名称、描述或适用域名...",
    totalCount: "共 12 条工作流",
    enabledCount: "12 已启用",
    quota: "今日剩余 500 次",
    createBtn: "创建工作流",
    importBtn: "导入工作流",
    runByAi: "让 AI 运行",
    check: "检测",
    export: "导出",
    waitingApproval: "等待审批",
    approved: "已审批通过",
    reject: "拒绝",
    allowOnce: "允许一次",
    mcpConnected: "已连接",
    cliReady: "可调用",
    wsIdle: "未连接",
    invite: "邀请",
  },
  en: {
    tab: "Workbench",
    groupLabel: "Group",
    all: "All",
    ungrouped: "Ungrouped",
    statusLabel: "Status",
    enabled: "Enabled",
    disabled: "Paused",
    searchPlaceholder: "Search workflow name, description, or domain...",
    totalCount: "12 workflows",
    enabledCount: "12 enabled",
    quota: "500 runs left today",
    createBtn: "New Workflow",
    importBtn: "Import",
    runByAi: "Run with AI",
    check: "Check",
    export: "Export",
    waitingApproval: "Waiting for approval",
    approved: "Approved",
    reject: "Reject",
    allowOnce: "Allow once",
    mcpConnected: "Connected",
    cliReady: "Ready",
    wsIdle: "Idle",
    invite: "Invite",
  },
  ja: {
    tab: "ワークベンチ",
    groupLabel: "グループ",
    all: "すべて",
    ungrouped: "未分類",
    statusLabel: "状態",
    enabled: "有効",
    disabled: "停止",
    searchPlaceholder: "ワークフロー名・説明・対象ドメインを検索...",
    totalCount: "全 12 件",
    enabledCount: "12 有効",
    quota: "本日残り 500 回",
    createBtn: "新規作成",
    importBtn: "インポート",
    runByAi: "AI で実行",
    check: "検証",
    export: "出力",
    waitingApproval: "承認待ち",
    approved: "承認済み",
    reject: "拒否",
    allowOnce: "1回許可",
    mcpConnected: "接続済み",
    cliReady: "利用可能",
    wsIdle: "未接続",
    invite: "招待",
  },
  ko: {
    tab: "워크벤치",
    groupLabel: "그룹",
    all: "전체",
    ungrouped: "미분류",
    statusLabel: "상태",
    enabled: "활성화됨",
    disabled: "비활성",
    searchPlaceholder: "워크플로우 이름, 설명 또는 도메인 검색...",
    totalCount: "총 12개 워크플로우",
    enabledCount: "12 활성",
    quota: "오늘 남은 실행 500회",
    createBtn: "워크플로우 생성",
    importBtn: "가져오기",
    runByAi: "AI 실행",
    check: "점검",
    export: "내보내기",
    waitingApproval: "승인 대기 중",
    approved: "승인 완료",
    reject: "거부",
    allowOnce: "한 번 허용",
    mcpConnected: "연결됨",
    cliReady: "사용 가능",
    wsIdle: "미연결",
    invite: "초대",
  },
};

export function WcCheck() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 10 4 4 8-9" />
    </svg>
  );
}

export function WcSpark() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 2.5 11.6 8l5.4 1.7-5.4 1.7L10 17l-1.6-5.6L3 9.7 8.4 8Z" />
    </svg>
  );
}

export function WcCursor() {
  return (
    <svg viewBox="0 0 20 24" aria-hidden="true">
      <path d="m3 2 14 12-7 1-3 6Z" />
    </svg>
  );
}

export function WcAgentCursor({ x, y }: { x: number; y: number }) {
  return (
    <motion.div
      className="wfc-agent-cursor"
      aria-hidden="true"
      animate={{ left: `${x}%`, top: `${y}%` }}
      transition={{ duration: 0.62, ease }}
    >
      <WcCursor />
      <span>AI</span>
    </motion.div>
  );
}

/**
 * Pixel-accurate DOM-anchored AI cursor.
 * Measures the actual bounding box of `[data-cursor-target="<targetId>"]` inside
 * `containerRef` so the pointer tip physically lands on real buttons, inputs,
 * upload tiles, and browser tabs regardless of screen width or zoom.
 */
export function WcTargetCursor({
  containerRef,
  targetId,
  clicking = false,
  fast = false,
  offsetX = 0.56,
  offsetY = 0.56,
}: {
  containerRef: RefObject<HTMLElement | null>;
  targetId: string | null;
  clicking?: boolean;
  /** Faster pointer travel during turbo workflow replay so users visibly feel speed. */
  fast?: boolean;
  /** Uniformly rendered as "AI" across all workflow scenes. */
  badge?: string;
  offsetX?: number;
  offsetY?: number;
}) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const root = containerRef.current;
      if (!root || !targetId) {
        setPos(null);
        return;
      }
      const el = root.querySelector<HTMLElement>(`[data-cursor-target="${targetId}"]`);
      if (!el) return;
      const rootRect = root.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      if (rootRect.width === 0 || elRect.width === 0) return;
      // Account for CSS `zoom` / `transform: scale(...)` on ancestor `.wfc-client`
      // so viewport rects map 1:1 back into local unscaled CSS coordinates.
      const scaleX = root.offsetWidth > 0 ? rootRect.width / root.offsetWidth : 1;
      const scaleY = root.offsetHeight > 0 ? rootRect.height / root.offsetHeight : 1;
      const x = Math.round((elRect.left - rootRect.left + elRect.width * offsetX) / scaleX) - 2;
      const y = Math.round((elRect.top - rootRect.top + elRect.height * offsetY) / scaleY) - 2;
      setPos((prev) => (prev && prev.x === x && prev.y === y ? prev : { x, y }));
    };

    const schedule = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };

    schedule();
    const settleTimer = window.setTimeout(schedule, 90);
    const root = containerRef.current;
    const ro = typeof ResizeObserver !== "undefined" && root ? new ResizeObserver(schedule) : null;
    if (ro && root) ro.observe(root);
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      ro?.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [containerRef, targetId, offsetX, offsetY]);

  if (!targetId || !pos) return null;

  return (
    <motion.div
      className={`wfc-agent-cursor is-dom-anchored${clicking ? " is-clicking" : ""}`}
      aria-hidden="true"
      initial={false}
      animate={{ left: pos.x, top: pos.y, scale: clicking ? 0.86 : 1 }}
      transition={{ duration: fast ? 0.16 : 0.42, ease }}
    >
      {clicking && <i className="wfc-cursor-ripple" />}
      <WcCursor />
      <span>AI</span>
    </motion.div>
  );
}

export function WcAgentHeading() {
  return (
    <div className="wfc-thread-heading">
      <Image className="wfc-agent-avatar" src="/brand/webcross-icon.webp" alt="" width={28} height={21} unoptimized />
      <strong>WebCross Agent</strong>
      <small>ONLINE</small>
    </div>
  );
}

export function WcTaskChecklist({
  steps,
  beat,
  doneAt,
}: {
  steps: readonly string[];
  beat: number;
  doneAt: readonly number[];
}) {
  return (
    <div className="wfc-task-checklist">
      {steps.map((step, index) => {
        const done = beat >= doneAt[index];
        const previous = index === 0 ? 0 : doneAt[index - 1];
        const active = beat >= previous && !done;
        return (
          <div className={`${done ? "is-done" : ""}${active ? " is-active" : ""}`} key={step}>
            <span>{done ? <WcCheck /> : index + 1}</span>
            <p>{step}</p>
            {active && <i />}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Authentic WebCross "等待审批" (Waiting for Approval) human-in-the-loop card
 * faithfully modeled after the real desktop product screenshot.
 */
export function WcApprovalCard({
  locale,
  approved,
  description,
  approveLabel,
  approvedLabel,
  onApprove,
}: {
  locale: Locale;
  approved: boolean;
  description: string;
  approveLabel?: string;
  approvedLabel?: string;
  onApprove: () => void;
}) {
  const t = WORKBENCH_COPY[locale];

  return (
    <div className={`wfc-hitl-card${approved ? " is-approved" : ""}`}>
      <div className="wfc-hitl-head">
        <i aria-hidden="true" />
        <span>{approved ? (approvedLabel ?? t.approved) : t.waitingApproval}</span>
      </div>
      <p className="wfc-hitl-body">{description}</p>
      <div className="wfc-hitl-actions">
        {!approved ? (
          <>
            <span className="wfc-hitl-reject" aria-hidden="true">
              {t.reject}
            </span>
            <button type="button" className="wfc-hitl-allow" onClick={onApprove}>
              {approveLabel ?? t.allowOnce}
            </button>
          </>
        ) : (
          <span className="wfc-hitl-done-pill">
            <WcCheck />
            {approvedLabel ?? t.approved}
          </span>
        )}
      </div>
    </div>
  );
}

export interface WcWorkbenchCardItem {
  title: string;
  description: string;
  domains: readonly string[];
  highlighted?: boolean;
}

/**
 * Authentic WebCross "工作台" (Workbench) view showing enabled reusable workflows
 * with green `● 已启用` badges, domain regex chips, and signature orange `让 AI 运行` buttons.
 */
export function WcWorkbenchView({
  locale,
  cards,
  cursorBeat,
  clickingRun,
  targetRunNow,
}: {
  locale: Locale;
  cards: readonly WcWorkbenchCardItem[];
  cursorBeat: number;
  clickingRun?: boolean;
  /** When true, parks the AI cursor directly on the featured orange "让 AI 运行" button. */
  targetRunNow?: boolean;
}) {
  const t = WORKBENCH_COPY[locale];
  const wbRef = useRef<HTMLDivElement>(null);
  const pressed = clickingRun ?? cursorBeat >= 7;
  const cursorTarget = targetRunNow || pressed || cursorBeat >= 6 ? "wb-run-0" : "wb-card-0";

  return (
    <div className="wfc-workbench-view" ref={wbRef}>
      <div className="wfc-wb-filterbar" aria-hidden="true">
        <div className="wfc-wb-filters-left">
          <div className="wfc-wb-filter-group">
            <small>{t.groupLabel}</small>
            <span className="is-active">{t.all}</span>
            <span>{t.ungrouped}</span>
          </div>
          <div className="wfc-wb-filter-group">
            <small>{t.statusLabel}</small>
            <span className="is-active">{t.all}</span>
            <span>{t.enabled}</span>
            <span>{t.disabled}</span>
          </div>
        </div>
        <div className="wfc-wb-search">{t.searchPlaceholder}</div>
      </div>

      <div className="wfc-wb-statbar" aria-hidden="true">
        <div className="wfc-wb-stats-left">
          <strong>{t.totalCount}</strong>
          <span className="is-green">
            <i />
            {t.enabledCount}
          </span>
          <span className="is-quota">{t.quota}</span>
        </div>
        <div className="wfc-wb-stats-actions">
          <span>{t.createBtn}</span>
          <span>{t.importBtn}</span>
        </div>
      </div>

      <div className="wfc-wb-grid">
        {cards.map((card, index) => (
          <article
            key={card.title}
            data-cursor-target={index === 0 ? "wb-card-0" : undefined}
            className={`wfc-wb-card${card.highlighted ? " is-featured" : ""}`}
          >
            <span className="wfc-wb-status">
              <i />
              {t.enabled}
            </span>
            <h5>{card.title}</h5>
            <p>{card.description}</p>
            <div className="wfc-wb-domains">
              {card.domains.map((domain) => (
                <code key={domain}>{domain}</code>
              ))}
            </div>
            <div className="wfc-wb-card-actions">
              <span
                data-cursor-target={index === 0 ? "wb-run-0" : undefined}
                className={`wfc-wb-run-btn${index === 0 && pressed ? " is-pressed" : ""}`}
              >
                {t.runByAi}
              </span>
              <span className="wfc-wb-sub-btn">{t.check}</span>
              <span className="wfc-wb-sub-btn">{t.export}</span>
            </div>
          </article>
        ))}
      </div>

      <WcTargetCursor
        containerRef={wbRef}
        targetId={cursorTarget}
        clicking={pressed}
        offsetX={0.5}
        offsetY={0.52}
      />
    </div>
  );
}

const NEW_SESSION_TEMPLATE: Record<Locale, (title: string, id: string) => string> = {
  zh: (title, id) =>
    `请运行已保存的工作流「${title}」(workshopId: ${id})。先使用 Workflow.list 读取完整定义，确认目标浏览器页面和必填参数，缺失信息先询问我。然后使用 Workflow.execute 按该 workshopId 执行，并总结结果。`,
  en: (title, id) =>
    `Run saved workflow "${title}" (workshopId: ${id}). First call Workflow.list to load the full definition, verify target browser pages and required inputs, then execute via Workflow.execute and summarize results.`,
  ja: (title, id) =>
    `保存済みワークフロー「${title}」(workshopId: ${id}) を実行してください。まず Workflow.list で定義と対象ページを確認し、Workflow.execute で実行して結果をまとめてください。`,
  ko: (title, id) =>
    `저장된 워크플로우「${title}」(workshopId: ${id})를 실행해 주세요. 먼저 Workflow.list로 전체 정의와 대상 브라우저 페이지를 확인한 뒤 Workflow.execute로 실행하고 결과를 요약해 주세요.`,
};

/**
 * Real WebCross post-"让 AI 运行" New Session view (1:1 from real product screenshot):
 * Opens a fresh "会话" tab with the orange-bordered Composer pre-filled with
 * the `Workflow.list` + `Workflow.execute` prompt, while the AI cursor clicks the orange ↑ send button.
 */
export function WcNewSessionHandoff({
  locale,
  composerMode,
  workflowTitle,
  workshopId,
  clickingSend,
}: {
  locale: Locale;
  composerMode: string;
  workflowTitle: string;
  workshopId: string;
  clickingSend: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const promptText = NEW_SESSION_TEMPLATE[locale](workflowTitle, workshopId);

  return (
    <div className="wfc-new-session-view" ref={wrapRef}>
      <div className="wfc-ns-composer">
        <p className="wfc-ns-prompt">
          {promptText}
          <i className="wfc-ns-caret" aria-hidden="true" />
        </p>
        <div className="wfc-ns-toolbar" aria-hidden="true">
          <span className="wfc-ns-plus">＋</span>
          <span className="wfc-ns-mode">{composerMode}</span>
          <span className="wfc-ns-model">webcross-agent · deepseek-v4.1 ⌄</span>
          <span className="wfc-ns-gear">⚙</span>
          <span
            data-cursor-target="ns-send-btn"
            className={`wfc-ns-send${clickingSend ? " is-pressed" : ""}`}
          >
            ↑
          </span>
        </div>
      </div>

      <WcTargetCursor
        containerRef={wrapRef}
        targetId="ns-send-btn"
        clicking={clickingSend}
        offsetX={0.5}
        offsetY={0.52}
      />
    </div>
  );
}

export interface WcTelemetryBar {
  mode: string;
  elapsed: string;
  tokens: string;
  savingsBadge?: string;
  fast?: boolean;
}

/**
 * Authentic light-mode WebCross Desktop Client window matching both
 * Scene 1 (Amazon Seller) and the real desktop client screenshots.
 */
export function WebCrossClientWindow({
  demo,
  locale,
  activeTabIndex,
  profile,
  tone,
  composerText,
  composerTyping,
  composerBusy,
  selectedSkill,
  telemetry,
  hideBottomComposer = false,
  className = "",
  children,
}: {
  demo: Demo;
  locale: Locale;
  /** 0 = 会话, 1 = 任务, 2 = 自动化, 3 = 工作台 */
  activeTabIndex: 0 | 1 | 2 | 3;
  profile: WorkflowProfileMeta;
  tone: "store-a" | "store-b" | "social" | "seedance";
  composerText: string;
  composerTyping: boolean;
  composerBusy: boolean;
  selectedSkill?: { skill: string; script: string };
  telemetry?: WcTelemetryBar;
  hideBottomComposer?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const t = WORKBENCH_COPY[locale];
  const allTabs = [...demo.tabs, t.tab];

  return (
    <div
      className={`wfc-client ${hideBottomComposer ? "no-bottom-composer " : ""}${telemetry && !hideBottomComposer ? "has-telemetry " : ""}${className}`.trim()}
    >
      {/* Authentic WebCross Left Sidebar */}
      <aside className="wfc-sidebar" aria-hidden="true">
        <div className="wfc-mac-dots">
          <i className="is-red" />
          <i className="is-yellow" />
          <i className="is-green" />
        </div>
        <Image className="wfc-logo" src="/brand/webcross-horizontal.webp" alt="" width={1200} height={314} unoptimized />
        <div className="wfc-side-group">
          <small>{demo.workspace}</small>
          <span>{demo.window}</span>
          <span className="is-current">{demo.assistant}</span>
        </div>
        <div className="wfc-side-group">
          <small>{demo.system}</small>
          <span>{demo.settings}</span>
          <span>{demo.guide}</span>
        </div>
        <div className="wfc-connections">
          <div>
            <strong>{demo.access}</strong>
            <span className="wfc-conn-invite">{t.invite}</span>
          </div>
          <p>
            <i />
            WebSocket
            <small>{t.wsIdle}</small>
          </p>
          <p className="is-ready">
            <i />
            MCP
            <small>{t.mcpConnected}</small>
          </p>
          <p className="is-ready">
            <i />
            CLI
            <small>{t.cliReady}</small>
          </p>
        </div>
      </aside>

      {/* Main Content Area: Topbar + Live Canvas + Optional Bottom Composer & Telemetry Strip */}
      <div className="wfc-main">
        <div className="wfc-topbar" aria-hidden="true">
          <div className="wfc-history">
            <span>↶ {demo.history}</span>
            <span>＋ {demo.newChat}</span>
          </div>
          <div className="wfc-view-tabs">
            {allTabs.map((tab, index) => (
              <span className={activeTabIndex === index ? "is-active" : ""} key={tab}>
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

        <div className="wfc-canvas">{children}</div>

        {!hideBottomComposer && (
          <div className="wfc-composer-dock" aria-hidden="true">
            <div className="wfc-composer">
              <div className={`wfc-composer-input${composerTyping ? " is-typing" : ""}`} title={composerText || demo.composer}>
                <span>{composerText || demo.composer}</span>
                {composerTyping && <i />}
              </div>
              <div className="wfc-composer-tools">
                <span className="wfc-composer-plus">＋</span>
                {selectedSkill && (
                  <>
                    <span className="wfc-composer-skill">
                      <b>SKILL</b>
                      {selectedSkill.skill}
                      <WcCheck />
                    </span>
                    <span className="wfc-composer-script">
                      <b>JS</b>
                      {selectedSkill.script}
                    </span>
                  </>
                )}
                <span className="wfc-composer-mode">{demo.labels.composerMode}</span>
                <b className={`wfc-composer-send${composerTyping ? "" : composerBusy ? " is-busy" : " is-idle"}`}>
                  {composerBusy ? "■" : "↑"}
                </b>
              </div>
            </div>

            {telemetry && (
              <div className={`wfc-telemetry-strip${telemetry.fast ? " is-fast" : ""}`}>
                <span className="wfc-tele-mode">
                  <i />
                  {telemetry.mode}
                </span>
                <span className="wfc-tele-metric">⏱ {telemetry.elapsed}</span>
                <span className="wfc-tele-metric">◈ {telemetry.tokens}</span>
                {telemetry.savingsBadge && <strong className="wfc-tele-badge">{telemetry.savingsBadge}</strong>}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
