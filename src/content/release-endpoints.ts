export function releaseEndpoint(name: string, path = "/"): URL {
  const value = process.env[name]?.trim();
  const url = value && URL.parse(value);
  if (!url || url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new Error(`${name} must be an HTTPS URL`);
  }
  if (url.pathname !== path && url.pathname + "/" !== path) {
    throw new Error(`${name} must use path ${path}`);
  }
  url.pathname = path;
  return url;
}
