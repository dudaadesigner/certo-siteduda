import { Instagram, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";
import instagramShowcase from "@/assets/instagram-showcase.png";

const currentYear = new Date().getFullYear();

const testimonials = [
  "Tô apaixonadaaaa por cada detalhe",
  "Ficou incrível",
  "Me surpreendi completamente",
  "Eu amei demais! Muito chique é exatamente como eu queria",
  "Eu amei! Achei que ficou muito chique",
  "AMEEEEI MILHÕES",
  "Eu amo pessoas que prestam serviços e depois dão assistência! Pode ter certeza que esse é seu diferencial mais importante",
  "O projeto ficou lindo e do jeito que eu queria.. Obrigada pela paciência, você foi incrível!",
  "Eu amei o trabalho que você fez pra minha loja! Você é muito profissional e talentosa! Ficou exatamente do jeito que eu queria!",
];

export const Footer = () => {
  return (
    <footer className="border-t border-border">
      {/* Instagram Showcase */}
      <div className="py-8 bg-muted/30">
        <a
          href="https://www.instagram.com/dudadesigner.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="block hover:opacity-90 transition-opacity"
        >
          <img
            src={instagramShowcase}
            alt="Projetos de Identidade Visual - Instagram @dudadesigner.co"
            className="w-full max-w-5xl mx-auto px-6"
          />
        </a>
        <div className="text-center mt-4">
          <a
            href="https://www.instagram.com/dudadesigner.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            <Instagram size={16} />
            <span>@dudadesigner.co</span>
          </a>
        </div>
      </div>

      {/* Client Feedbacks */}
      <div className="py-12 bg-background">
        <div className="container mx-auto px-6">
          <h3 className="text-center text-sm font-medium text-muted-foreground uppercase tracking-widest mb-8">
            Feedbacks dos Clientes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="text-center"
              >
                <p className="text-sm text-foreground/80 italic">
                  "{testimonial}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="py-10 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <a href="#home">
              <img src={logo} alt="Duda Graphic Design" className="h-8 w-auto" />
            </a>

            {/* Navigation */}
            <nav className="flex flex-wrap items-center justify-center gap-6">
              <a href="#sobre" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Sobre
              </a>
              <a href="#servicos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Serviços
              </a>
              <a href="#portfolio" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Portfólio
              </a>
              <a href="#briefing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Briefing
              </a>
              <a href="#contato" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contato
              </a>
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/dudadesigner.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://api.whatsapp.com/send/?phone=553288564246&text=ola%21%21+Gostaria+de+saber+mais+sobre+seus+servi%C3%A7os.&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center text-muted-foreground hover:bg-[#25D366] hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Duda Graphic Design. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
