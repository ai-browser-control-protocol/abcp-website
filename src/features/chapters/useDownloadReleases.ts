/** Loads a client release source for the lifetime of the download section. */
import { useEffect, useState } from "react";
import { EMPTY_DESKTOP_RELEASES, type DesktopReleases } from "@/content/releases";

export function useDownloadReleases<Config>(
  load: (config: Config, signal: AbortSignal) => Promise<DesktopReleases>,
  config: Config,
): DesktopReleases | null {
  const [releases, setReleases] = useState<DesktopReleases | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void load(config, controller.signal).then(
      (result) => {
        if (!controller.signal.aborted) setReleases(result);
      },
      (error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Failed to load desktop releases", error);
        setReleases(EMPTY_DESKTOP_RELEASES);
      },
    );
    return () => controller.abort();
  }, [config, load]);

  return releases;
}
