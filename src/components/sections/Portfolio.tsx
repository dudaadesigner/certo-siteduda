import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

// Social Media imports
import socialMedia1 from "@/assets/portfolio/social-media-1.jpg";
import socialMedia2 from "@/assets/portfolio/social-media-2.jpg";
import socialMedia3 from "@/assets/portfolio/social-media-3.jpg";
import socialMedia4 from "@/assets/portfolio/social-media-4.jpg";
import socialMedia5 from "@/assets/portfolio/social-media-5.jpg";
import socialMedia6 from "@/assets/portfolio/social-media-6.jpg";
import socialMedia7 from "@/assets/portfolio/social-media-7.jpg";
import socialMedia8 from "@/assets/portfolio/social-media-8.jpg";
import socialMedia9 from "@/assets/portfolio/social-media-9.jpg";
import socialMedia10 from "@/assets/portfolio/social-media-10.jpg";
import socialMedia11 from "@/assets/portfolio/social-media-11.jpg";
import socialMedia12 from "@/assets/portfolio/social-media-12.jpg";
import socialMedia13 from "@/assets/portfolio/social-media-13.jpg";
import socialMedia14 from "@/assets/portfolio/social-media-14.jpg";
import socialMedia15 from "@/assets/portfolio/social-media-15.jpg";
import socialMedia16 from "@/assets/portfolio/social-media-16.jpg";
import socialMedia17 from "@/assets/portfolio/social-media-17.jpg";
import socialMedia18 from "@/assets/portfolio/social-media-18.jpg";

import confisco1 from "@/assets/portfolio/confisco-1.jpg";
import confisco2 from "@/assets/portfolio/confisco-2.jpg";
import confisco3 from "@/assets/portfolio/confisco-3.jpg";
import confisco4 from "@/assets/portfolio/confisco-4.jpg";
import confisco5 from "@/assets/portfolio/confisco-5.jpg";
import confisco6 from "@/assets/portfolio/confisco-6.jpg";

import cfb1 from "@/assets/portfolio/cfb-1.jpg";
import cfb2 from "@/assets/portfolio/cfb-2.jpg";
import cfb3 from "@/assets/portfolio/cfb-3.jpg";
import cfb4 from "@/assets/portfolio/cfb-4.jpg";
import cfb5 from "@/assets/portfolio/cfb-5.jpg";
import cfb6 from "@/assets/portfolio/cfb-6.jpg";

import neurolab1 from "@/assets/portfolio/neurolab-1.jpg";
import neurolab2 from "@/assets/portfolio/neurolab-2.jpg";
import neurolab3 from "@/assets/portfolio/neurolab-3.jpg";
import neurolab4 from "@/assets/portfolio/neurolab-4.jpg";
import neurolab5 from "@/assets/portfolio/neurolab-5.jpg";
import neurolab6 from "@/assets/portfolio/neurolab-6.jpg";

import wivy1 from "@/assets/portfolio/wivy-1.jpg";
import wivy2 from "@/assets/portfolio/wivy-2.jpg";
import wivy3 from "@/assets/portfolio/wivy-3.jpg";
import wivy4 from "@/assets/portfolio/wivy-4.jpg";
import wivy5 from "@/assets/portfolio/wivy-5.jpg";
import wivy6 from "@/assets/portfolio/wivy-6.jpg";

// Identidade Visual imports
import ella1 from "@/assets/portfolio/ella-1.jpg";
import ella2 from "@/assets/portfolio/ella-2.jpg";
import ella3 from "@/assets/portfolio/ella-3.jpg";
import ella4 from "@/assets/portfolio/ella-4.jpg";
import ella5 from "@/assets/portfolio/ella-5.jpg";
import ella6 from "@/assets/portfolio/ella-6.jpg";
import ella7 from "@/assets/portfolio/ella-7.jpg";
import ella8 from "@/assets/portfolio/ella-8.jpg";

import gm1 from "@/assets/portfolio/gm-1.jpg";
import gm2 from "@/assets/portfolio/gm-2.jpg";
import gm3 from "@/assets/portfolio/gm-3.jpg";
import gm4 from "@/assets/portfolio/gm-4.jpg";

import zivel1 from "@/assets/portfolio/zivel-1.jpg";
import zivel2 from "@/assets/portfolio/zivel-2.jpg";
import zivel3 from "@/assets/portfolio/zivel-3.jpg";
import zivel4 from "@/assets/portfolio/zivel-4.jpg";
import zivel5 from "@/assets/portfolio/zivel-5.jpg";
import zivel6 from "@/assets/portfolio/zivel-6.jpg";

import nara1 from "@/assets/portfolio/nara-1.jpg";
import nara2 from "@/assets/portfolio/nara-2.jpg";
import nara3 from "@/assets/portfolio/nara-3.jpg";
import nara4 from "@/assets/portfolio/nara-4.jpg";
import nara5 from "@/assets/portfolio/nara-5.jpg";
import nara6 from "@/assets/portfolio/nara-6.jpg";

import marco1 from "@/assets/portfolio/marco-1.jpg";
import marco2 from "@/assets/portfolio/marco-2.jpg";
import marco3 from "@/assets/portfolio/marco-3.jpg";
import marco4 from "@/assets/portfolio/marco-4.jpg";
import marco5 from "@/assets/portfolio/marco-5.jpg";

