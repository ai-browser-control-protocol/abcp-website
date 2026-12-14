/** China-specific download entry point. */
"use client";

import { fetchChinaReleases, type ChinaReleaseConfig } from "@/content/china-releases";
import { isStableRelease, type DesktopReleases } from "@/content/releases";
import { DownloadModern, type DownloadPresentationProps } from "./DownloadModern";
import { useDownloadReleases } from "./useDownloadReleases";

export function ChinaDownload({ config, ...view }: DownloadPresentationProps & { config: ChinaReleaseConfig }) {
  const releases = useDownloadReleases(fetchChinaReleases, config);
  return <ChinaDownloadBoard {...view} releases={releases} />;
}

export function ChinaDownloadBoard({ releases, ...view }: DownloadPresentationProps & { releases: DesktopReleases | null }) {
  const macVersion = releases?.macos.version;
  const winVersion = releases?.windows.version;
  const summary = macVersion && macVersion === winVersion
    ? {
        version: macVersion,
        label: isStableRelease(macVersion) ? view.copy.stableLabel : view.copy.currentVersion,
      }
    : undefined;
  return <DownloadModern {...view} releases={releases} summary={summary} showPlatformVersions={!summary} />;
}
