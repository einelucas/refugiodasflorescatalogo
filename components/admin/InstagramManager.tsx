"use client";

import { useState } from "react";
import Image from "next/image";
import { upload } from "@vercel/blob/client";
import { ArrowDown, ArrowUp, ImagePlus, Plus, RefreshCw, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PASTA_UPLOAD_PRODUTOS, TIPOS_IMAGEM_ACEITOS } from "@/config/upload";
import { erroArquivoImagem } from "@/lib/admin/produto/formulario";
import { converterParaWebp } from "@/lib/client/converter-para-webp";
import { instagramPostsSchema, instagramLikeCount, MAX_INSTAGRAM_POSTS, type InstagramPost } from "@/lib/instagram-highlights";

export function InstagramManager({ initialPosts, configured, initialLikes }: { initialPosts: InstagramPost[]; configured: boolean; initialLikes: Record<string, number> }) {
  const [posts, setPosts] = useState(initialPosts);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<number | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const busy = saving || syncing || uploading !== null;

  async function syncLikes() {
    setSyncing(true);
    try {
      const response = await fetch("/api/admin/instagram/sync", { method: "POST" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.erro);
      setLikes(result.likes);
      toast.success(Object.keys(result.likes).length ? "Curtidas sincronizadas." : "Nenhuma curtida disponível para os links salvos.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Falha na sincronização.");
    } finally { setSyncing(false); }
  }

  function update(index: number, patch: Partial<InstagramPost>) {
    setPosts(items => items.map((item, i) => i === index ? { ...item, ...patch } : item));
  }

  function move(index: number, direction: number) {
    setPosts(items => {
      const next = [...items];
      const target = index + direction;
      if (target < 0 || target >= next.length) return items;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  async function uploadCover(index: number, file: File) {
    const error = erroArquivoImagem(file);
    if (error) { toast.error(error); return; }
    setUploading(index);
    try {
      const image = file.type === "image/webp" ? file : await converterParaWebp(file).catch(() => file);
      const extension = image.type.split("/")[1].replace("jpeg", "jpg");
      const blob = await upload(PASTA_UPLOAD_PRODUTOS + "instagram-" + crypto.randomUUID() + "." + extension, image, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
      });
      update(index, { image: blob.url, illustrative: false });
      toast.success("Capa enviada. Salve para publicar.");
    } catch {
      toast.error("Não foi possível enviar a foto.");
    } finally { setUploading(null); }
  }

  async function save() {
    const parsed = instagramPostsSchema.safeParse(posts);
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Revise os destaques."); return; }
    setSaving(true);
    try {
      const response = await fetch("/api/admin/instagram", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.erro || "Não foi possível salvar.");
      setPosts(result.posts);
      toast.success("Destaques atualizados no catálogo.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível salvar.");
    } finally { setSaving(false); }
  }

  return (
    <div className="space-y-4">
      <Card><CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <p className="text-sm font-medium">{configured ? "Token configurado" : "Instagram aguardando conexão"}</p>
          <p className="text-xs text-muted-foreground">{configured ? "Atualização automática a cada 6 horas sob acesso. Salve novos links antes de sincronizar." : "Configure INSTAGRAM_ACCESS_TOKEN na Vercel para habilitar as curtidas."}</p>
        </div>
        <Button variant="outline" disabled={!configured || busy} onClick={syncLikes}><RefreshCw size={16} className={syncing ? "animate-spin" : ""} /> Sincronizar curtidas</Button>
      </CardContent></Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{posts.length} de {MAX_INSTAGRAM_POSTS} destaques</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled={busy || posts.length >= MAX_INSTAGRAM_POSTS}
            onClick={() => setPosts(items => [...items, { url: "", image: "", illustrative: false }])}>
            <Plus size={16} /> Adicionar
          </Button>
          <Button disabled={busy} onClick={save}><Save size={16} /> {saving ? "Salvando..." : "Salvar alterações"}</Button>
        </div>
      </div>
      {posts.length === 0 && <p className="rounded-lg border p-6 text-sm text-muted-foreground">Nenhum destaque. Adicione uma publicação para exibir a seção.</p>}
      <div className="grid gap-4 md:grid-cols-3">
        {posts.map((post, index) => (
          <Card key={index} className="min-w-0">
            <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 p-4">
              <CardTitle className="text-sm">Destaque {index + 1}</CardTitle>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" aria-label="Mover para cima" disabled={busy || index === 0} onClick={() => move(index, -1)}><ArrowUp size={16} /></Button>
                <Button variant="ghost" size="icon" aria-label="Mover para baixo" disabled={busy || index === posts.length - 1} onClick={() => move(index, 1)}><ArrowDown size={16} /></Button>
                <Button variant="ghost" size="icon" aria-label="Remover destaque" disabled={busy} onClick={() => setPosts(items => items.filter((_, i) => i !== index))}><Trash2 size={16} /></Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-4">
              <div className="relative mx-auto aspect-[3/4] max-h-64 w-full overflow-hidden rounded-lg bg-muted">
                {post.image ? <Image src={post.image} alt="Prévia da capa" fill sizes="(max-width: 768px) 80vw, 300px" className="object-cover" /> : <div className="grid h-full place-items-center text-muted-foreground"><ImagePlus size={32} /></div>}
              </div>
              <p className="text-sm text-muted-foreground">{instagramLikeCount(likes, post.url) === undefined ? "Curtidas indisponíveis" : new Intl.NumberFormat("pt-BR").format(instagramLikeCount(likes, post.url) ?? 0) + " curtidas"}</p>
              <div className="space-y-2">
                <Label htmlFor={"cover-" + index}>Foto de capa</Label>
                <Input id={"cover-" + index} type="file" accept={TIPOS_IMAGEM_ACEITOS.join(",")} disabled={busy}
                  onChange={event => { const file = event.target.files?.[0]; if (file) void uploadCover(index, file); event.target.value = ""; }} />
                {uploading === index && <p className="text-xs text-muted-foreground">Enviando foto...</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor={"post-" + index}>Link do post ou Reel</Label>
                <Input id={"post-" + index} type="url" placeholder="https://www.instagram.com/p/..." value={post.url} disabled={busy} onChange={event => update(index, { url: event.target.value })} />
              </div>
              <div className="flex items-center gap-2">
                <Switch id={"illustrative-" + index} checked={post.illustrative} disabled={busy} onCheckedChange={value => update(index, { illustrative: value })} />
                <Label htmlFor={"illustrative-" + index}>Capa ilustrativa</Label>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
