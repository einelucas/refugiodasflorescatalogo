import { z } from "zod";

export const INSTAGRAM_CONFIG_KEY = "instagramDestaques";
export const MAX_INSTAGRAM_POSTS = 3;

const postUrl = z.string().trim().url().refine((value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      ["instagram.com", "www.instagram.com"].includes(url.hostname) &&
      !url.username && !url.password && !url.port &&
      /^\/(p|reel)\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
  } catch { return false; }
}, "Informe o link de uma publicação ou Reel do Instagram.").transform((value) => {
  const url = new URL(value);
  return "https://www.instagram.com" + url.pathname.replace(/\/$/, "") + "/";
});

const cover = z.string().min(1, "Selecione uma foto de capa.").refine((value) => {
  if (/^\/imagens\/[^/?#]+$/.test(value)) {
    try {
      const name = decodeURIComponent(value.slice("/imagens/".length));
      return !/[\\/]/.test(name) && name !== "." && name !== "..";
    } catch { return false; }
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      url.hostname.endsWith(".public.blob.vercel-storage.com") &&
      !url.username && !url.password && !url.port;
  } catch { return false; }
}, "Use uma foto enviada pelo painel.");

export const instagramPostsSchema = z.array(z.object({
  url: postUrl,
  image: cover,
  illustrative: z.boolean().default(false),
})).max(MAX_INSTAGRAM_POSTS).refine(
  (posts) => new Set(posts.map((post) => post.url)).size === posts.length,
  "Não repita a mesma publicação.",
);

export type InstagramPost = z.infer<typeof instagramPostsSchema>[number];

export const DEFAULT_INSTAGRAM_POSTS: InstagramPost[] = [
  { url: "https://www.instagram.com/reel/DeZi6UKq7id/", image: "/imagens/Buqu%E2%94%9C%C2%AC%20Bella%20var1.png", illustrative: true },
  { url: "https://www.instagram.com/p/Dgu_BPhEcYU/", image: "/imagens/Buqu%E2%94%9C%C2%AC%20de%203%20Girass%E2%94%9C%E2%94%82is.png", illustrative: true },
  { url: "https://www.instagram.com/p/DgIJSx5kUBN/", image: "/imagens/Buqu%E2%94%9C%C2%AC%20Lirio%20do%20Campo%20var%204.png", illustrative: true },
];

export function instagramShortcode(url: string) {
  try { return new URL(url).pathname.match(/^\/(?:p|reel)\/([\w-]+)\/?$/)?.[1]; }
  catch { return undefined; }
}

export function instagramLikeCount(likes: Record<string, number>, url: string): number | undefined {
  const code = instagramShortcode(url);
  return code && Object.prototype.hasOwnProperty.call(likes, code) ? likes[code] : undefined;
}
