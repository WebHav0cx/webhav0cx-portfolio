import test from "node:test";
import assert from "node:assert/strict";
import { validateProjectUrl } from "../lib/project-url.ts";
import { permitsEmbedding } from "../lib/preview-policy.ts";

const deployment = new URL("https://app.example.com/");
const parent = new URL("https://portfolio.example.com/");

test("only public HTTPS deployment URLs are accepted", () => {
  assert.equal(
    validateProjectUrl("https://medatlas-theta.vercel.app/")?.protocol,
    "https:",
  );
  for (const url of [
    "http://example.com/",
    "javascript:alert(1)",
    "file:///etc/passwd",
    "https://user:secret@example.com/",
    "https://127.0.0.1/",
    "https://[::1]/",
    "https://localhost/",
    "https://service.internal/",
    "https://example.com:8080/",
  ])
    assert.equal(validateProjectUrl(url), null, url);
});
test("frame options deny foreign or forbidden embedding", () => {
  for (const value of [
    "DENY",
    "SAMEORIGIN",
    "ALLOW-FROM https://elsewhere.example",
  ])
    assert.equal(
      permitsEmbedding(
        new Headers({ "x-frame-options": value }),
        deployment,
        parent,
      ),
      false,
    );
  assert.equal(
    permitsEmbedding(
      new Headers({ "x-frame-options": "SAMEORIGIN" }),
      deployment,
      deployment,
    ),
    true,
  );
});
test("frame ancestors respect self, none, explicit origins and wildcards", () => {
  const allowed = (policy) =>
    permitsEmbedding(
      new Headers({ "content-security-policy": policy }),
      deployment,
      parent,
    );
  assert.equal(allowed("default-src 'self'; frame-ancestors 'none'"), false);
  assert.equal(allowed("frame-ancestors 'self'"), false);
  assert.equal(allowed("frame-ancestors https://portfolio.example.com"), true);
  assert.equal(allowed("frame-ancestors https://*.example.com"), true);
  assert.equal(allowed("frame-ancestors https://*.other.com"), false);
  assert.equal(
    allowed(
      "frame-ancestors https://portfolio.example.com, frame-ancestors 'none'",
    ),
    false,
  );
  assert.equal(allowed("frame-ancestors"), false);
});
test("report-only policy does not pretend to restrict a deployment", () => {
  assert.equal(
    permitsEmbedding(
      new Headers({
        "content-security-policy-report-only": "frame-ancestors 'none'",
      }),
      deployment,
      parent,
    ),
    true,
  );
});
