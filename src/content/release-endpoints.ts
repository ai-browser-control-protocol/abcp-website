export function releaseEndpoint(name: string): URL {
  const value = process.env[name]?.trim();
  const url = value && URL.parse(value);
  if (!url || url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new Error(`${name} must be an HTTPS URL`);
  }
  if (url.pathname !== "/") throw new Error(`${name} must be an HTTPS origin`);
  return url;
}
