import { motion } from "framer-motion";
import { TrendingDown, ShieldCheck, BarChart3, Clock, Zap, BrainCircuit } from "lucide-react";

const benefits = [
  { icon: TrendingDown, title: "Reducción de costos operativos", value: "Menos recursos dedicados a tareas que la tecnología puede resolver." },
  { icon: ShieldCheck, title: "Menos errores humanos", value: "Procesos estandarizados que eliminan las fallas manuales." },
  { icon: BarChart3, title: "Mayor control de procesos", value: "Visibilidad total sobre cada etapa de su operación." },
  { icon: Clock, title: "Ahorro de tiempo", value: "Automatice lo que antes tomaba horas en completarse." },
  { icon: Zap, title: "Mayor eficiencia", value: "Resultados más rápidos con menos esfuerzo operativo." },
  { icon: BrainCircuit, title: "Mejor toma de decisiones", value: "Datos consolidados y en tiempo real para decidir con confianza." },
];

const BenefitsSection = () => (
  <section id="beneficios" className="section-padding section-dark">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">Beneficios</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-surface-dark-foreground">
          Resultados que impactan su operación
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
              <b.icon className="text-primary" size={20} />
            </div>
            <div>
              <h3 className="font-display font-semibold mb-1 text-surface-dark-foreground">{b.title}</h3>
              <p className="text-surface-dark-muted text-sm leading-relaxed">{b.value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
