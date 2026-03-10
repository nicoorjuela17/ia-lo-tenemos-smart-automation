import { motion } from "framer-motion";
import { Cog, Bot, FileBarChart, Plug, ClipboardList, Wrench } from "lucide-react";

const services = [
  { icon: Cog, title: "Automatización de procesos", desc: "Transformamos flujos de trabajo manuales en procesos digitales eficientes y escalables." },
  { icon: Bot, title: "Agentes de inteligencia artificial", desc: "Desarrollamos agentes IA que ejecutan tareas operativas de forma autónoma y precisa." },
  { icon: FileBarChart, title: "Automatización de reportes", desc: "Generación automática de informes y dashboards con datos en tiempo real." },
  { icon: Plug, title: "Integración entre sistemas", desc: "Conectamos sus herramientas y plataformas existentes para que trabajen como una sola." },
  { icon: ClipboardList, title: "Automatización administrativa", desc: "Optimizamos procesos administrativos como facturación, inventarios y seguimiento." },
  { icon: Wrench, title: "Herramientas internas", desc: "Creamos aplicaciones y utilidades personalizadas para necesidades específicas de su equipo." },
];

const ServicesSection = () => (
  <section id="servicios" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">Servicios</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-foreground">
          Soluciones que transforman su operación
        </h2>
        <p className="text-muted-foreground text-lg">
          Cada servicio se adapta a las necesidades específicas de su empresa.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group p-8 rounded-xl border border-border hover:border-primary/30 transition-colors bg-card"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
              <s.icon className="text-primary" size={22} />
            </div>
            <h3 className="font-display font-semibold text-lg mb-3 text-card-foreground">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
