import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const points = [
  "Cada solución se diseña a medida según los procesos reales de su empresa.",
  "No vendemos software genérico ni herramientas estándar.",
  "Las herramientas se entregan listas para instalar y operar de forma autónoma.",
  "Incluimos documentación completa, parametrización y soporte técnico directo.",
  "Enfoque en implementaciones rápidas que generan valor desde el primer día.",
];

const SolutionSection = () => (
  <section className="section-padding section-dark">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">La solución</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-surface-dark-foreground">
            Automatización diseñada específicamente para su operación
          </h2>
          <p className="text-surface-dark-muted text-lg mb-8 leading-relaxed">
            Desarrollamos herramientas tecnológicas personalizadas que se adaptan a la forma en que su empresa trabaja, no al revés.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-7 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            Hablemos de su proyecto
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-5"
        >
          {points.map((p, i) => (
            <div key={i} className="flex items-start gap-4">
              <CheckCircle2 className="text-primary mt-0.5 shrink-0" size={20} />
              <p className="text-surface-dark-foreground/80 leading-relaxed">{p}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default SolutionSection;
