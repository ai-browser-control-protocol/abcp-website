/** Loads a client release source for the lifetime of the download section. */
import { useEffect, useState } from "react";


export function useDownloadReleases<Config, Releases>(
  load: (config: Config, signal: AbortSignal) => Promise<Releases>,
  config: Config,
  fallback: Releases,
): Releases | null {
  const [releases, setReleases] = useState<Releases | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void load(config, controller.signal).then(
      (result) => {
        if (!controller.signal.aborted) setReleases(result);
      },
      (error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Failed to load releases", error);
        setReleases(fallback);
      },
    );
    return () => controller.abort();
  }, [config, load, fallback]);

  return releases;
}
