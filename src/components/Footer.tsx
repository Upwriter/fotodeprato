import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-dark-gray text-clean-white pb-safe-bottom">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 sm:col-span-2">
            <img src={logo} alt="Foto de Prato" className="h-24 sm:h-[120px] mb-3 sm:mb-4 brightness-0 invert" />
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
              Transforme fotos de cardápio em imagens profissionais que aumentam suas vendas.
              IA especializada em fotografia gastronômica.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <a href="#" className="hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram size={20} className="sm:w-6 sm:h-6" />
              </a>
              <a href="#" className="hover:text-primary transition-colors" aria-label="Facebook">
                <Facebook size={20} className="sm:w-6 sm:h-6" />
              </a>
              <a href="#" className="hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} className="sm:w-6 sm:h-6" />
              </a>
              <a href="mailto:contato@fotodeprato.com.br" className="hover:text-primary transition-colors" aria-label="Email">
                <Mail size={20} className="sm:w-6 sm:h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-muted-foreground hover:text-primary transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/planos" className="text-muted-foreground hover:text-primary transition-colors">
                  Planos
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-muted-foreground hover:text-primary transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Legal</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-muted-foreground text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} Foto de Prato. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
