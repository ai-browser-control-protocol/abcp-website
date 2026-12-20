/** China-specific download entry point. */
"use client";

import { fetchChinaAndroid, type AndroidRelease } from "@/content/china-pocket-releases";
import { fetchChinaReleases, type ChinaReleaseConfig } from "@/content/china-releases";
import { EMPTY_DESKTOP_RELEASES, isStableRelease, type DesktopReleases } from "@/content/releases";
import { DownloadModern, type DownloadPresentationProps } from "./DownloadModern";
import { useDownloadReleases } from "./useDownloadReleases";

export function ChinaDownload({ config, ...view }: DownloadPresentationProps & { config: ChinaReleaseConfig }) {
  const releases = useDownloadReleases(fetchChinaReleases, config, EMPTY_DESKTOP_RELEASES);
  const android = useDownloadReleases(fetchChinaAndroid, config, undefined);
  return <ChinaDownloadBoard pocket={{ android }} {...view} releases={releases} />;
}

export function ChinaDownloadBoard({ releases, ...view }: DownloadPresentationProps & {
  releases: DesktopReleases | null;
  pocket?: { android: AndroidRelease | null | undefined };
}) {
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