// Casamentos imports
import weddingAM1 from "@/assets/portfolio/wedding-am-1.jpg";
import weddingAM2 from "@/assets/portfolio/wedding-am-2.jpg";
import weddingAM3 from "@/assets/portfolio/wedding-am-3.jpg";
import weddingAM4 from "@/assets/portfolio/wedding-am-4.jpg";
import weddingAM5 from "@/assets/portfolio/wedding-am-5.jpg";
import weddingAM6 from "@/assets/portfolio/wedding-am-6.jpg";
import weddingAM7 from "@/assets/portfolio/wedding-am-7.jpg";
import weddingAM8 from "@/assets/portfolio/wedding-am-8.jpg";
import weddingAM9 from "@/assets/portfolio/wedding-am-9.jpg";
import weddingAM10 from "@/assets/portfolio/wedding-am-10.jpg";

const categories = [
  { id: "identity", label: "Identidade Visual" },
  { id: "social", label: "Social Media" },
  { id: "wedding", label: "Casamentos" },
];

const projects = [
  // Identidade Visual
  {
    id: 10,
    title: "Ella Acessórios",
    category: "identity",
    description: "Identidade visual completa para marca de acessórios femininos",
    images: [ella1, ella2, ella3, ella4, ella5, ella6, ella7, ella8],
  },
  {
    id: 11,
    title: "GM Assessoria",
    category: "identity",
    description: "Identidade visual para empresa de assessoria contábil",
    images: [gm1, gm2, gm3, gm4],
  },
  {
    id: 12,
    title: "Zivel Concept",
    category: "identity",
    description: "Identidade visual completa para marca de joias",
    images: [zivel1, zivel2, zivel3, zivel4, zivel5, zivel6],
  },
  {
    id: 13,
    title: "Nara Santana",
    category: "identity",
    description: "Identidade visual para preparadora física",
    images: [nara1, nara2, nara3, nara4, nara5, nara6],
  },
  {
    id: 14,
    title: "Dr. Marco Thulio",
    category: "identity",
    description: "Identidade visual para médico especialista em emagrecimento e performance",
    images: [marco1, marco2, marco3, marco4, marco5],
  },
  // Social Media
  {
    id: 1,
    title: "Clínica Dra. Lara Caneppele",
    category: "social",
    description: "Gestão de redes sociais para clínica de endocrinologia",
    images: [socialMedia1, socialMedia2, socialMedia3, socialMedia4, socialMedia5, socialMedia6],
  },
  {
    id: 2,
    title: "ECON Contabilidade",
    category: "social",
    description: "Conteúdo estratégico para escritório de contabilidade",
    images: [socialMedia7, socialMedia8, socialMedia9, socialMedia10, socialMedia11, socialMedia12],
  },
  {
    id: 3,
    title: "Cliente Social Media",
    category: "social",
    description: "Gestão de redes sociais e conteúdo estratégico",
    images: [socialMedia13, socialMedia14, socialMedia15, socialMedia16, socialMedia17, socialMedia18],
  },
  {
    id: 4,
    title: "Confisco Assessoria Contábil",
    category: "social",
    description: "Gestão de redes sociais para assessoria contábil",
    images: [confisco1, confisco2, confisco3, confisco4, confisco5, confisco6],
  },
  {
    id: 5,
    title: "Center Fit Barra",
    category: "social",
    description: "Gestão de redes sociais para academia de cross training e musculação",
    images: [cfb1, cfb2, cfb3, cfb4, cfb5, cfb6],
  },
  {
    id: 6,
    title: "NeuroLab",
    category: "social",
    description: "Gestão de redes sociais para laboratório de análises clínicas",
    images: [neurolab1, neurolab2, neurolab3, neurolab4, neurolab5, neurolab6],
  },
  {
    id: 7,
    title: "W&Ivy Beauty",
    category: "social",
    description: "Gestão de redes sociais para estúdio de beleza para noivas",
    images: [wivy1, wivy2, wivy3, wivy4, wivy5, wivy6],
  },
  // Casamentos
  {
    id: 20,
    title: "Ana & Mikael",
    category: "wedding",
    description: "Identidade visual completa para casamento com tema floral e tropical",
    images: [weddingAM1, weddingAM2, weddingAM3, weddingAM4, weddingAM5, weddingAM6, weddingAM7, weddingAM8, weddingAM9, weddingAM10],
  },
];

export const Portfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("identity");

  const filteredProjects = projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-accent text-sm uppercase tracking-widest font-light">
            Portfólio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mt-4 mb-6 text-foreground">
            Projetos que <span className="text-accent font-semibold">inspiram</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Uma seleção dos meus trabalhos mais recentes em design gráfico e
            social media.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 text-sm transition-all duration-300 font-light ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid - Grouped by Client */}
        <div className="space-y-16">
          {filteredProjects.map((project, projectIndex) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: projectIndex * 0.15 }}
              className="group"
            >
              {/* Client Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-medium text-foreground">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mt-1 font-light">
                  {project.description}
                </p>
              </div>

              {/* Images Grid */}
              <div className={`grid gap-2 ${
                project.category === "social" 
                  ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-6" 
                  : "grid-cols-3 md:grid-cols-4 lg:grid-cols-8"
              }`}>
                {project.images.map((image, imageIndex) => (
                  <motion.div
                    key={imageIndex}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: imageIndex * 0.05 }}
                    className={`relative overflow-hidden bg-muted cursor-pointer group/image ${
                      project.category === "social" ? "aspect-[4/5]" : "aspect-square"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${project.title} - Imagem ${imageIndex + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/image:scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <ExternalLink size={12} className="text-primary-foreground" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
