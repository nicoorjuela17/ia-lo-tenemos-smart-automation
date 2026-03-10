import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "¿Qué tipo de procesos pueden automatizarse?",
    a: "Prácticamente cualquier proceso repetitivo, basado en reglas o que involucre manipulación de datos puede automatizarse. Ejemplos comunes incluyen generación de reportes, procesamiento de facturas, gestión de inventarios, seguimiento de pedidos y consolidación de información entre sistemas.",
  },
  {
    q: "¿Las soluciones se adaptan a cada empresa?",
    a: "Sí. Cada solución es diseñada desde cero según los procesos, sistemas y necesidades específicas de su empresa. No vendemos software genérico ni herramientas estándar.",
  },
  {
    q: "¿Es necesario cambiar nuestros sistemas existentes?",
    a: "No. Nuestras soluciones están diseñadas para integrarse con las herramientas y plataformas que ya utiliza su empresa, sin requerir cambios en su infraestructura actual.",
  },
  {
    q: "¿Cuánto tarda una automatización?",
    a: "Depende de la complejidad del proceso. Automatizaciones simples pueden estar listas en días, mientras que proyectos más complejos pueden tomar algunas semanas. En el diagnóstico inicial definimos tiempos claros.",
  },
  {
    q: "¿El cliente queda dueño de la herramienta?",
    a: "Sí. Todas las herramientas se entregan con documentación completa y parametrización para que su equipo pueda operarlas de forma autónoma, sin depender permanentemente de nosotros.",
  },
];

const FAQSection = () => (
  <section id="faq" className="section-padding bg-background">
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">Preguntas frecuentes</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Resolvemos sus dudas
        </h2>
      </motion.div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-6 data-[state=open]:border-primary/30">
            <AccordionTrigger className="text-left font-display font-medium text-foreground hover:no-underline py-5">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
