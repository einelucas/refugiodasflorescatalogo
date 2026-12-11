import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchLikes } from "../../lib/instagram-likes";
import { instagramLikeCount, instagramShortcode } from "../../lib/instagram-highlights";

test("shortcode matches reel and post forms, and absent values are not zero", () => {
  assert.equal(instagramShortcode("https://www.instagram.com/reel/ABC-123/?x=1"), "ABC-123");
  assert.equal(instagramLikeCount({"ABC-123": 0}, "https://www.instagram.com/p/ABC-123/"), 0);
  assert.equal(instagramLikeCount({}, "https://www.instagram.com/p/toString/"), undefined);
});

test("fetches matching counts across pages, ignoring unavailable metrics", async () => {
  const original = process.env.INSTAGRAM_ACCESS_TOKEN;
  process.env.INSTAGRAM_ACCESS_TOKEN = "test-token";
  const fetchOriginal = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async (input, options) => {
    const url = new URL(String(input));
    assert.equal(url.hostname, "graph.instagram.com");
    assert.equal(new Headers(options?.headers).get("Authorization"), "Bearer test-token");
    calls++;
    if (calls === 1) return Response.json({
      data: [{permalink: "https://www.instagram.com/p/one/", like_count: 123}],
      paging: {next: "https://untrusted.example", cursors: {after: "cursor"}},
    });
    assert.equal(url.searchParams.get("after"), "cursor");
    return Response.json({data: [
      {permalink:"https://www.instagram.com/p/two/",like_count:0},
      {permalink:"https://www.instagram.com/p/three/"},
    ]});
  };
  try { assert.deepEqual(await fetchLikes(["one","two","three"]), {one:123,two:0}); assert.equal(calls,2); }
  finally {
    globalThis.fetch = fetchOriginal;
    if (original === undefined) delete process.env.INSTAGRAM_ACCESS_TOKEN;
    else process.env.INSTAGRAM_ACCESS_TOKEN = original;
  }
});
