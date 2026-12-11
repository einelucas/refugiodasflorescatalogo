import Image from "next/image";
import { Heart, Instagram } from "lucide-react";

import {
  instagramLikeCount,
  type InstagramPost,
} from "@/lib/instagram-highlights";

const profile = "https://www.instagram.com/_refugiodasflores_/";

export function InstagramHighlights({
  posts,
  likes,
}: {
  posts: InstagramPost[];
  likes: Record<string, number>;
}) {
  if (!posts.length) return null;
  return (
    <section
      className="instagram-highlights"
      id="instagram"
      aria-labelledby="instagram-heading"
    >
      <div className="instagram-panel">
        <div className="instagram-heading">
          <span className="editorial-kicker">Direto do nosso Instagram</span>
          <h2 id="instagram-heading">
            Além das <em>pétalas.</em>
          </h2>
          <p>Criações, bastidores e histórias que florescem em nosso ateliê.</p>
        </div>
        <div className="instagram-gallery">
          {posts.map(({ url, image }, index) => {
            const count = instagramLikeCount(likes, url);
            const type = url.includes("/reel/") ? "Reel" : "Publicação";
            return (
              <a
                className="instagram-post"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                key={url}
                aria-label={
                  type + " em destaque " + (index + 1) + " no Instagram"
                }
              >
                <div className="instagram-thumbnail">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 29vw, 230px"
                  />
                </div>
                <span className="instagram-post-link">
                  {count === undefined ? (
                    type
                  ) : (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                      aria-label={`${count} curtidas`}
                    >
                      <Heart size={14} strokeWidth={1.7} />
                      {new Intl.NumberFormat("pt-BR", {
                        notation: "compact",
                        maximumFractionDigits: 1,
                      }).format(count)}
                    </span>
                  )}
                  <Instagram size={15} strokeWidth={1.7} />
                </span>
              </a>
            );
          })}
        </div>
        {posts.some((post) => post.illustrative) && (
          <p className="instagram-preview-note"></p>
        )}
        <a
          className="instagram-profile"
          href={profile}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Instagram size={19} strokeWidth={1.7} /> Acompanhe nosso Instagram
        </a>
      </div>
    </section>
  );
}
