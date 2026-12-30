/** Only configured, public HTTPS deployments can be used by preview endpoints. */
export function validateProjectUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      (url.port && url.port !== "443")
    )
      return null;
    if (
      !host.includes(".") ||
      host.includes(":") ||
      /^\d+(?:\.\d+){3}$/.test(host) ||
      /(?:^|\.)(?:localhost|local|internal|test|invalid)$/.test(host)
    )
      return null;
    url.hash = "";
    return url;
  } catch {
    return null;
  }
}
