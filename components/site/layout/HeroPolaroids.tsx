import Image from "next/image";
import { Flower2 } from "lucide-react";
const photo0 = "/imagens/buqu%E2%94%9C%C2%AC%20de%20L%E2%94%9C%C2%A1rios.png";
const photo1 = "/imagens/Buqu%E2%94%9C%C2%AC%20com%206%20Girass%E2%94%9C%E2%94%82is%20e%2013%20Margaridas.png";
const photo2 = "/imagens/Buqu%E2%94%9C%C2%AC%20Bella%20var2.png";

const photos = [
  { image: photo0, caption: "Delicadeza", alt: "Buquê artesanal de lírios azuis" },
  { image: photo1, caption: "Flores eternas", alt: "Buquê artesanal de girassóis e margaridas" },
  { image: photo2, caption: "Afeto eterno", alt: "Buquê artesanal de flores rosas" },
];

export function HeroPolaroids() {
  return (
    <div className="hero-polaroids" aria-label="Uma seleção de criações do Refúgio das Flores">
      <Flower2 className="polaroid-botanical polaroid-botanical-top" aria-hidden="true" strokeWidth={1} />
      <Flower2 className="polaroid-botanical polaroid-botanical-bottom" aria-hidden="true" strokeWidth={1} />
      <div className="polaroid-gallery">
        {photos.map(({ image, caption, alt }) => (
          <figure className="hero-polaroid" key={caption}>
            <span className="polaroid-tape" aria-hidden="true" />
            <div className="polaroid-photo">
              <Image src={image} alt={alt} fill sizes="(max-width: 760px) 30vw, 17vw" />
            </div>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="polaroid-note">Pequenos momentos que florescem para sempre.</p>
    </div>
  );
}
