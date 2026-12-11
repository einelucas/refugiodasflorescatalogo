import { redirect } from "next/navigation";
import { exigirAdmin } from "@/lib/auth";
import { instagramConfigured, buscarCurtidasInstagram } from "@/lib/instagram-likes";
import { buscarDestaquesInstagram } from "@/lib/instagram-store";
import { InstagramManager } from "@/components/admin/InstagramManager";

export const dynamic = "force-dynamic";

export default async function InstagramAdminPage() {
  if (!await exigirAdmin()) redirect("/admin/login");
  const posts = await buscarDestaquesInstagram();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl">Instagram</h1>
        <p className="text-sm text-muted-foreground">Gerencie os destaques exibidos em Além das pétalas no catálogo.</p>
      </div>
      <InstagramManager initialPosts={posts} configured={instagramConfigured()} initialLikes={await buscarCurtidasInstagram(posts)} />
    </div>
  );
}
