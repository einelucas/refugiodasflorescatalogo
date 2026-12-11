import { unstable_cache } from "next/cache";
import { z } from "zod";
import { instagramShortcode, type InstagramPost } from "./instagram-highlights";

export const INSTAGRAM_LIKES_TAG = "instagram-likes";
const mediaPage = z.object({
  data: z.array(z.object({
    permalink: z.string(),
    like_count: z.number().int().nonnegative().optional(),
  })),
  paging: z.object({
    next: z.string().optional(),
    cursors: z.object({ after: z.string().optional() }).optional(),
  }).optional(),
});

export function instagramConfigured() {
  return Boolean(process.env.INSTAGRAM_ACCESS_TOKEN?.trim());
}

export async function fetchLikes(codes: string[]): Promise<Record<string, number>> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token || !codes.length) return {};
  const remaining = new Set(codes);
  const result: Record<string, number> = Object.create(null);
  const deadline = AbortSignal.timeout(8000);
  let after: string | undefined;
  // Bounded pagination; never follow an arbitrary URL returned by the API.
  for (let page = 0; page < 20 && remaining.size; page++) {
    const url = new URL("https://graph.instagram.com/v27.0/me/media");
    url.searchParams.set("fields", "permalink,like_count");
    url.searchParams.set("limit", "100");
    if (after) url.searchParams.set("after", after);
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: deadline,
    });
    if (!response.ok) throw new Error("Instagram indisponível ou token inválido.");
    const parsed = mediaPage.parse(await response.json());
    for (const media of parsed.data) {
      const code = instagramShortcode(media.permalink);
      if (code && remaining.has(code)) {
        if (media.like_count !== undefined) result[code] = media.like_count;
        remaining.delete(code);
      }
    }
    const next = parsed.paging?.cursors?.after;
    if (!parsed.paging?.next || !next || next === after) break;
    after = next;
  }
  return Object.fromEntries(Object.entries(result));
}

const cachedLikes = unstable_cache(fetchLikes, ["instagram-likes-v1"], {
  revalidate: 21600,
  tags: [INSTAGRAM_LIKES_TAG],
});

export async function buscarCurtidasInstagram(posts: InstagramPost[], strict = false) {
  if (!instagramConfigured()) return {};
  const codes = [...new Set(posts.map(post => instagramShortcode(post.url)).filter((code): code is string => Boolean(code)))].sort();
  try { return await cachedLikes(codes); }
  catch (error) {
    if (strict) throw error;
    return {};
  }
}
