import { describe, expect, it } from "vitest";
import { getGuideProviders } from "./guide-providers";

describe("getGuideProviders", () => {
  it("shows only GLM, DeepSeek, MiniMax, and Kimi in the China region", () => {
    const cn = getGuideProviders("cn");
    const allowed = ["GLM-5.3", "DeepSeek V4.1-flash", "MiniMax-M4", "Kimi K3.1-pro"];
    const allowedSet = new Set(allowed);

    expect(cn.openrouter).toEqual(allowed);
    for (const models of Object.values(cn)) {
      for (const model of models) {
        expect(allowedSet.has(model)).toBe(true);
      }
    }
    expect(cn["minimax-cn"]).toEqual(["MiniMax-M4"]);
    expect(cn.minimax).toEqual(["MiniMax-M4"]);
  });

  it("keeps the full seven-model catalog in the global region", () => {
    const global = getGuideProviders("global");
    expect(global.openrouter).toHaveLength(7);
    expect(global.openrouter).toContain("GPT-6.2 Sol");
    expect(global.openrouter).toContain("Claude Opus 5.5");
    expect(global.openrouter).toContain("Qwen4-Max");
    expect(global.openrouter).toContain("gemini-4-carbon");
  });
});
