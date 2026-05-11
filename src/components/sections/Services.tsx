import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, Instagram, Heart, PenTool, Layout, Calendar, Sparkles, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    category: "Identidade Visual",
    icon: Palette,
    description:
      "A identidade visual de uma marca vai muito além do logotipo, das cores ou das fontes escolhidas. Ela é o conjunto de todos os elementos visuais que representam a marca de forma consistente e harmônica. Uma identidade visual sólida carrega o valor da marca ao longo do tempo – reputação, credibilidade e reconhecimento.",
    items: [
      {
        icon: PenTool,
        title: "Logo e Variações",
        description:
          "Logo principal, sublogo, marca d'água e pattern exclusivos para sua marca.",
      },
      {
        icon: Layout,
        title: "Manual da Marca",
        description:
          "Paleta de cores, tipografia, aplicações e diretrizes de uso completas.",
      },
    ],
    includes: [
      "Logo e variações",
      "Sublogo e marca d'água",
      "Pattern exclusivo",
      "Paleta de cores",
      "Tipografia",
      "Manual da marca",
      "Aplicações de imagens"
    ],
    ideal: "Ideal para: empresas em lançamento, rebranding ou que precisam profissionalizar sua imagem.",
  },
  {
    category: "Social Media",
    icon: Instagram,
    description:
      "Neste serviço, ficamos responsáveis por toda a criação de conteúdo do seu perfil, desde a sugestão da Linha Editorial (temas) até o agendamento das postagens no Instagram. Sua participação no processo de criação é muito importante para desenvolvermos um conteúdo profissional, de qualidade e alinhado com sua mensagem.",
    items: [
      {
        icon: Calendar,
        title: "Gestão Completa",
        description:
          "Definição de temas, redação de legendas, criação de peças gráficas e agendamento.",
      },
      {
        icon: Sparkles,
        title: "Conteúdo Estratégico",
        description:
          "Linha editorial personalizada para conectar sua marca com seu público.",
      },
    ],
    includes: [
      "Definição de temas e linha editorial",
      "Criação de peças gráficas",
      "Redação de legendas",
      "Aprovação antes da publicação",
      "Agendamento automático",
      "Cronograma organizado"
    ],
    ideal: "Ideal para: marcas que querem crescer organicamente e construir autoridade digital.",
  },
  {
    category: "Identidade Visual para Casamentos",
    icon: Heart,
    description:
      "A identidade visual do casamento vai muito além do convite ou da escolha das cores. Ela é o conjunto de todos os elementos que traduzem a essência do casal de forma coesa e harmoniosa. Uma identidade bem planejada conta a história do casal e cria uma experiência única para os convidados.",
    items: [
      {
        icon: PenTool,
        title: "Monograma do Casal",
        description:
          "Logo personalizado que representa a união e a história do casal.",
      },
      {
        icon: FileText,
        title: "Papelaria Completa",
        description:
          "Convites, save the date, menus, tags de lembrancinhas e muito mais.",
      },
    ],
    includes: [
      "Logotipo do casal",
      "Paleta de cores e tipografia",
      "Convite digital personalizado",
      "Save the date",
      "Papelaria adicional",
      "Mockups para visualização",
      "Aplicações de imagens"
    ],
    ideal: "Ideal para: casais que desejam um casamento único, com todos os detalhes visuais harmonizados.",
  },
];

export const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicos" className="py-24 md:py-32 bg-muted">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent text-sm uppercase tracking-widest font-light">
            Serviços
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mt-4 mb-6 text-foreground">
            Soluções completas para sua{" "}
            <span className="text-accent font-semibold">marca</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Do conceito à execução, ofereço serviços integrados para transformar
            sua visão em realidade visual.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.category}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-background p-8 md:p-10 shadow-card hover:shadow-card-hover transition-shadow duration-300 group flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {service.category}
                </h3>
              </div>

              <p className="text-muted-foreground mb-6 font-light text-sm leading-relaxed">{service.description}</p>

              <div className="space-y-4 mb-6">
                {service.items.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="w-9 h-9 bg-muted flex items-center justify-center flex-shrink-0">
                      <item.icon size={16} className="text-foreground" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* What's Included */}
              <div className="mb-6 flex-1">
                <h4 className="text-sm font-medium text-foreground mb-3">O que inclui:</h4>
                <ul className="space-y-1.5">
                  {service.includes.map((item, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-accent italic border-t border-border pt-4 mt-auto">
                {service.ideal}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <Button variant="hero" size="xl" asChild>
            <a href="#briefing">Preencher Briefing</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
