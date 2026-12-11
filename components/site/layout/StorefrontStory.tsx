import { DeliveryThread } from "../chenille/DeliveryThread";
import { Flower2, PackageCheck, MessageCircle, Truck, MapPin, House } from "lucide-react";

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
    <section id="entrega" className="editorial-delivery-section">
      <div className="delivery-feature">
        <div className="delivery-route" role="img" aria-label="Ilustração de uma rota de entrega do ateliê em Dourados até sua casa, em qualquer CEP do Brasil">
          <DeliveryThread />
          <div className="delivery-origin"><MapPin size={21} /><span><strong>Dourados, MS</strong><small>Nosso ateliê</small></span></div>
          <div className="delivery-destination"><House size={21} /><span><strong>Sua casa</strong><small>Em todo o Brasil</small></span></div>
          <div className="delivery-stamp"><PackageCheck size={25} strokeWidth={1.5} /><span>Embalado com carinho</span></div>
        </div>
        <div className="delivery-feature-copy">
          <span className="editorial-kicker">Do refúgio até você</span>
          <h2>Seu presente, <em>onde estiver.</em></h2>
          <p>De Dourados para todo o Brasil, cada flor segue cuidadosamente embalada. Consulte o frete e os prazos de entrega para seu CEP.</p>
        </div>
      </div>
      <div className="editorial-steps">{steps.map(({icon: Icon,title,text},i)=><article key={title}><span className="editorial-step-index">0{i+1}</span><Icon size={28} strokeWidth={1.4}/><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section id="duvidas" className="editorial-faq"><div><span className="editorial-kicker">Vamos conversar?</span><h2>Antes de <em>presentear.</em></h2><p>Se precisar de ajuda, estamos por aqui.</p><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="editorial-secondary">Fale conosco</a></div><div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
  </>;
}
