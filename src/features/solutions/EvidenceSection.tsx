/**
 * Section 06 — auditable action records with human takeover.
 *
 * The visual is a CSS/DOM mockup of the real WebCross client on
 * x.com/compose/post: app titlebar, sidebar, 返回 / 页面来源, the 发布新贴文
 * title, the 动作记录 / 导航历史 tabs and the evidence chain for publishing a
 * post (human verification pause, composer field read, publish-button check,
 * the 18-operation workflow and the page-state binding). No bitmap and no outer
 * frame: the client window itself is the figure, which keeps the section inside
 * roughly one screen and every label crisp at any density.
 *
 * The confirmation control changes the state of this local demonstration.
 */
"use client";

import Image from "next/image";
import { useState } from "react";
import type { SolutionsCopy } from "@/content/solutions";
import "./evidence-section.css";

type RecordTone = "human" | "ok" | "flow";

const pointIcons = [
  "M8 5v14m8-14v14",
  "M3 10a9 9 0 1 1 2 8M3 4v6h6m3-4v6l4 2",
  "m4 12 5 5L20 6",
];

interface ActionRecord {
  tone: RecordTone;
  title: string;
  /** Protocol method shown under the title, like the real client */
  method?: string;
  /** Small line under a workflow title, e.g. 18 个操作 */
  sub?: string;
  state?: string;
  time: string;
  /** Inline action link on the workflow row */
  action?: string;
}

/** The publishing evidence chain, rewritten from the real client capture. */
type EvidenceMockup = SolutionsCopy["evidence"]["mockup"];

function actionRecords(mockup: EvidenceMockup): ActionRecord[] {
  return [
    {
      tone: "ok",
      title: mockup.readFields,
      method: "DOM.getAXTree",
      state: mockup.done,
      time: "04:43 PM",
    },
    {
      tone: "ok",
      title: mockup.checkPost,
      method: "DOM.getDetails",
      state: mockup.done,
      time: "04:43 PM",
    },
    {
      tone: "flow",
      title: mockup.workflow,
      sub: mockup.operations,
      state: mockup.done,
      time: "04:43 PM",
      action: mockup.details,
    },
    {
      tone: "ok",
      title: mockup.checkBinding,
      method: "Page.getState",
      state: mockup.done,
      time: "04:42 PM",
    },
  ];
}

function ClientSidebar({ mockup }: { mockup: EvidenceMockup }) {
  return (
    <aside className="evd-side">
      <div className="evd-brand">
        <Image src="/brand/webcross-horizontal.webp" alt="" width={116} height={30} />
      </div>

      <div className="evd-side-group" aria-label={mockup.workspace}>
        <span className="evd-side-item evd-side-item--active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>
          <span>{mockup.windows}</span>
        </span>
        <span className="evd-side-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.6a2.2 2.2 0 0 0 1.4 1.4L21 12l-5.8 1.9a2.2 2.2 0 0 0-1.4 1.4L12 21l-1.8-5.6a2.2 2.2 0 0 0-1.4-1.4L3 12l5.8-1.9a2.2 2.2 0 0 0 1.4-1.4L12 3z" /></svg>
          <span>{mockup.assistant}</span>
        </span>
      </div>

      <div className="evd-side-group" aria-label={mockup.system}>
        <span className="evd-side-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
          <span>{mockup.guide}</span>
        </span>
        <span className="evd-side-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
          <span>{mockup.settings}</span>
        </span>
      </div>

      <div className="evd-side-foot">
        <div className="evd-side-card">
          <span className="evd-side-card-head">
            <span>{mockup.access}</span>
            <em className="evd-side-ready">
              <i />
              {mockup.available}
            </em>
          </span>
          <span className="evd-side-chip">
            <i />
            CLI
          </span>
          <span className="evd-side-invite">{mockup.invite}</span>
        </div>
      </div>
    </aside>
  );
}

function RecordRow({ record }: { record: ActionRecord }) {
  return (
    <li className={`evd-row evd-row--${record.tone}`}>
      <i className="evd-row-dot" />
      <div className="evd-row-copy">
        <span className="evd-row-title">{record.title}</span>
        {record.method ? <span className="evd-row-method">{record.method}</span> : null}
        {record.sub ? <span className="evd-row-sub">{record.sub}</span> : null}
      </div>
      <span className="evd-row-state">
        {record.state ? <b role={record.tone === "human" ? "status" : undefined}>{record.state}</b> : null}
        <i>{record.time}</i>
      </span>
      {record.action ? (
        <span className="evd-row-action">{record.action}</span>
      ) : (
        <span className="evd-row-expand" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="12" height="12">
            <path d="m4.5 6 3.5 3.5L11.5 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
        </span>
      )}
    </li>
  );
}

