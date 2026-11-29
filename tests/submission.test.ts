import assert from "node:assert/strict";
import test from "node:test";
import { submissionMailto } from "../src/lib/submission.ts";

test("submission draft goes to the requested inbox and preserves encoded form data", () => {
  const request = {
    name: " Example & MCP ",
    url: "https://example.com/mcp?x=1&y=2",
    description: "Prices + swaps\nSolana only",
    contact: "builder@example.com",
  };
  const mailto = new URL(submissionMailto(request));
  assert.equal(mailto.protocol, "mailto:");
  assert.equal(mailto.pathname, "syed.17546@gmail.com");
  assert.equal(
    mailto.searchParams.get("subject"),
    "Solana MCP submission: Example & MCP",
  );
  const body = mailto.searchParams.get("body") ?? "";
  for (const value of [request.url, request.description, request.contact])
    assert(body.includes(value));
});
