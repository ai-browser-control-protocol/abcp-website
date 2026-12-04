import { describe, expect, it } from "vitest";
import { getHomeCopy } from "./home";
import { LOCALES } from "./types";

describe("homepage content", () => {
  it.each(LOCALES)("provides the complete task-led story for %s", (locale) => {
    const copy = getHomeCopy(locale);
    expect(copy.hero.titleA.length).toBeGreaterThan(0);
    expect(copy.hero.scrollHint.length).toBeGreaterThan(0);
    expect(copy.hero.previewCards).toHaveLength(4);
    expect(copy.workflow.steps).toHaveLength(3);
    expect(copy.workflow.subtitle).toContain("RPA");
    expect(copy.workflow.demo.floatingCmd.placeholder.length).toBeGreaterThan(0);
    expect(copy.workflow.demo.floatingCmd.ctaLabel.length).toBeGreaterThan(0);
    expect(copy.workflow.demo.floatingCmd.sceneBadges).toHaveLength(4);
    const { listing, social, seedance, publish } = copy.workflow.demo.scenarios;
    expect(listing.steps).toHaveLength(3);
    expect(listing.prompts).toHaveLength(3);
    expect(listing.storeA.fields).toHaveLength(4);
    expect(listing.storeA.galleryFiles).toHaveLength(6);
    expect(listing.save.plan).toHaveLength(4);
    expect(listing.save.files).toHaveLength(3);
    expect(listing.storeB.items).toHaveLength(3);
    expect(listing.storeB.skill.length).toBeGreaterThan(0);
    expect(social.sectionTitle.length).toBeGreaterThan(0);
    expect(social.sectionSubtitle.length).toBeGreaterThan(0);
    expect(social.steps).toHaveLength(3);
    expect(social.prompts).toHaveLength(3);
    expect(social.capture.comments).toHaveLength(4);
    expect(social.capture.comments.filter((item) => item.isInquiry).length).toBeGreaterThanOrEqual(3);
    expect(social.capture.comments.some((item) => !item.isInquiry)).toBe(true);
    expect(social.drafts.items).toHaveLength(3);
    expect(social.dm.threads).toHaveLength(2);
    expect(social.dm.skill.length).toBeGreaterThan(0);
    expect(seedance.sectionTitle.length).toBeGreaterThan(0);
    expect(seedance.sectionSubtitle.length).toBeGreaterThan(0);
    expect(seedance.steps).toHaveLength(3);
    expect(seedance.prompts).toHaveLength(3);
    expect(seedance.generate.candidates).toHaveLength(3);
    expect(seedance.generate.candidates.some((item) => item.approved)).toBe(true);
    expect(seedance.generate.candidates.some((item) => !item.approved)).toBe(true);
    expect(seedance.save.plan).toHaveLength(4);
    expect(seedance.save.files).toHaveLength(3);
    expect(seedance.reuse.candidates).toHaveLength(3);
    expect(seedance.reuse.flowBadges).toHaveLength(4);
    expect(seedance.reuse.skill.length).toBeGreaterThan(0);
    expect(publish.sectionTitle.length).toBeGreaterThan(0);
    expect(publish.sectionSubtitle.length).toBeGreaterThan(0);
    expect(publish.moreCasesLabel.length).toBeGreaterThan(0);
    expect(publish.steps).toHaveLength(3);
    expect(publish.prompts).toHaveLength(3);
    expect(publish.run.posts).toHaveLength(5);
    expect(publish.run.posts.map((p) => p.platform)).toEqual([
      "facebook",
      "x",
      "instagram",
      "threads",
      "pinterest",
    ]);
    expect(publish.save.plan).toHaveLength(4);
    expect(publish.save.files).toHaveLength(3);
    expect(publish.reuse.posts).toHaveLength(5);
    expect(publish.reuse.skill.length).toBeGreaterThan(0);
    expect(copy.background.stage.profiles).toHaveLength(3);
    expect(copy.background.stage.beatCaptions).toHaveLength(4);
    expect(copy.cases.items).toHaveLength(3);
    expect(copy.comparison.columns).toHaveLength(5);
    expect(copy.comparison.dimensions).toHaveLength(9);
    expect(copy.comparison.dimensions.every((row) => row.values.length === copy.comparison.columns.length)).toBe(true);
    expect(copy.comparison.dimensions.every((row) => row.label.length > 0 && row.webcross.value.length > 0)).toBe(true);
    expect(copy.closing.title.length).toBeGreaterThan(0);
    expect(copy.closing.titleAccent.length).toBeGreaterThan(0);
    expect(copy.closing.secondary.length).toBeGreaterThan(0);
    expect(copy.faq.items).toHaveLength(6);
    expect(copy.background.comparisonRows).toHaveLength(4);
    expect(copy.background.webcrossTitle).toContain("WebCross AI Agent");
    expect(copy.background.ordinaryItems).toHaveLength(4);
    expect(copy.marketplace.categories.map((category) => category.name)).toEqual([
      "Amazon",
      "TikTok Shop",
      "Airbnb",
      "YouTube",
      "Reddit",
      "X",
      "WhatsApp",
      "Facebook",
      "Instagram",
      "LinkedIn",
      "Zillow",
      "Google & Bing SERP",
    ]);
    expect(copy.marketplace.categories.every((category) => category.cards.length === 4)).toBe(true);
    expect(copy.marketplace.categories.flatMap((category) => category.cards).some((card) => card.kind === "skill")).toBe(true);
    expect(copy.marketplace.categories.flatMap((category) => category.cards).some((card) => card.kind === "script")).toBe(true);
    const sectionTitles = [
      copy.workflow.title,
      social.sectionTitle,
      seedance.sectionTitle,
      publish.sectionTitle,
      copy.background.title,
      copy.environment.title,
      copy.marketplace.title,
      copy.cases.title,
      copy.comparison.title,
      copy.faq.title,
    ];
    expect(sectionTitles.every((title) => !/[。.]$/.test(title))).toBe(true);
  });

  it("explains how validated tasks become reusable assets", () => {
    for (const locale of LOCALES) {
      const copy = getHomeCopy(locale);
      expect(copy.workflow.subtitle.length).toBeGreaterThan(0);
      const tokenRow = copy.comparison.dimensions.find(({ feature }) => feature === "tokens");
      expect(tokenRow?.webcross.value).toContain("0");
      expect(tokenRow?.webcross.note).toBeTruthy();
      expect(copy.tech.architecture).toHaveLength(3);
      expect(copy.tech.benchmarkRows.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("uses localized homepage headlines", () => {
    for (const locale of LOCALES) {
      const { hero, closing } = getHomeCopy(locale);
      expect(closing.title).toBe(hero.titleA);
      expect(closing.titleAccent).toBe(hero.titleB);
    }
    expect(getHomeCopy("zh").hero.titleA).toContain("重复工作");
    expect(getHomeCopy("ja").hero.titleB).toBe("毎日に、もっとゆとりを");
    expect(getHomeCopy("ko").hero.titleB).toBe("중요한 일에 집중하세요");
  });
});
