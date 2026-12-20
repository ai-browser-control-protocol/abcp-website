const latestAndroid = "https://account.webcrossai.cn/api/v1/pocket/updates/latest?platform=android";

export async function GET(request: Request) {
  const response = await fetch(latestAndroid, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.any([request.signal, AbortSignal.timeout(4000)]),
  }).catch(() => null);

  const headers = { "Cache-Control": "no-store", "Content-Type": "application/json" };
  if (!response?.ok) return new Response(null, { status: 502, headers });
  return new Response(response.body, { status: response.status, headers });
}