export function EvidenceSection({ copy }: { copy: SolutionsCopy["evidence"] }) {
  const [confirmed, setConfirmed] = useState(false);
  const { checkpoint, mockup } = copy;

  return (
    <section className="sol-section" id="evidence">
      <div className="sol-section-head evd-head">
        <div>
          <span className="sol-kicker">{copy.kicker}</span>
          <h2 className="sol-heading">{copy.title}</h2>
        </div>
        <p className="sol-lead">{copy.lead}</p>
      </div>

      <div
        className="evd-body"
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse" && !event.currentTarget.matches(":has(:focus-visible)")) setConfirmed(false);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) setConfirmed(false);
        }}
      >
        <figure className="evd-figure" aria-label={copy.caption} data-checkpoint={confirmed ? "resumed" : "pending"}>
          <div className="evd-client">
            <div className="evd-titlebar">
              <span className="evd-titlebar-login">{mockup.login}</span>
              <i className="evd-winctl evd-winctl--min" />
              <i className="evd-winctl evd-winctl--max" />
              <i className="evd-winctl evd-winctl--close" />
            </div>

            <ClientSidebar mockup={mockup} />

            <div className="evd-main">
              <div className="evd-topbar">
                <span className="evd-back">
                  <i className="evd-back-caret" />
                  {mockup.back}
                </span>
                <div className="evd-topbar-status">
                  <i className="evd-status-dot" aria-hidden="true" />
                  <span className="evd-open">{mockup.open}</span>
                </div>
              </div>

              <div className="evd-page-head">
                <div className="evd-title-block">
                  <span className="evd-page-title">{mockup.publish}</span>
                  <span className="evd-url">https://x.com/compose/post</span>
                </div>
                <dl className="evd-source">
                  <dt className="evd-source-label">{mockup.pageSource}</dt>
                  <dd>
                    <span className="evd-source-value">{mockup.popup}</span>
                    <span className="evd-source-meta">{mockup.sourceTab}</span>
                    <span className="evd-source-link">https://x.com/home</span>
                  </dd>
                </dl>
              </div>

              <div className="evd-tab-bar">
                <div className="evd-tab-strip">
                  <span className="evd-page-pill">x.com</span>
                  <span className="evd-page-pill evd-page-pill--active">{mockup.publish}</span>
                </div>
                <span className="evd-tab-search">
                  <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                    <circle cx="7" cy="7" r="4.5" />
                    <path d="m10.5 10.5 3 3" />
                  </svg>
                  <span>{mockup.searchTabs}</span>
                </span>
                <span className="evd-tab-toggle">
                  <span className="evd-switch" aria-hidden="true" />
                  <span>{mockup.closedTabs}</span>
                </span>
              </div>
              <div className="evd-tabs">
                <span className="evd-tab evd-tab--active">{mockup.actions}</span>
                <span className="evd-tab">{mockup.navigation}</span>
              </div>

              <div className="evd-records">
                <div className="evd-records-head">
                  <span className="evd-records-label">
                    {mockup.actions}
                  </span>
                  <span className="evd-records-tools">
                    <span className="evd-sort"><em>{mockup.newest}</em><em>{mockup.oldest}</em></span>
                    <span className="evd-records-updated">{mockup.updated}</span>
                    <button type="button" className="evd-confirm" onClick={() => setConfirmed(!confirmed)}>
                      {confirmed ? checkpoint.replay : checkpoint.confirm}
                    </button>
                  </span>
                </div>
                <ul className="evd-rows">
                  <RecordRow record={{
                    tone: "human",
                    title: confirmed ? checkpoint.result : checkpoint.prompt,
                    method: "Hitl.requestPause",
                    state: confirmed ? checkpoint.resumed : checkpoint.pending,
                    time: "04:44 PM",
                  }} />
                  {actionRecords(mockup).map((record) => (
                    <RecordRow key={`${record.tone}-${record.title}`} record={record} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </figure>

        <ul className="evd-points">
          {copy.callouts.map((callout, index) => (
            <li className="evd-point" key={callout.title}>
              <span className="evd-point-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24"><path d={pointIcons[index]} /></svg>
              </span>
              <div className="evd-point-copy">
                <h3>{callout.title}</h3>
                <p>{callout.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
