import { FooterPagesNav, type PaginaMenu } from "./FooterPagesNav";
import { FooterSocialLinks } from "./FooterSocialLinks";

type SiteFooterProps = {
  whatsappUrl: string;
  paginas: PaginaMenu[];
};

/// Rodapé público: marca e localização, atendimento/redes sociais,
/// páginas institucionais e direitos autorais.
export function SiteFooter({ whatsappUrl, paginas }: SiteFooterProps) {
  return (
    <footer id="atendimento" className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-col-brand">
            <div className="footer-logo-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/imagens/logo-refugio.svg" alt="" loading="lazy" className="footer-flower" />
              <p className="footer-brand">Refúgio das Flores</p>
            </div>
            <p className="footer-tagline-mini">Flores eternas feitas à mão</p>
          </div>

          <FooterSocialLinks whatsappUrl={whatsappUrl} />
          <FooterPagesNav paginas={paginas} />
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Refúgio das Flores · Todos os direitos reservados</p>
          <div className="footer-developer">
            <span>Desenvolvido por</span>
            <a href="https://www.instagram.com/nexotiva" target="_blank" rel="noopener noreferrer" aria-label="Nexotiva no Instagram">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/imagens/nexotiva-logo.png" alt="Nexotiva" width="108" height="34" loading="lazy" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
