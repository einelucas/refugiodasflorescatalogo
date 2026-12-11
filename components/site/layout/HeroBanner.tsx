import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, Truck } from "lucide-react";

export function HeroBanner({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <section className="editorial-hero" aria-labelledby="hero-title">
      <div className="editorial-hero-copy">
        <span className="editorial-kicker">Ateliê artesanal · Dourados, MS</span>
        <h1 id="hero-title">Carinho em forma de <em>flor.</em></h1>
        <p>Flores eternas, buquês e pequenos presentes feitos à mão para transformar momentos em lembranças.</p>
        <div className="editorial-actions">
          <Link href="/#catalogo" className="editorial-button">Explorar catálogo <ArrowDownRight size={19} /></Link>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="editorial-secondary">Conversar com o ateliê</a>
        </div>
        <div className="editorial-delivery"><Truck size={19} aria-hidden="true" /> Enviamos para todo o Brasil</div>
      </div>
      <figure className="editorial-hero-photo">
        <Image src="/imagens/hero.webp" alt="Flores artesanais do Refúgio das Flores" fill priority sizes="(max-width: 760px) 100vw, 48vw" />
        <figcaption>Refúgio das Flores <span>feito à mão, para durar</span></figcaption>
      </figure>
    </section>
  );
}
