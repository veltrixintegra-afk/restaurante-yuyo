"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Send,
  MessageCircle,
  Truck,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const WHATSAPP_NUMBER = "56912345678";

function openWhatsApp(message: string) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    message: "",
  });
  const [deliveryForm, setDeliveryForm] = useState({
    name: "",
    phone: "",
    address: "",
    order: "",
    comments: "",
  });
  const [activeTab, setActiveTab] = useState<"reserva" | "delivery">("reserva");

  const handleReservaChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDeliveryChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setDeliveryForm({ ...deliveryForm, [e.target.name]: e.target.value });
  };

  const handleReservaSubmit = () => {
    if (!formData.name || !formData.phone || !formData.date || !formData.guests) {
      alert("Por favor completa los campos obligatorios: nombre, teléfono, fecha y número de personas.");
      return;
    }
    const msg = `🍽️ *NUEVA RESERVA - RESTAURANTE YUYO*\n\n` +
      `👤 *Nombre:* ${formData.name}\n` +
      `📱 *Teléfono:* ${formData.phone}\n` +
      `📅 *Fecha:* ${formData.date}\n` +
      `🕐 *Hora preferida:* ${formData.time || "Sin preferencia"}\n` +
      `👥 *Personas:* ${formData.guests}\n` +
      (formData.message ? `💬 *Mensaje:* ${formData.message}\n` : "") +
      `\n_Por favor confirmar disponibilidad. Gracias!_`;
    openWhatsApp(msg);
  };

  const handleDeliverySubmit = () => {
    if (!deliveryForm.name || !deliveryForm.phone || !deliveryForm.address || !deliveryForm.order) {
      alert("Por favor completa los campos obligatorios: nombre, teléfono, dirección y tu pedido.");
      return;
    }
    const msg = `🛵 *NUEVO PEDIDO DELIVERY - RESTAURANTE YUYO*\n\n` +
      `👤 *Nombre:* ${deliveryForm.name}\n` +
      `📱 *Teléfono:* ${deliveryForm.phone}\n` +
      `📍 *Dirección de entrega:* ${deliveryForm.address}\n\n` +
      `📋 *PEDIDO:*\n${deliveryForm.order}\n` +
      (deliveryForm.comments ? `\n💬 *Comentarios:* ${deliveryForm.comments}\n` : "") +
      `\n_Confirmar disponibilidad, total y tiempo de entrega. Gracias!_`;
    openWhatsApp(msg);
  };

  return (
    <section id="contacto" className="py-20 sm:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-sm tracking-[0.3em] uppercase mb-3"
          >
            Visítanos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-6"
          >
            Contacto y Reservas
          </motion.h2>
          <div className="peru-divider max-w-xs mx-auto mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Reserva tu mesa o pide tu comida favorita por delivery directamente 
            por WhatsApp. ¡Te respondemos al instante!
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Map */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg h-[280px] sm:h-[320px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.5!2d-71.3584!3d-33.0447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689c41c00000001%3A0x0!2sAv.%20Valpara%C3%ADso%201898%2C%20Villa%20Alemana!5e0!3m2!1ses!2scl!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Restaurante Yuyo en Villa Alemana"
                className="grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Info items */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-terracotta" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-1">
                      Dirección
                    </h4>
                    <p className="text-foreground/60 text-sm leading-relaxed">
                      Av. Valparaíso 1898<br />
                      Villa Alemana, Valparaíso, Chile
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-1">
                      Horarios
                    </h4>
                    <p className="text-foreground/60 text-sm leading-relaxed">
                      Lun - Jue: 12:00 - 22:00<br />
                      Vie - Dom: 12:00 - 23:00
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-forest" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-1">
                      WhatsApp
                    </h4>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700 text-sm font-medium transition-colors"
                    >
                      +56 9 1234 5678
                    </a>
                    <p className="text-foreground/40 text-xs mt-0.5">Click para chatear</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-terracotta" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-1">
                      Redes Sociales
                    </h4>
                    <div className="flex gap-3 mt-1">
                      <a
                        href="#"
                        className="text-foreground/50 hover:text-terracotta transition-colors"
                        aria-label="Instagram de Yuyo"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>
                      <a
                        href="#"
                        className="text-foreground/50 hover:text-terracotta transition-colors"
                        aria-label="Facebook de Yuyo"
                      >
                        <Facebook className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery highlight card */}
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola! Quisiera hacer un pedido para delivery 🛵")}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Truck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">¿Quieres pedir por delivery?</h4>
                    <p className="text-white/80 text-sm">
                      Haz tu pedido directo por WhatsApp
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </motion.a>
          </motion.div>

          {/* Tabbed form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-lg border border-gold/10 overflow-hidden">
              {/* Tab buttons */}
              <div className="flex border-b border-border/60">
                <button
                  onClick={() => setActiveTab("reserva")}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold tracking-wide transition-all duration-300 ${
                    activeTab === "reserva"
                      ? "bg-terracotta text-white"
                      : "bg-white text-foreground/50 hover:text-charcoal hover:bg-cream/50"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  Reservar Mesa
                </button>
                <button
                  onClick={() => setActiveTab("delivery")}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold tracking-wide transition-all duration-300 ${
                    activeTab === "delivery"
                      ? "bg-[#25D366] text-white"
                      : "bg-white text-foreground/50 hover:text-charcoal hover:bg-cream/50"
                  }`}
                >
                  <Truck className="w-4 h-4" />
                  Pedir Delivery
                </button>
              </div>

              <div className="p-6 sm:p-8">
                {/* RESERVA TAB */}
                {activeTab === "reserva" && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-charcoal mb-1">
                        Reserva tu Mesa
                      </h3>
                      <p className="text-foreground/50 text-sm mb-1">
                        Completa y tu reserva se enviará por WhatsApp para confirmación inmediata.
                      </p>
                      <div className="flex items-center gap-1.5 text-green-600 text-xs mt-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmación por WhatsApp
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-charcoal mb-1.5 block">
                          Nombre completo *
                        </label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleReservaChange}
                          placeholder="Tu nombre"
                          className="rounded-lg border-border/60 focus:border-gold"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-charcoal mb-1.5 block">
                          Teléfono *
                        </label>
                        <Input
                          name="phone"
                          value={formData.phone}
                          onChange={handleReservaChange}
                          placeholder="+56 9 xxxx xxxx"
                          className="rounded-lg border-border/60 focus:border-gold"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium text-charcoal mb-1.5 block">
                          Fecha *
                        </label>
                        <Input
                          name="date"
                          type="date"
                          value={formData.date}
                          onChange={handleReservaChange}
                          className="rounded-lg border-border/60 focus:border-gold"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-charcoal mb-1.5 block">
                          Hora
                        </label>
                        <Input
                          name="time"
                          type="time"
                          value={formData.time}
                          onChange={handleReservaChange}
                          className="rounded-lg border-border/60 focus:border-gold"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-charcoal mb-1.5 block">
                          Personas *
                        </label>
                        <Input
                          name="guests"
                          type="number"
                          min="1"
                          max="20"
                          value={formData.guests}
                          onChange={handleReservaChange}
                          placeholder="Ej: 4"
                          className="rounded-lg border-border/60 focus:border-gold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-charcoal mb-1.5 block">
                        Mensaje (opcional)
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleReservaChange}
                        placeholder="¿Alguna petición especial? Alergias, cumpleaños, etc."
                        rows={3}
                        className="rounded-lg border-border/60 focus:border-gold resize-none"
                      />
                    </div>

                    <Button
                      onClick={handleReservaSubmit}
                      className="w-full bg-terracotta hover:bg-terracotta-light text-white font-semibold rounded-full py-6 text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-terracotta/20"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Enviar Reserva por WhatsApp
                    </Button>
                  </div>
                )}

                {/* DELIVERY TAB */}
                {activeTab === "delivery" && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-charcoal mb-1">
                        Pedir por Delivery
                      </h3>
                      <p className="text-foreground/50 text-sm mb-1">
                        Escribe tu pedido y lo recibes en tu puerta. Enviamos todo por WhatsApp.
                      </p>
                      <div className="flex items-center gap-1.5 text-green-600 text-xs mt-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmación y total por WhatsApp
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-charcoal mb-1.5 block">
                          Nombre completo *
                        </label>
                        <Input
                          name="name"
                          value={deliveryForm.name}
                          onChange={handleDeliveryChange}
                          placeholder="Tu nombre"
                          className="rounded-lg border-border/60 focus:border-gold"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-charcoal mb-1.5 block">
                          Teléfono *
                        </label>
                        <Input
                          name="phone"
                          value={deliveryForm.phone}
                          onChange={handleDeliveryChange}
                          placeholder="+56 9 xxxx xxxx"
                          className="rounded-lg border-border/60 focus:border-gold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-charcoal mb-1.5 block">
                        Dirección de entrega *
                      </label>
                      <Input
                        name="address"
                        value={deliveryForm.address}
                        onChange={handleDeliveryChange}
                        placeholder="Ej: Pasaje Los Aromos 456, Villa Alemana"
                        className="rounded-lg border-border/60 focus:border-gold"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-charcoal mb-1.5 flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-gold" />
                        Tu pedido *
                      </label>
                      <Textarea
                        name="order"
                        value={deliveryForm.order}
                        onChange={handleDeliveryChange}
                        placeholder={"Ej:\n1x Ceviche Clásico\n1x Lomo Saltado\n1x Pisco Sour\n1x Chicha Morada"}
                        rows={5}
                        className="rounded-lg border-border/60 focus:border-gold resize-none"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-charcoal mb-1.5 block">
                        Comentarios (opcional)
                      </label>
                      <Textarea
                        name="comments"
                        value={deliveryForm.comments}
                        onChange={handleDeliveryChange}
                        placeholder="Alergias, sin cebolla, dirección de referencia, etc."
                        rows={2}
                        className="rounded-lg border-border/60 focus:border-gold resize-none"
                      />
                    </div>

                    <Button
                      onClick={handleDeliverySubmit}
                      className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold rounded-full py-6 text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/20"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Enviar Pedido por WhatsApp
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}