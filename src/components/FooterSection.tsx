import { Mail, MapPin, Phone } from "lucide-react";
import { WHATSAPP_URL, EMAIL } from "@/lib/constants";

const FooterSection = () => (
  <footer className="bg-foreground text-background py-16 px-6 md:px-12 lg:px-24">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-3 gap-12 mb-12">
        <div>
          <h3 className="font-display font-bold text-xl mb-4">IA LO TENEMOS</h3>
          <p className="text-background/60 text-sm leading-relaxed">
            Soluciones de automatización tecnológica diseñadas específicamente para cada empresa.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Contacto</h4>
          <div className="space-y-3 text-sm text-background/60">
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-background transition-colors">
              <Mail size={16} /> {EMAIL}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-background transition-colors">
              <Phone size={16} /> +57 310 341 5481
            </a>
            <div className="flex items-center gap-2">
              <MapPin size={16} /> Bogotá, Colombia
            </div>
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Navegación</h4>
          <div className="space-y-2 text-sm text-background/60">
            <a href="#servicios" className="block hover:text-background transition-colors">Servicios</a>
            <a href="#beneficios" className="block hover:text-background transition-colors">Beneficios</a>
            <a href="#metodologia" className="block hover:text-background transition-colors">Metodología</a>
            <a href="#faq" className="block hover:text-background transition-colors">FAQ</a>
            <a href="#contacto" className="block hover:text-background transition-colors">Contacto</a>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 pt-8 text-center text-sm text-background/40">
        © {new Date().getFullYear()} IA LO TENEMOS. Todos los derechos reservados.
      </div>
    </div>
  </footer>
);

export default FooterSection;
