import { revalidatePath, revalidateTag } from "next/cache";
import { exigirAdmin } from "@/lib/auth";
import { buscarDestaquesInstagram } from "@/lib/instagram-store";
import { buscarCurtidasInstagram, instagramConfigured, INSTAGRAM_LIKES_TAG } from "@/lib/instagram-likes";

export async function POST() {
  if (!await exigirAdmin()) return Response.json({ erro: "Não autorizado." }, { status: 401 });
  if (!instagramConfigured()) return Response.json({ erro: "Configure INSTAGRAM_ACCESS_TOKEN na Vercel." }, { status: 503 });
  try {
    revalidateTag(INSTAGRAM_LIKES_TAG);
    const likes = await buscarCurtidasInstagram(await buscarDestaquesInstagram(), true);
    revalidatePath("/");
    return Response.json({ likes });
  } catch {
    return Response.json({ erro: "Não foi possível consultar o Instagram. Verifique o token e suas permissões." }, { status: 502 });
  }
}
