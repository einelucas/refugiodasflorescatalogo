import { revalidatePath } from "next/cache";
import { exigirAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { INSTAGRAM_CONFIG_KEY, instagramPostsSchema } from "@/lib/instagram-highlights";

export async function PUT(request: Request) {
  if (!await exigirAdmin()) {
    return Response.json({ erro: "Não autorizado." }, { status: 401 });
  }
  const parsed = instagramPostsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ erro: parsed.error.issues[0]?.message }, { status: 400 });
  }
  try {
    const valor = parsed.data;
    await db.configuracao.upsert({
      where: { chave: INSTAGRAM_CONFIG_KEY },
      create: { chave: INSTAGRAM_CONFIG_KEY, valor },
      update: { valor },
    });
    revalidatePath("/");
    return Response.json({ posts: valor });
  } catch {
    return Response.json({ erro: "Não foi possível salvar os destaques." }, { status: 500 });
  }
}
