/**
 * Guide chapter: interactive quick start & operating guide for WebCross.
 *
 * Adapted to the latest abcp-platform User workbench layout:
 *   - Built-in AI Assistant model services configuration deck
 *   - Step 1: Skill installation dialog (Universal, Claude, Codex + checkboxes)
 *   - Step 2: External agent windows (Claude Code, ChatGPT, WebCross AI Assistant)
 *   - Shared sidebar: icon nav groups (Guide before Settings) + Connections card
 */
"use client";

import { useState } from "react";
import Image from "next/image";
import { FaqSection } from "@/components/ui/FaqSection";
import type { SiteRegion } from "@/content/site";
import type { Locale } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { GuideStep3Agents } from "./GuideStep3Agents";
import { AssistantGuide } from "./AssistantGuide";
import "./guide-chapter.css";

type GuideMockupCopy = Messages["guide"]["mockup"];

/** Tip icon 1 — local-first: a laptop the agent never leaves. */
function LocalDeviceGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4.5" width="16" height="11" rx="1.6" />
      <path d="M2.5 19h19" />
      <path d="M9.2 8.2h5.6" />
      <path d="M9.2 11.4h3.4" />
      <path d="m14.6 9.6 1 1 1.8-2" />
    </svg>
  );
}

/** Tip icon 2 — dedicated prompt rules: a command line wearing a badge. */
function PromptRuleGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="14.5" rx="2.2" />
      <path d="m7 9 2.6 2.6L7 14.2" />
      <path d="M12.4 14.2h4.4" />
      <path d="M8.5 21h7" />
    </svg>
  );
}

/** Tip icon 3 — environment isolation: separate windows side by side. */
function IsolationGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="8" height="15" rx="2" />
      <rect x="13" y="4.5" width="8" height="15" rx="2" />
      <path d="M6 8h2M6 11h2M16 8h2M16 11h2" />
      <path d="M11 12h2" />
    </svg>
  );
}

const TIP_GLYPHS = [LocalDeviceGlyph, PromptRuleGlyph, IsolationGlyph];

/* Inline 15px sidebar icons mirroring abcp-platform SideNavIcon.tsx */
function BrowserNavIcon() {
  return (
    <svg className="user-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </svg>
  );
}

function AssistantNavIcon() {
  return (
    <svg className="user-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.8 5.6a2.2 2.2 0 0 0 1.4 1.4L21 12l-5.8 1.9a2.2 2.2 0 0 0-1.4 1.4L12 21l-1.8-5.6a2.2 2.2 0 0 0-1.4-1.4L3 12l5.8-1.9a2.2 2.2 0 0 0 1.4-1.4L12 3z" />
    </svg>
  );
}

function GuideNavIcon() {
  return (
    <svg className="user-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function SettingsNavIcon() {
  return (
    <svg className="user-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ConnectionsNavIcon() {
  return (
    <svg className="user-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3v5M16 3v5M6 8h12v3a6 6 0 0 1-12 0ZM12 17v4" />
    </svg>
  );
}

function InviteNavIcon() {
  return (
    <svg className="user-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M9 12h6M12 9v6" />
    </svg>
  );
}

/** Authentic brand marks matching abcp-platform SkillInstallationPrompt.tsx */
function UniversalSkillIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7.5 12 4l8 3.5-8 3.5L4 7.5Z" />
      <path d="m4 12 8 3.5 8-3.5M4 16.5l8 3.5 8-3.5" />
    </svg>
  );
}

function ClaudeSkillIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="#D97757" aria-hidden="true">
      <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    </svg>
  );
}

function CodexSkillIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path
        clipRule="evenodd"
        d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"
      />
    </svg>
  );
}

function SkillCheckbox({ checked }: { checked?: boolean }) {
  return (
    <span className={`user-skill-checkbox${checked ? " is-checked" : ""}`} aria-hidden="true">
      {checked ? (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
        </svg>
      ) : null}
    </span>
  );
}

/** Common User Application Window Titlebar */
function UserAppTitlebar({ mockup }: { mockup: GuideMockupCopy }) {
  return (
    <div className="user-window-titlebar">
      <div className="user-traffic-lights">
        <span className="user-traffic-dot red" />
        <span className="user-traffic-dot yellow" />
        <span className="user-traffic-dot green" />
      </div>
      <span className="user-login-badge">{mockup.navLogin}</span>
    </div>
  );
}

