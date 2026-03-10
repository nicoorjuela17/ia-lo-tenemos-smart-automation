import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { WHATSAPP_URL, EMAIL } from "@/lib/constants";
import { toast } from "sonner";

const ContactSection = () => {
  const [form, setForm] = useState({ nombre: "", empresa: "", correo: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contacto desde web - ${form.empresa}`);
    const body = encodeURIComponent(`Nombre: ${form.nombre}\nEmpresa: ${form.empresa}\nCorreo: ${form.correo}\n\n${form.mensaje}`);
    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, "_blank");
    toast.success("Se abrió su cliente de correo. ¡Gracias por contactarnos!");
    setForm({ nombre: "", empresa: "", correo: "", mensaje: "" });
  };

  return (
    <section id="contacto" className="section-padding section-dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4">Contacto</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-surface-dark-foreground">
              ¿Listo para automatizar su operación?
            </h2>
            <p className="text-surface-dark-muted text-lg mb-10 leading-relaxed">
              Si su empresa tiene procesos que podrían automatizarse, podemos ayudarle a optimizarlos. Contáctenos y le mostraremos cómo.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-lg text-lg hover:opacity-90 transition-opacity"
            >
              <MessageCircle size={22} />
              Contactar por WhatsApp
              <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {[
              { name: "nombre" as const, label: "Nombre", type: "text" },
              { name: "empresa" as const, label: "Empresa", type: "text" },
              { name: "correo" as const, label: "Correo electrónico", type: "email" },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-sm text-surface-dark-muted mb-2">{f.label}</label>
                <input
                  type={f.type}
                  required
                  value={form[f.name]}
                  onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  className="w-full bg-surface-dark border border-surface-dark-muted/20 rounded-lg px-4 py-3 text-surface-dark-foreground placeholder:text-surface-dark-muted/50 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="block text-sm text-surface-dark-muted mb-2">Mensaje</label>
              <textarea
                rows={4}
                required
                value={form.mensaje}
                onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                className="w-full bg-surface-dark border border-surface-dark-muted/20 rounded-lg px-4 py-3 text-surface-dark-foreground placeholder:text-surface-dark-muted/50 focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              Enviar mensaje
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
