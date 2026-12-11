"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const photos = [
  {
    image: "/imagens/buqu%E2%94%9C%C2%AC%20de%20L%E2%94%9C%C2%A1rios.png",
    caption: "Delicadeza",
    alt: "Buquê artesanal de lírios azuis",
    secret: "O carinho mora nos pequenos detalhes.",
  },
  {
    image: "/imagens/Buqu%E2%94%9C%C2%AC%20com%206%20Girass%E2%94%9C%E2%94%82is%20e%2013%20Margaridas.png",
    caption: "Flores eternas",
    alt: "Buquê artesanal de girassóis e margaridas",
    secret: "Algumas flores guardam histórias para sempre.",
  },
  {
    image: "/imagens/Buqu%E2%94%9C%C2%AC%20Bella%20var2.png",
    caption: "Afeto eterno",
    alt: "Buquê artesanal de flores rosas",
    secret: "Às vezes, presentear é dizer: lembrei de você.",
  },
];

export function HeroPolaroids() {
  const [revealed, setRevealed] = useState<number[]>([]);
  const tapeButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const resetButtons = useRef<(HTMLButtonElement | null)[]>([]);

  function reveal(index: number) {
    setRevealed((current) => [...current, index]);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => resetButtons.current[index]?.focus(), reducedMotion ? 0 : 1200);
  }

  function restore(index: number) {
    setRevealed((current) => current.filter((item) => item !== index));
    window.setTimeout(() => tapeButtons.current[index]?.focus(), 0);
  }

  return (
    <div className="hero-polaroids" aria-label="Uma seleção de criações do Refúgio das Flores">
      <span className="polaroid-botanical polaroid-botanical-top" aria-hidden="true" />
      <div className="polaroid-gallery">
        {photos.map(({ image, caption, alt, secret }, index) => {
          const isRevealed = revealed.includes(index);
          const secretId = `polaroid-secret-${index}`;

          return (
            <div className={`polaroid-slot${isRevealed ? " is-revealed" : ""}`} key={caption}>
              <div className="polaroid-secret" id={secretId} aria-hidden={!isRevealed}>
                <span className="polaroid-secret-flower" aria-hidden="true">✿</span>
                <span className="polaroid-secret-label">Um segredo do ateliê</span>
                <p>{secret}</p>
                <button ref={(element) => { resetButtons.current[index] = element; }} type="button" onClick={() => restore(index)} tabIndex={isRevealed ? 0 : -1}>
                  Recolocar foto
                </button>
              </div>
              <figure className="hero-polaroid">
                <button
                  className="polaroid-tape"
                  ref={(element) => { tapeButtons.current[index] = element; }}
                  type="button"
                  aria-label={`Puxar a fita da foto ${caption} e revelar uma mensagem`}
                  aria-controls={secretId}
                  aria-expanded={isRevealed}
                  onClick={() => reveal(index)}
                  tabIndex={isRevealed ? -1 : 0}
                />
                <div className="polaroid-photo">
                  <Image src={image} alt={alt} fill sizes="(max-width: 760px) 30vw, 17vw" />
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            </div>
          );
        })}
      </div>
      <p className="polaroid-note">Pequenos momentos que florescem para sempre.</p>
    </div>
  );
}
