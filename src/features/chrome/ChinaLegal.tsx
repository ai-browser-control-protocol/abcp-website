/**
 * China-only compliance links (ICP filing / privacy policy / service agreement).
 * Dynamic part under PPR: reads the request host to decide whether the current
 * domain is the filed mainland-China domain. The prerendered shell renders the
 * fallback (empty); the real content streams in per request. Unfiled domains
 * such as webcross.ai always render null.
 */
import { Suspense } from "react";
import { headers } from "next/headers";
import { getMessages } from "@/i18n/messages";
import type { ChromeCopy } from "@/content/models";
import { isChinaHost, site } from "@/content/site";
import { Link } from "@/i18n/navigation";

/** Resolve the real client host: prefer x-forwarded-host (behind CDN/edge proxies), fall back to Host. */
async function requestHost(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-host") ?? h.get("host") ?? "";
}

async function ChinaLegalContent({ chrome }: { chrome: ChromeCopy }) {
  const host = (await requestHost()).split(",")[0]?.trim() ?? "";
  if (!isChinaHost(host)) return null;
  // Compliance labels are read server-side from the catalog so they never enter
  // the client-bound flight payload of non-China domains.
  const { privacy, agreement } = getMessages(chrome.locale).footer;
  return (
    <div className="footer-legal-links">
      <a
        className="footer-icp"
        href={site.icpUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {site.icp}
      </a>
      <Link href="/privacy">{privacy}</Link>
      <Link href="/agreement">{agreement}</Link>
    </div>
  );
}

export function ChinaLegal({ chrome }: { chrome: ChromeCopy }) {
  return (
    <Suspense fallback={null}>
      <ChinaLegalContent chrome={chrome} />
    </Suspense>
  );
}
