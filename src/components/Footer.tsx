import { displayPhone, instagram, navigation, whatsApp } from "../lib/links";
import { models } from "../data/catalog";
import Brand from "./Brand";
import WhatsAppFloat from "./WhatsAppFloat";

export default function Footer() {
  return (
    <footer className="dark site-footer">
      <div className="shell">
        <div className="footer-grid grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="footer-mark">
            <Brand />
          </div>
          <nav className="footer-links" aria-label="Navegação do rodapé">
            <p className="footer-label">Navegação</p>
            {navigation.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href="#cores">Cores e acabamentos</a>
          </nav>
          <nav className="footer-links" aria-label="Linha Exper">
            <p className="footer-label">Linha Exper</p>
            {models.map(({ name }) => (
              <a key={name} href={`#exper-${name.toLowerCase()}`}>
                Exper {name}
              </a>
            ))}
          </nav>
          <div className="footer-social">
            <p>Capacetes para aviação experimental e esportiva.</p>
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram <span>@experaviacao</span>
            </a>
            <a href={whatsApp()} target="_blank" rel="noopener noreferrer">
              WhatsApp <span>{displayPhone}</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Exper by Kasco. Todos os direitos
            reservados.
          </p>
          <div className="credit">
            <a
              href="https://smartlocal.com.br"
              target="_blank"
              rel="noopener noreferrer"
            >
              Desenvolvido por Douglas Borges - Smart Local
            </a>
          </div>
        </div>
      </div>
      <WhatsAppFloat />
    </footer>
  );
}