/** Latest abcp-platform User Sidebar (icon groups, Guide before Settings, Connections card) */
function UserAppSidebar({ mockup }: { mockup: GuideMockupCopy }) {
  return (
    <aside className="user-side-nav">
      <div className="user-side-top">
        <div className="user-side-brand">
          <Image
            className="user-brand-logo-image"
            src="/brand/webcross-horizontal.webp"
            alt="WebCross"
            width={1200}
            height={314}
            sizes="110px"
          />
        </div>

        <div className="user-nav-group-section" aria-label={mockup.groupWorkspace}>
          <div className="user-nav-items-group">
            <button type="button" className="user-nav-item-btn is-active" tabIndex={-1}>
              <BrowserNavIcon />
              <span>{mockup.navBrowsers}</span>
            </button>
            <button type="button" className="user-nav-item-btn" tabIndex={-1}>
              <AssistantNavIcon />
              <span>{mockup.navAgentChat}</span>
            </button>
          </div>
        </div>

        <div className="user-nav-group-section has-divider" aria-label={mockup.groupSystem}>
          <div className="user-nav-items-group">
            <button type="button" className="user-nav-item-btn" tabIndex={-1}>
              <GuideNavIcon />
              <span>{mockup.navGuide}</span>
            </button>
            <button type="button" className="user-nav-item-btn" tabIndex={-1}>
              <SettingsNavIcon />
              <span>{mockup.navSettings}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="user-side-connections">
        <div className="user-side-connections-header">
          <span className="user-side-connections-title">
            <ConnectionsNavIcon />
            <span>{mockup.sideAccess}</span>
          </span>
          <span className="user-side-connections-state">
            <i className="user-protocol-status-dot" aria-hidden="true" />
            <span>{mockup.statusCallable}</span>
          </span>
        </div>
        <div className="user-protocol-strip" aria-hidden="true">
          <span className="user-protocol-chip">
            <i className="user-protocol-status-dot" />
            <span>{mockup.connCli}</span>
          </span>
        </div>
        <div className="user-side-invite-btn" aria-hidden="true">
          <InviteNavIcon />
          <span>{mockup.sideInvite}</span>
        </div>
      </div>
    </aside>
  );
}

