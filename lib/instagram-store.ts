import { db } from "@/lib/db";
import { DEFAULT_INSTAGRAM_POSTS, INSTAGRAM_CONFIG_KEY, instagramPostsSchema } from "./instagram-highlights";

export async function buscarDestaquesInstagram() {
  const config = await db.configuracao.findUnique({ where: { chave: INSTAGRAM_CONFIG_KEY } });
  const parsed = instagramPostsSchema.safeParse(config?.valor);
  return parsed.success ? parsed.data : DEFAULT_INSTAGRAM_POSTS;
}
