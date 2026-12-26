import { parseReleases, requestRelease } from "./release-board";
import type { DesktopReleases } from "./releases";

export async function fetchInvitationReleases(): Promise<DesktopReleases> {
  const response = await requestRelease("releases/latest?variant=invite", true);
  const payload = response?.ok ? await response.json().catch(() => null) : null;
  const { macos, windows } = parseReleases(payload, true, "invite");
  return { macos, windows };
}
