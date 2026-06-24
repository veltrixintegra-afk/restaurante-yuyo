"use client";

import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#menu", label: "Menú" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2 group">
          <span className="text-3xl">🌿</span>
          <div className="flex flex-col">
            <span
              className={`font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold tracking-wide transition-colors duration-300 ${
                scrolled ? "text-gold" : "text-white"
              }`}
            >
              Yuyo
            </span>
            <span
              className={`text-[10px] sm:text-xs tracking-[0.25em] uppercase transition-colors duration-300 ${
                scrolled ? "text-gold-light/70" : "text-white/60"
              }`}
            >
              Cocina Peruana
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wider uppercase transition-colors duration-300 hover:text-gold ${
                scrolled ? "text-white/80" : "text-white/70"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="https://wa.me/56912345678?text=Hola!%20Quisiera%20reservar%20una%20mesa%20%E2%80%BC%EF%B8%8F" target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="sm"
              className={`border-green-400/50 text-green-400 hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-300 rounded-full px-5 ${
                scrolled ? "" : "bg-green-500/10"
              }`}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Reservar
            </Button>
          </a>
        </nav>

        {/* Mobile Nav */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              className={`text-white hover:bg-white/10 ${
                scrolled ? "text-gold" : ""
              }`}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-charcoal border-terracotta/30 w-80"
          >
            <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
            <div className="flex flex-col gap-2 mt-12">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/80 hover:text-gold text-lg tracking-wider uppercase py-3 px-4 rounded-lg hover:bg-white/5 transition-all"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 mt-4 border-t border-white/10 flex flex-col gap-2">
                <a href="https://wa.me/56912345678?text=Hola!%20Quisiera%20reservar%20una%20mesa%20%E2%80%BC%EF%B8%8F" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-[#25D366] text-white hover:bg-[#20BD5A] font-semibold rounded-full py-5 text-base">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Reservar por WhatsApp
                  </Button>
                </a>
                <a href="#contacto" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 font-semibold rounded-full py-5 text-base">
                    Pedir Delivery
                  </Button>
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}