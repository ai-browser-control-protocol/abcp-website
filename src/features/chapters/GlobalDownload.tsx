/** Global download entry point backed by GitHub Releases. */
"use client";

import { fetchGithubReleases } from "@/content/github-releases";
import { EMPTY_DESKTOP_RELEASES, isStableRelease } from "@/content/releases";
import { DownloadModern, type DownloadPresentationProps } from "./DownloadModern";
import { useDownloadReleases } from "./useDownloadReleases";

export function GlobalDownload({ githubUrl, ...view }: DownloadPresentationProps & { githubUrl?: string }) {
  const releases = useDownloadReleases(fetchGithubReleases, githubUrl, EMPTY_DESKTOP_RELEASES);
  const version = releases?.macos.version || releases?.windows.version;
  let summary;
  if (version) {
    const { stableLabel, betaLabel, betaValue } = view.copy;
    summary = isStableRelease(version)
      ? { version, label: stableLabel }
      : { version, label: betaLabel, badge: betaValue };
  }
  return <DownloadModern {...view} releases={releases} summary={summary} />;
}
