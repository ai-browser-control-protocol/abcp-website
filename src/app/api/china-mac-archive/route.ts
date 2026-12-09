/** Serves the public COS macOS archive manifest to the download page. */
import { chinaCosBase, macArchivePath } from "@/content/china-releases";

/** Reads only the versioned manifest from the configured COS origin. */
export async function GET(request: Request): Promise<Response> {
  const version = new URL(request.url).searchParams.get("version") ?? "";
  const path = macArchivePath(version);
  if (!path) return new Response(null, { status: 400 });

  try {
    const response = await fetch(new URL(path, chinaCosBase(process.env.WEBCROSS_COS_URL_CN)), {
      redirect: "error",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(2000)]),
    });
    if (response.status === 404) return new Response(null, { status: 404 });
    if (!response.ok) return new Response(null, { status: 502 });
    return Response.json(await response.json());
  } catch {
    return new Response(null, { status: 502 });
  }
}
