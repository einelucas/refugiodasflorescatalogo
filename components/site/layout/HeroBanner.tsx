import Link from "next/link";
import { HeroPolaroids } from "./HeroPolaroids";
import { ArrowDownRight, Truck, ChevronRight } from "lucide-react";
import { HeroChenilleDivider } from "../chenille/HeroChenilleDivider";

export function HeroBanner({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <>
    <section className="editorial-hero" aria-labelledby="hero-title">
      <div className="editorial-hero-copy">
        <span className="editorial-kicker">Ateliê artesanal · Dourados, MS</span>
        <h1 id="hero-title">Carinho em forma de <em>flor.</em></h1>
        <p>Flores eternas, buquês e pequenos presentes feitos à mão para transformar momentos em lembranças.</p>
        <div className="editorial-actions">
          <Link href="/#catalogo" className="editorial-button">Explorar catálogo <ArrowDownRight size={19} /></Link>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="editorial-secondary">Conversar com o ateliê</a>
        </div>
        <Link href="/#entrega" className="editorial-delivery">
          <span className="editorial-delivery-icon"><Truck size={20} strokeWidth={1.6} aria-hidden="true" /></span>
          <span className="editorial-delivery-copy"><strong>Enviamos para todo o Brasil</strong><small>Do nosso ateliê até você</small></span>
          <ChevronRight size={17} aria-hidden="true" className="editorial-delivery-arrow" />
        </Link>
      </div>
      <HeroPolaroids />
    </section>
    <HeroChenilleDivider />
    </>
  );
}
