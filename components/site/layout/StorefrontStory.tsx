import { DeliveryThread } from "../chenille/DeliveryThread";
import { ArrowUpRight, Flower2, PackageCheck, MessageCircle, Truck, MapPin, House } from "lucide-react";
import { FaqAccordion } from "./FaqAccordion";

const steps = [
  { icon: MessageCircle, title: "Encontre a flor certa", text: "Veja fotos, cores e detalhes dos buquês e presentes. Se estiver em dúvida, converse com o ateliê." },
  { icon: Flower2, title: "Do fio à flor", text: "Os fios de chenille ganham pétalas, folhas e forma nas mãos de quem cria cada peça." },
  { icon: PackageCheck, title: "Pronto para presentear", text: "Sua escolha é preparada e embalada com cuidado antes de sair do ateliê." },
  { icon: Truck, title: "De Dourados até você", text: "Informe seu CEP para conferir o frete e o prazo de entrega para sua cidade." },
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
    <section id="entrega" className="editorial-delivery-section" aria-labelledby="delivery-title">
      <div className="delivery-feature">
        <div className="delivery-route" role="img" aria-label="Ilustração de uma rota de entrega do ateliê em Dourados até sua casa, em qualquer CEP do Brasil">
          <DeliveryThread />
          <div className="delivery-origin"><MapPin size={21} /><span><strong>Dourados, MS</strong><small>Nosso ateliê</small></span></div>
          <div className="delivery-destination"><House size={21} /><span><strong>Sua casa</strong><small>Em todo o Brasil</small></span></div>
          <div className="delivery-stamp"><PackageCheck size={25} strokeWidth={1.5} /><span>Embalado com carinho</span></div>
        </div>
        <div className="delivery-feature-copy">
          <span className="editorial-kicker">Do ateliê em Dourados para todo o Brasil</span>
          <h2 id="delivery-title">De um fio em Dourados <em>ao seu endereço.</em></h2>
          <p>Um fio de chenille vira flor, o buquê ganha seus detalhes e a peça segue embalada para chegar até você. Escolha o presente no catálogo e consulte frete e prazo pelo seu CEP.</p>
          <div className="delivery-actions">
            <a href="#catalogo" className="editorial-button">Escolher meu presente <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="editorial-secondary">Tirar uma dúvida</a>
          </div>
        </div>
      </div>
      <div className="delivery-roadmap" aria-labelledby="roadmap-title">
        <div className="delivery-roadmap-heading">
          <span className="editorial-kicker">O caminho da sua flor</span>
          <h3 id="roadmap-title">Do primeiro olhar ao momento de abrir o presente.</h3>
        </div>
        <ol className="editorial-steps">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <span className="editorial-step-marker"><Icon size={25} strokeWidth={1.5} aria-hidden="true" /></span>
              <div className="editorial-step-copy">
                <span className="editorial-step-index">Etapa 0{i + 1}</span>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <section id="duvidas" className="editorial-faq" aria-labelledby="faq-title">
      <div className="editorial-faq-inner">
        <div className="editorial-faq-intro">
          <span className="editorial-kicker">Perguntas frequentes</span>
          <h2 id="faq-title">Tudo claro para <em>presentear.</em></h2>
          <p>Da escolha da flor aos cuidados depois da entrega: reunimos aqui as respostas que mais ajudam.</p>
        </div>
        <FaqAccordion questions={questions} />
      </div>
    </section>
  </>;
}
