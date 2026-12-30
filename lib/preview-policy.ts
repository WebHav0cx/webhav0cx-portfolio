/** Conservative check; the browser remains responsible for enforcing the final policy. */
export function permitsEmbedding(
  headers: Headers,
  deployment: URL,
  parent: URL,
): boolean {
  const frameOptions = headers.get("x-frame-options")?.trim().toLowerCase();
  if (
    frameOptions &&
    (frameOptions !== "sameorigin" || deployment.origin !== parent.origin)
  )
    return false;
  const policies = (headers.get("content-security-policy") || "").split(",");
  return policies.every((policy) => {
    const directive = policy
      .split(";")
      .map((part) => part.trim())
      .find((part) => /^frame-ancestors(?:\s|$)/i.test(part));
    if (!directive) return true;
    const sources = directive.split(/\s+/).slice(1);
    return sources.some((source) => {
      if (source === "'none'") return false;
      if (source === "*") return true;
      if (source === "'self'") return deployment.origin === parent.origin;
      if (/^https?:$/.test(source)) return source === parent.protocol;
      try {
        if (source.includes("*.")) {
          const allowed = new URL(source.replace("*.", "wildcard."));
          const suffix = allowed.hostname.slice("wildcard".length);
          return (
            allowed.protocol === parent.protocol &&
            allowed.port === parent.port &&
            parent.hostname.endsWith(suffix)
          );
        }
        return new URL(source).origin === parent.origin;
      } catch {
        return false;
      }
    });
  });
}
