"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=1920&q=80"
          alt="Restaurante Yuyo - Ambiente peruano"
          className="w-full h-full object-cover"
        />
        <div className="hero-gradient absolute inset-0" />
        <div className="pattern-overlay absolute inset-0 opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="text-gold text-sm sm:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            Villa Alemana, Chile
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
            Yuyo
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
            <span className="h-px w-12 bg-gold/60" />
            <p className="text-gold text-base sm:text-lg tracking-[0.2em] uppercase font-light">
              Cocina Peruana Auténtica
            </p>
            <span className="h-px w-12 bg-gold/60" />
          </div>
          <p className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}>
            Una experiencia gastronómica que transporta los sabores, colores y tradiciones del Perú
            al corazón de Villa Alemana
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#menu">
            <Button className="bg-gold hover:bg-gold-light text-charcoal font-bold rounded-full px-8 py-6 text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-gold/20">
              Ver Menú
            </Button>
          </a>
          <a href="#contacto">
            <Button
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base sm:text-lg transition-all duration-300"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Cómo Llegar
            </Button>
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#nosotros" className="flex flex-col items-center text-white/40 hover:text-gold transition-colors">
            <span className="text-xs tracking-widest uppercase mb-2">Descubre</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}