import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const CasesSection = () => (
  <section className="section-padding section-dark">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Lock className="text-primary" size={22} />
        </div>
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">Casos de éxito</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-surface-dark-foreground">
          Resultados reales, clientes reales
        </h2>
        <p className="text-surface-dark-muted text-lg mb-8 leading-relaxed">
          Por motivos de confidencialidad, no publicamos nombres de clientes ni detalles de proyectos específicos. Sin embargo, estaremos encantados de compartir casos reales de forma privada.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-7 py-3 rounded-lg hover:opacity-90 transition-opacity"
        >
          Conocer casos reales
        </a>
      </motion.div>
    </div>
  </section>
);

export default CasesSection;
