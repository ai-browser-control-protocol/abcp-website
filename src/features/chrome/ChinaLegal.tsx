/**
 * Compliance links for the mainland China site's footer.
 */
import { getMessages } from "@/i18n/messages";
import type { ChromeCopy } from "@/content/models";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";

export function ChinaLegal({ chrome }: { chrome: ChromeCopy }) {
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
      <a
        className="footer-icp footer-police-filing"
        href={site.policeFilingUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static badge asset, no optimization needed */}
        <img src="/police-filing-badge.png" alt="" width={20} height={22} />
        {site.policeFiling}
      </a>
      <Link href="/privacy">{privacy}</Link>
      <Link href="/agreement">{agreement}</Link>
    </div>
  );
}
