import { motion } from "framer-motion";
import { AlertTriangle, Clock, RefreshCw, Users, Eye, RotateCcw } from "lucide-react";

const problems = [
  { icon: RefreshCw, title: "Procesos repetitivos", desc: "Tareas que se ejecutan manualmente una y otra vez, consumiendo recursos valiosos." },
  { icon: AlertTriangle, title: "Errores humanos", desc: "Fallos recurrentes en procesos manuales que generan costos y retrabajos." },
  { icon: RotateCcw, title: "Reprocesos", desc: "Trabajo que debe rehacerse por falta de estandarización o control." },
  { icon: Clock, title: "Tiempos muertos", desc: "Esperas innecesarias entre etapas del proceso que ralentizan la operación." },
  { icon: Eye, title: "Falta de trazabilidad", desc: "Imposibilidad de rastrear el estado real de los procesos en tiempo real." },
  { icon: Users, title: "Dependencia de personas", desc: "Procesos que solo funcionan cuando una persona específica está disponible." },
];

const ProblemSection = () => (
  <section className="section-padding bg-background">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mb-16"
      >
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">El problema</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-foreground">
          Su empresa pierde tiempo y dinero en procesos manuales
        </h2>
        <p className="text-muted-foreground text-lg">
          La mayoría de las empresas enfrentan ineficiencias operativas que podrían eliminarse con la tecnología adecuada.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {problems.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-secondary rounded-xl p-6 border border-border"
          >
            <p.icon className="text-primary mb-4" size={24} />
            <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
