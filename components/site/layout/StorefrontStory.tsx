import Image from "next/image";
import { Flower2, PackageCheck, MessageCircle, Truck } from "lucide-react";

const steps = [
  { icon: MessageCircle, title: "Escolha sua peça", text: "Explore a coleção e confira os detalhes de cada produto." },
  { icon: Flower2, title: "Feito com carinho", text: "Cada flor artesanal carrega pequenos detalhes que a tornam especial." },
  { icon: PackageCheck, title: "Combine seu pedido", text: "Confira as opções de pagamento, prazo e entrega com nosso ateliê." },
  { icon: Truck, title: "Receba seu presente", text: "Consulte as opções de envio para sua cidade." },
];
const questions = [
  ["As flores são naturais?", "São flores artesanais, feitas para durar e decorar sem precisar de rega."],
  ["Vocês enviam para outras cidades?", "Sim, enviamos para todo o Brasil. Consulte o frete e o prazo no catálogo ou pelo WhatsApp."],
  ["Como posso fazer meu pedido?", "Escolha sua peça, adicione ao carrinho e siga as etapas de pedido. Também atendemos pelo WhatsApp."],
  ["Como cuidar das flores?", "Mantenha as peças em local seco e evite umidade, exposição prolongada ao sol e manuseio excessivo."],
  ["Posso tirar dúvidas antes de comprar?", "Claro! Nossa equipe está disponível pelo WhatsApp para ajudar você a escolher."],
];
export function StorefrontStory({ whatsappUrl }: { whatsappUrl: string }) {
  return <>
    <section className="editorial-story">
      <div className="editorial-story-image"><Image src="/imagens/hero.webp" alt="Flores do Refúgio" fill sizes="(max-width: 760px) 100vw, 45vw" /></div>
      <div className="editorial-story-copy"><span className="editorial-kicker">O nosso refúgio</span><h2>Pequenos detalhes, <em>grandes afetos.</em></h2><p>Flores artesanais que celebram o carinho de presentear. Cada peça nasce de um trabalho manual e tem seu próprio encanto.</p><a href="https://www.instagram.com/_refugiodasflores_/" target="_blank" rel="noopener noreferrer" className="editorial-secondary">Conheça nosso ateliê no Instagram</a></div>
    </section>
    <section id="entrega" className="editorial-delivery-section">
      <span className="editorial-kicker">Do refúgio até você</span><h2>Seu presente, <em>onde estiver.</em></h2>
      <div className="editorial-steps">{steps.map(({icon: Icon,title,text},i)=><article key={title}><span className="editorial-step-index">0{i+1}</span><Icon size={28} strokeWidth={1.4}/><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section id="duvidas" className="editorial-faq"><div><span className="editorial-kicker">Vamos conversar?</span><h2>Antes de <em>presentear.</em></h2><p>Se precisar de ajuda, estamos por aqui.</p><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="editorial-secondary">Fale conosco</a></div><div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
  </>;
}
