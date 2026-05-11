import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-[70vh] flex items-center relative overflow-hidden pt-24 pb-16 bg-background"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-8 text-foreground tracking-tight"
          >
            <span className="font-light">Dou vida e</span>
            <br />
            <span className="font-light text-accent">exclusividade</span>
            <br />
            <span className="font-semibold">para a sua marca</span>
          </motion.h1>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-base md:text-lg text-muted-foreground font-light">
              +2 mil projetos entregues pelo mundo
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
