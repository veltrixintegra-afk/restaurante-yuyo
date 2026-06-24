"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Truck, UtensilsCrossed } from "lucide-react";

const WHATSAPP_NUMBER = "56912345678";
const BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

interface QuickAction {
  label: string;
  message?: string;
  href?: string;
  icon: React.ReactNode;
  color: string;
}

const quickActions: QuickAction[] = [
  {
    label: "Reservar mesa",
    href: "#contacto",
    icon: <UtensilsCrossed className="w-4 h-4 text-terracotta flex-shrink-0" />,
    color: "bg-terracotta/10 hover:bg-terracotta/20",
  },
  {
    label: "Pedir delivery",
    message: "Hola! Quisiera hacer un pedido para delivery 🛵",
    icon: <Truck className="w-4 h-4 text-green-600 flex-shrink-0" />,
    color: "bg-green-50 hover:bg-green-100",
  },
  {
    label: "Consultar menú",
    message: "Hola! Quisiera consultar el menú del día 📋",
    icon: <MessageCircle className="w-4 h-4 text-green-600 flex-shrink-0" />,
    color: "bg-green-50 hover:bg-green-100",
  },
];

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  const handleQuickAction = (action: QuickAction) => {
    setIsOpen(false);

    if (action.href) {
      // Navegar a la sección de la página (formulario de reservas)
      const el = document.querySelector(action.href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else if (action.message) {
      // Abrir WhatsApp
      const url = `${BASE_URL}?text=${encodeURIComponent(action.message)}`;
      window.open(url, "_blank");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Quick action popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl p-4 w-64 border border-green-100"
          >
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-charcoal text-sm">Restaurante Yuyo</p>
                <p className="text-[10px] text-green-600 font-medium">En línea</p>
              </div>
            </div>
            <p className="text-xs text-foreground/60 mb-3">
              ¿En qué podemos ayudarte hoy?
            </p>
            <div className="flex flex-col gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => handleQuickAction(action)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-charcoal text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${action.color}`}
                >
                  {action.icon}
                  <span className="flex-1">{action.label}</span>
                  <span className="text-[9px] text-foreground/30">
                    {action.href ? "Formulario" : "WhatsApp"}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-[10px] text-foreground/40 text-center mt-3">
              Delivery y consultas por WhatsApp
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 relative"
        aria-label="Abrir menú de ayuda"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        {isOpen ? (
          <X className="w-6 h-6 sm:w-7 sm:h-7" />
        ) : (
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
        )}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-terracotta rounded-full border-2 border-white flex items-center justify-center">
            <span className="text-[8px] font-bold">1</span>
          </span>
        )}
      </motion.button>
    </div>
  );
}