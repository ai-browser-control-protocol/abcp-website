import { isChinaHost, site } from "@/content/site";
import { fetchLatestReleases, parseReleases, requestRelease } from "@/content/release-board";

type Context = { params: Promise<{ path: string[] }> };

export async function GET(request: Request, { params }: Context) {
  const url = new URL(request.url);
  const host = (request.headers.get("host") ?? url.host).split(":", 1)[0].toLowerCase();
  const china = isChinaHost(host) || host === site.chinaOriginHost;
  const { path } = await params;
  const resource = path.join("/");
  const headers = { "Cache-Control": "no-store" };
  if (resource === "latest") {
    const data = await fetchLatestReleases(china, request.signal);
    if (!data) return new Response(null, { status: 502, headers });
    return Response.json(parseReleases(data, china), { headers });
  }
  const invite = china && /^invite\/(macos|windows)\/\d+\.\d+\.\d+$/.test(resource);
  if (!invite && !/^download\/(macos|windows|android|ios)\/\d+\.\d+\.\d+$/.test(resource)) {
    return new Response(null, { status: 404 });
  }
  const backup = china && url.searchParams.get("source") === "backup";
  const asset = `assets/${path[1]}/${path[2]}/${invite ? "invite" : "installer"}`;
  const response = await requestRelease(backup ? asset + "?source=backup" : asset, china, request.signal);
  if (response?.status === 302) {
    const location = URL.parse(response.headers.get("location") ?? "");
    if (location?.protocol === "https:" && !location.username && !location.password) {
      return new Response(null, { status: 302, headers: { ...headers, Location: location.href } });
    }
  }
  if (response?.status === 409 || response?.status === 404) {
    const from = URL.parse(request.headers.get("referer") ?? "");
    const locale = from?.pathname.match(/^\/(en|zh|ja|ko)\/download/)?.[1] ?? "en";
    return new Response(null, {
      status: 302,
      headers: { ...headers, Location: "/" + locale + (invite ? "/download/invite?refresh=1" : "/download?refresh=1") },
    });
  }
  return new Response(null, { status: 502, headers });
}
