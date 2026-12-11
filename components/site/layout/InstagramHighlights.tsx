import Image from "next/image";
import { Instagram } from "lucide-react";

const profile = "https://www.instagram.com/_refugiodasflores_/";
const posts = [
  { url: "https://www.instagram.com/reel/DeZi6UKq7id/", type: "Reel", image: "/imagens/Buqu%E2%94%9C%C2%AC%20Bella%20var1.png" },
  { url: "https://www.instagram.com/p/Dgu_BPhEcYU/", type: "Publicação", image: "/imagens/Buqu%E2%94%9C%C2%AC%20de%203%20Girass%E2%94%9C%E2%94%82is.png" },
  { url: "https://www.instagram.com/p/DgIJSx5kUBN/", type: "Publicação", image: "/imagens/Buqu%E2%94%9C%C2%AC%20Lirio%20do%20Campo%20var%204.png" },
];

export function InstagramHighlights() {
  return (
    <section className="instagram-highlights" id="instagram" aria-labelledby="instagram-heading">
      <div className="instagram-panel">
        <div className="instagram-heading">
          <span className="editorial-kicker">Direto do nosso Instagram</span>
          <h2 id="instagram-heading">Além das <em>pétalas.</em></h2>
          <p>Criações, bastidores e histórias que florescem em nosso ateliê.</p>
        </div>
        <div className="instagram-gallery">
          {posts.map(({ url, type, image }, index) => (
            <a className="instagram-post" href={url} target="_blank" rel="noopener noreferrer"
              key={url} aria-label={type + " em destaque " + (index + 1) + " no Instagram"}>
              <div className="instagram-thumbnail">
                <Image src={image} alt="" fill sizes="(max-width: 760px) 29vw, 230px" />
              </div>
              <span className="instagram-post-link">{type}<Instagram size={15} strokeWidth={1.7} /></span>
            </a>
          ))}
        </div>
        <p className="instagram-preview-note">Capas ilustrativas com fotos do ateliê.</p>
        <a className="instagram-profile" href={profile} target="_blank" rel="noopener noreferrer">
          <Instagram size={19} strokeWidth={1.7} /> Acompanhe nosso Instagram
        </a>
      </div>
    </section>
  );
}
