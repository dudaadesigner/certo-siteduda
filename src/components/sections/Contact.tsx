import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const whatsappLink = "https://api.whatsapp.com/send/?phone=553288564246&text=ola%21%21+Gostaria+de+saber+mais+sobre+seus+servi%C3%A7os.&type=phone_number&app_absent=0";

  return (
    <section id="contato" className="py-24 md:py-32 bg-muted">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-accent text-sm uppercase tracking-widest font-light">
            Contato
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mt-4 mb-6 text-foreground">
            Vamos conversar sobre seu{" "}
            <span className="text-accent font-semibold">projeto</span>?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-10 font-light">
            Estou sempre aberta a novos projetos e parcerias. Entre em contato
            pelo WhatsApp para solicitar um orçamento ou tirar dúvidas.
          </p>

          {/* WhatsApp Button - Main CTA */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="hero" size="xl" className="gap-3 mb-8">
              <MessageCircle size={24} />
              Solicitar Orçamento
            </Button>
          </a>

          {/* WhatsApp Number */}
          <div className="mb-10">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 hover:bg-[#20BD5A] transition-colors"
            >
              <MessageCircle size={24} />
              <div className="text-left">
                <p className="text-sm opacity-90">Fale comigo no</p>
                <p className="font-semibold">+55 32 98856-4246</p>
              </div>
            </a>
          </div>

          {/* Instagram Link */}
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground uppercase tracking-widest">
              Me siga no Instagram
            </p>
            <a
              href="https://www.instagram.com/dudadesigner.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-background hover:bg-primary hover:text-primary-foreground transition-colors border border-border"
            >
              <Instagram size={20} />
              <span className="text-sm font-medium">@dudadesigner.co</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
