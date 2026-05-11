import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Heart, Lightbulb } from "lucide-react";
import dudaPhoto from "@/assets/duda-photo.jpg";

const values = [
  {
    icon: Target,
    title: "Estratégia",
    description:
      "Cada projeto é desenvolvido com base em objetivos claros e mensuráveis.",
  },
  {
    icon: Heart,
    title: "Paixão",
    description:
      "Amo o que faço e isso reflete na qualidade de cada entrega.",
  },
  {
    icon: Lightbulb,
    title: "Criatividade",
    description:
      "Soluções únicas e personalizadas para cada cliente.",
  },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[3/4] max-w-xs mx-auto lg:mx-0 bg-muted overflow-hidden relative">
              <img 
                src={dudaPhoto} 
                alt="Duda - Designer Gráfico"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-accent/30 -z-10" />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <span className="text-accent text-sm uppercase tracking-widest font-light">
              Quem sou eu
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mt-4 mb-6 text-foreground">
              Olá, sou a <span className="font-semibold">Duda</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed font-light">
              <p>
                Designer com foco em resultados. Com mais de 5 anos de experiência no mercado criativo, ajudo
                empresas e empreendedores a construir marcas memoráveis e uma
                presença digital estratégica.
              </p>
              <p>
                Meu diferencial está na abordagem consultiva: antes de criar,
                entendo profundamente o seu negócio, público e objetivos. Cada
                projeto é único porque cada marca tem sua própria história para
                contar.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 bg-accent/10 text-accent rounded-sm mb-2">
                    <value.icon size={18} />
                  </div>
                  <p className="font-medium text-foreground text-xs">
                    {value.title}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
