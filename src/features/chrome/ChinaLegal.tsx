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
      <Link href="/privacy">{privacy}</Link>
      <Link href="/agreement">{agreement}</Link>
    </div>
  );
}