/** Step 1: Latest SkillInstallationPrompt dialog mockup */
function UserStep1SkillMockup({ mockup }: { mockup: GuideMockupCopy }) {
  return (
    <div className="user-app-window">
      <UserAppTitlebar mockup={mockup} />

      <div className="user-workbench-shell">
        <UserAppSidebar mockup={mockup} />

        <div className="user-workbench-content is-dimmed" aria-hidden="true">
          <div className="user-workbench-bg-title">{mockup.navBrowsers}</div>
        </div>

        <div className="user-dialog-backdrop">
          <div className="user-skill-dialog">
            <button type="button" className="user-dialog-close-btn" aria-label="Close" tabIndex={-1}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="m7 7 10 10M17 7 7 17" />
              </svg>
            </button>

            <h2 className="user-dialog-h2">{mockup.dialogTitle}</h2>
            <p className="user-dialog-msg">{mockup.dialogDesc}</p>

            <span className="user-skill-targets-label">{mockup.sectionLabel}</span>

            <div className="user-skill-targets-list">
              <div className="user-skill-target-card is-active">
                <div className="user-target-left">
                  <div className="user-target-icon-box">
                    <UniversalSkillIcon />
                  </div>
                  <span className="user-target-title">{mockup.target1Name}</span>
                  <span className="user-target-badge-pill">{mockup.badgeRecommended}</span>
                  <span className="user-target-badge-pill install-pill">{mockup.badgeInstall}</span>
                </div>
                <SkillCheckbox checked />
              </div>

              <div className="user-skill-target-card is-active">
                <div className="user-target-left">
                  <div className="user-target-icon-box is-claude">
                    <ClaudeSkillIcon />
                  </div>
                  <span className="user-target-title">{mockup.target2Name}</span>
                  <span className="user-target-badge-pill">{mockup.badgeRecommended}</span>
                  <span className="user-target-badge-pill install-pill">{mockup.badgeInstall}</span>
                </div>
                <SkillCheckbox checked />
              </div>

              <div className="user-skill-target-card">
                <div className="user-target-left">
                  <div className="user-target-icon-box is-muted">
                    <CodexSkillIcon />
                  </div>
                  <span className="user-target-title">{mockup.target3Name}</span>
                  <span className="user-target-badge-pill install-pill">{mockup.badgeInstall}</span>
                </div>
                <SkillCheckbox />
              </div>
            </div>

            <footer className="user-dialog-footer">
              <div className="user-dialog-note">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>{mockup.dialogNote}</span>
              </div>
              <div className="user-dialog-actions">
                <button type="button" className="user-btn-quiet" tabIndex={-1}>
                  {mockup.btnDismiss}
                </button>
                <button type="button" className="user-btn-primary" tabIndex={-1}>
                  {mockup.btnInstall}
                </button>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GuideChapter({
  region,
  copy,
}: {
  region: SiteRegion;
  locale: Locale;
  copy: Messages["guide"];
}) {
  const [activeStepId, setActiveStepId] = useState<number>(1);

  return (
    <article className="chapter guide-page">
      <div className="guide-opening">
        <header className="guide-hero">
          <div className="guide-hero-eyebrow">
            <span className="guide-hero-eyebrow-dot" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </div>
          <h1 className="guide-hero-title">{copy.heading}</h1>
          <p className="guide-hero-lead">{copy.subheading}</p>
          <nav className="guide-mode-pills" aria-label={copy.title}>
            <a href="#guide-assistant" className="guide-mode-pill is-primary">
              {copy.tabAssistant}
            </a>
            <a href="#guide-steps" className="guide-mode-pill">
              {copy.tabExternal}
            </a>
          </nav>
        </header>

        <div className="guide-assistant-shell">
          <div className="guide-assistant-deck">
            <AssistantGuide region={region} copy={copy.assistant} />
          </div>
        </div>
      </div>

      <section
        className="guide-walkthrough guide-steps-section"
        id="guide-steps"
        aria-labelledby="external-guide-title"
        tabIndex={-1}
      >
        <div className="guide-external-heading">
          <span className="guide-editorial-kicker" aria-hidden="true">External Agents</span>
          <h2 id="external-guide-title">{copy.externalTitle}</h2>
          <p>{copy.externalIntro}</p>
        </div>

        <div className="guide-stepper-container">
          <div className="guide-steps-column">
            <div className="guide-steps-tablist" role="tablist">
              {copy.steps.map((step) => {
                const isSelected = activeStepId === step.id;
                return (
                  <div
                    key={step.id}
                    role="tab"
                    tabIndex={0}
                    aria-selected={isSelected}
                    className={`guide-step-card${isSelected ? " is-active" : ""}`}
                    onClick={() => setActiveStepId(step.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveStepId(step.id);
                      }
                    }}
                  >
                    <div className="guide-step-header">
                      <span className="guide-step-id-badge">
                        {String(step.id).padStart(2, "0")}
                      </span>
                      <span className="guide-step-tag">{step.tag}</span>
                    </div>
                    <h3 className="guide-step-title">{step.title}</h3>
                    <p className="guide-step-desc">{step.desc}</p>
                  </div>
                );
              })}
            </div>

            <aside className="guide-fallback-note" aria-label={copy.externalFallback.title}>
              <p className="guide-fallback-note-title">{copy.externalFallback.title}</p>
              <p className="guide-fallback-note-desc">{copy.externalFallback.desc}</p>
            </aside>
          </div>

          <div aria-live="polite" className="guide-mockup-column">
            <div className="guide-mockup-swap" key={activeStepId}>
              {activeStepId === 1 ? (
                <UserStep1SkillMockup mockup={copy.mockup} />
              ) : null}
              {activeStepId === 2 ? <GuideStep3Agents copy={copy.mockup} /> : null}
            </div>
          </div>
        </div>
      </section>

      <section className="guide-tips-section">
        <div className="guide-section-heading">
          <span className="guide-editorial-kicker" aria-hidden="true">Security &amp; Isolation</span>
          <h2>{copy.tipsTitle}</h2>
        </div>
        <div className="guide-tips-grid">
          {copy.tips.map((tip, idx) => {
            const TipGlyph = TIP_GLYPHS[idx % TIP_GLYPHS.length];
            return (
              <article key={tip.title} className={`guide-tip-card guide-tip-card-${idx % 3}`}>
                <div className="guide-tip-art" aria-hidden="true">
                  <div className="guide-tip-window"><TipGlyph /><i /></div>
                </div>
                <h3 className="guide-tip-title">{tip.title}</h3>
                <p className="guide-tip-desc">{tip.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="guide-faq-section">
        <div className="guide-faq-kicker-wrap" aria-hidden="true">
          <span className="guide-editorial-kicker">Questions</span>
        </div>
        <FaqSection copy={copy.faq} />
      </section>
    </article>
  );
}
