"use client";

import type { Board } from "@/content/release-board";
import type { SiteRegion } from "@/content/site";
import { EMPTY_DESKTOP_RELEASES, type DesktopReleases } from "@/content/releases";
import { DownloadModern, type DownloadPresentationProps } from "./DownloadModern";
import { useDownloadReleases } from "./useDownloadReleases";

async function load(_region: SiteRegion, signal: AbortSignal): Promise<Board> {
  const response = await fetch("/api/releases/latest", { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Release service unavailable");
  return response.json();
}

export function RegionalDownload({ region, ...view }: DownloadPresentationProps & { region: SiteRegion }) {
  const releases = useDownloadReleases<SiteRegion, Board>(load, region, EMPTY_DESKTOP_RELEASES);
  return (
    <DownloadModern
      {...view}
      releases={releases}
      showPlatformVersions
      pocket={{ android: releases === null ? null : releases.android, ios: releases?.ios }}
    />
  );
}

export function ReleaseBoard({
  releases,
  ...view
}: DownloadPresentationProps & { releases: DesktopReleases | null }) {
  return <DownloadModern {...view} releases={releases} showPlatformVersions />;
}
