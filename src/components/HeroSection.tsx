import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-tech.jpg";
import { WHATSAPP_URL } from "@/lib/constants";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center section-dark overflow-hidden">
    {/* Background image */}
    <img
      src={heroImg}
      alt="Visualización de tecnología y automatización"
      className="absolute inset-0 w-full h-full object-cover opacity-40"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/60 to-surface-dark" />

    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-24 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-6">
          Automatización empresarial
        </p>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-surface-dark-foreground">
          Automatización inteligente para empresas que quieren operar mejor
        </h1>
        <p className="text-lg md:text-xl text-surface-dark-muted max-w-2xl mb-10 leading-relaxed">
          Desarrollamos soluciones tecnológicas personalizadas que eliminan tareas repetitivas, reducen errores operativos y optimizan los procesos de su empresa.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-lg text-base hover:opacity-90 transition-opacity"
          >
            Contactar por WhatsApp
            <ArrowRight size={18} />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 border border-surface-dark-muted/30 text-surface-dark-foreground font-medium px-8 py-4 rounded-lg text-base hover:border-surface-dark-muted/60 transition-colors"
          >
            Conocer servicios
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
