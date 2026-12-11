import { ArrowUpRight, Instagram } from "lucide-react";

const profile = "https://www.instagram.com/_refugiodasflores_/";
const posts = [
  { url: "https://www.instagram.com/reel/DeZi6UKq7id/", type: "Reel" },
  { url: "https://www.instagram.com/p/Dgu_BPhEcYU/", type: "Publicação" },
  { url: "https://www.instagram.com/p/DgIJSx5kUBN/", type: "Publicação" },
];

export function InstagramHighlights() {
  return (
    <section className="instagram-highlights" id="instagram" aria-labelledby="instagram-heading">
      <div className="instagram-heading">
        <div>
          <span className="editorial-kicker">Direto do nosso Instagram</span>
          <h2 id="instagram-heading">Além das <em>pétalas.</em></h2>
          <p>Descubra algumas das criações mais queridas de quem acompanha nosso ateliê.</p>
        </div>
        <a className="instagram-profile" href={profile} target="_blank" rel="noopener noreferrer">
          <Instagram size={20} strokeWidth={1.6} /> Acompanhe nosso Instagram <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="instagram-gallery">
        {posts.map(({ url, type }, index) => (
          <article className="instagram-post" key={url}>
            <iframe
              className="instagram-embed"
              src={url + "embed/"}
              title={type + " em destaque do Refúgio das Flores " + (index + 1)}
              loading="lazy"
              allowFullScreen
            />
            <a className="instagram-post-link" href={url} target="_blank" rel="noopener noreferrer">
              <span><Instagram size={17} strokeWidth={1.6} /> {type}</span>
              <span>Ver no Instagram <ArrowUpRight size={16} /></span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
