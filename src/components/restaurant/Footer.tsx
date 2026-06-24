import { Instagram, Facebook, MessageCircle, MapPin, Heart, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white/70 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌿</span>
              <div>
                <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-gold">
                  Yuyo
                </span>
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/40">
                  Cocina Peruana
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/50 mb-4">
              Trayendo los sabores auténticos del Perú al corazón de Villa Alemana
              desde 2018. Una experiencia gastronómica que celebra la tradición.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "#inicio", label: "Inicio" },
                { href: "#nosotros", label: "Nosotros" },
                { href: "#menu", label: "Menú" },
                { href: "#galeria", label: "Galería" },
                { href: "#contacto", label: "Contacto" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-4">
              Horarios
            </h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              <li className="flex justify-between">
                <span>Lunes - Jueves</span>
                <span className="text-white/70">12:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Viernes - Sábado</span>
                <span className="text-white/70">12:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span className="text-white/70">12:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Feriados</span>
                <span className="text-terracotta-light">Consultar</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-4">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-gold flex-shrink-0" />
                <span>Av. Valparaíso 1898, Villa Alemana, Valparaíso, Chile</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                <a
                  href="https://wa.me/56912345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors"
                >
                  +56 9 1234 5678 (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>+56 32 212 3456</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="peru-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>
            &copy; {currentYear} Restaurante Yuyo. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-1">
            Hecho con <Heart className="w-3 h-3 text-terracotta fill-terracotta" /> en Villa Alemana
          </p>
        </div>
      </div>
    </footer>
  );
}