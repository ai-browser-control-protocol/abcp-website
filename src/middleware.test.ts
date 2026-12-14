/**
 * Covers the public URL routing that selects the regional prerendered pages.
 */
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import middleware from "./middleware";

describe("regional page routing", () => {
  it.each([
    ["webcrossai.cn", "cn"],
    ["cn-origin.webcross.ai", "cn"],
    ["webcross.ai", "global"],
  ])("rewrites %s to the %s page without redirecting", (host, region) => {
    const url = `https://${host}/en/download?_rsc=example`;
    const response = middleware(new NextRequest(url, {
      headers: { host, rsc: "1", "x-vercel-ip-country": "CN" },
    }));

    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-next")).toBeNull();
    expect(response.headers.get("x-middleware-request-x-next-intl-locale")).toBe("en");
    expect(response.headers.get("x-middleware-rewrite")).toBe(
      `https://${host}/${region}/en/download?_rsc=example`,
    );
  });

  it.each(["zh", "en", "ja", "ko"])("serves the %s invitation page on the China domain", (locale) => {
    const host = "webcrossai.cn";
    const response = middleware(new NextRequest(`https://${host}/${locale}/download/invite`, {
      headers: { host, "accept-language": "zh" },
    }));

    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-request-x-next-intl-locale")).toBe(locale);
    expect(response.headers.get("x-middleware-rewrite")).toBe(`https://${host}/cn/${locale}/download/invite`);
  });

  it("preserves the country redirect before selecting a static page", () => {
    const response = middleware(new NextRequest("https://webcross.ai/en/download", {
      headers: { host: "webcross.ai", "x-vercel-ip-country": "CN" },
    }));

    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("https://webcrossai.cn/en/download");
    expect(response.cookies.get("geo-settled")?.value).toBe("1");
  });

  it("preserves locale negotiation at the root", () => {
    const response = middleware(new NextRequest("https://webcrossai.cn/", {
      headers: { "accept-language": "ja" },
    }));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("https://webcrossai.cn/ja");
  });

  it("rejects public requests for an internal regional path", () => {
    const response = middleware(new NextRequest("https://webcross.ai/cn/en/download"));

    expect(response.status).toBe(404);
  });
});
