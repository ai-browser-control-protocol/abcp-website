/**
 * China-gated WeCom contact entry. Server component: reads the request host
 * inside its own Suspense boundary (PPR-safe) and renders the floating WeCom
 * QR entry only on the filed mainland-China domains. webcross.ai always
 * renders null, so unfiled domains never ship this entry at all.
 */
import { Suspense } from "react";
import { headers } from "next/headers";
import { getRequestHost, isChinaHost } from "@/content/site";
import { WeComContact } from "./WeComContact";

async function WeComContactContent() {
  const host = getRequestHost(await headers());
  if (!isChinaHost(host)) return null;
  return <WeComContact />;
}

export function WeComContactGate() {
  return (
    <Suspense fallback={null}>
      <WeComContactContent />
    </Suspense>
  );
}
