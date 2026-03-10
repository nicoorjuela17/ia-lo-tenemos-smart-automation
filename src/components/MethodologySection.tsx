import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket, FileCheck } from "lucide-react";

const steps = [
  { icon: Search, num: "01", title: "Diagnóstico", desc: "Analizamos los procesos actuales de su empresa para identificar oportunidades de automatización." },
  { icon: PenTool, num: "02", title: "Diseño", desc: "Diseñamos la solución técnica adaptada a sus necesidades específicas." },
  { icon: Code2, num: "03", title: "Desarrollo", desc: "Construimos la herramienta con tecnología robusta y escalable." },
  { icon: Rocket, num: "04", title: "Implementación", desc: "Instalamos la solución en su entorno y verificamos su correcto funcionamiento." },
  { icon: FileCheck, num: "05", title: "Entrega", desc: "Documentación completa, parametrización y soporte técnico para operar de forma autónoma." },
];

const MethodologySection = () => (
  <section id="metodologia" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">Metodología</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-foreground">
          Un proceso claro de inicio a fin
        </h2>
        <p className="text-muted-foreground text-lg">
          Cada proyecto sigue una metodología estructurada que garantiza resultados.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <s.icon className="text-primary" size={22} />
            </div>
            <span className="text-primary font-display font-bold text-sm">{s.num}</span>
            <h3 className="font-display font-semibold mt-1 mb-2 text-foreground">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MethodologySection;
