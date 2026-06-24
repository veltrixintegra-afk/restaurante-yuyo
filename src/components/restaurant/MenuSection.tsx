"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Truck } from "lucide-react";

type Category = "entradas" | "principales" | "postres" | "bebidas";

interface Dish {
  name: string;
  description: string;
  price: string;
  tag?: string;
}

const menuData: Record<Category, { title: string; subtitle: string; dishes: Dish[] }> = {
  entradas: {
    title: "Entradas",
    subtitle: "Para abrir el apetito con los sabores del Perú",
    dishes: [
      {
        name: "Ceviche Clásico",
        description:
          "Pescado fresco corvina marinado en limón, cebolla morada, ají limo, cilantro y su leche de tigre. Servido con camote y maíz cancha.",
        price: "$9.900",
        tag: "Estrella",
      },
      {
        name: "Papa a la Huancaina",
        description:
          "Papas sancochadas bañadas en salsa de queso fresco, ají amarillo y leche, decoradas con huevo duro y aceitunas.",
        price: "$6.900",
      },
      {
        name: "Causa Limeña",
        description:
          "Puré de papa amarilla con limón, relleno de atún o pollo, mayonesa casera y aceitunas de botija.",
        price: "$7.500",
      },
      {
        name: "Tiradito de Pescado",
        description:
          "Láminas finas de pescado en salsa de ají amarillo, limón y aceite de oliva. Corte japonés, sabor peruano.",
        price: "$10.500",
        tag: "Chef",
      },
      {
        name: "Anticuchos de Corazón",
        description:
          "Brochetas de corazón de res marinadas en aji panca, acompañadas de papa dorada y salsa huancaína.",
        price: "$8.500",
      },
    ],
  },
  principales: {
    title: "Platos Principales",
    subtitle: "Los clásicos de la cocina peruana preparados con maestría",
    dishes: [
      {
        name: "Lomo Saltado",
        description:
          "Lomo de res salteado con cebolla, tomate, ají amarillo y soja. Servido con papas fritas y arroz blanco.",
        price: "$12.900",
        tag: "Favorito",
      },
      {
        name: "Ají de Gallina",
        description:
          "Gallina deshilachada en crema de ají amarillo, nueces, queso y leche. Acompañada de arroz y papa hervida.",
        price: "$11.500",
      },
      {
        name: "Arroz con Pato",
        description:
          "Pato guisado en cilantro y chicha de jora, servido sobre arroz aromatico con frijoles y zanahoria.",
        price: "$13.500",
      },
      {
        name: "Seco de Cordero",
        description:
          "Cordero estofado en chicha de jora, zapallo loche, frejol y arroz. Un plato nortño de tradición peruana.",
        price: "$14.500",
        tag: "Especial",
      },
      {
        name: "Tallarines Rojos",
        description:
          "Tallarines en salsa de ají panca, tomate y especias. Servido con lomo salteado y parmesano rallado.",
        price: "$11.900",
      },
      {
        name: "Pescado a lo Macho",
        description:
          "Filete de pescado dorado bañado en salsa de mariscos con langostinos, camarones y calamar.",
        price: "$15.500",
        tag: "Premium",
      },
    ],
  },
  postres: {
    title: "Postres",
    subtitle: "El dulce cierre perfecto para tu experiencia peruana",
    dishes: [
      {
        name: "Picarones",
        description:
          "Roscas de masa de camote y zapallo fritas, bañadas en miel de chancaca con especias.",
        price: "$5.900",
        tag: "Clásico",
      },
      {
        name: "Suspiro a la Limeña",
        description:
          "Manjar blanco de leche con merengue de portuguesa espolvoreado con canela. Suave como un suspiro.",
        price: "$6.500",
      },
      {
        name: "Tres Leches Peruana",
        description:
          "Bizcocho empapado en tres leches con cobertura de dulce de leche y frutos rojos frescos.",
        price: "$7.200",
      },
      {
        name: "Arroz con Leche",
        description:
          "Arroz cocido lentamente en leche condensada, canela y clavo de olor. Receta tradicional peruana.",
        price: "$5.500",
      },
    ],
  },
  bebidas: {
    title: "Bebidas",
    subtitle: "Cócteles peruanos y bebidas refrescantes",
    dishes: [
      {
        name: "Pisco Sour Clásico",
        description:
          "Pisco quebranta, limón de Pica, jarabe de goma y clara de huevo. El cóctel bandera del Perú.",
        price: "$7.900",
        tag: "Emblema",
      },
      {
        name: "Chilcano de Pisco",
        description:
          "Pisco, ginger ale, limón y hielo. Refrescante y con carácter peruano.",
        price: "$6.900",
      },
      {
        name: "Lucuma Sour",
        description:
          "Variante del pisco sour con pulpa de lúcuma, un fruto andino de sabor único y cremoso.",
        price: "$8.500",
        tag: "Original",
      },
      {
        name: "Chicha Morada",
        description:
          "Bebida tradicional de maíz morado hervida con piña, cáscara de naranja, canela y clavo.",
        price: "$3.500",
      },
      {
        name: "Emoliente",
        description:
          "Infusión de hierbas andinas con linaza, alfalfa, boldo y cáscara de naranja. Salúdable y reconfortante.",
        price: "$3.000",
      },
    ],
  },
};

const categories: { key: Category; label: string }[] = [
  { key: "entradas", label: "Entradas" },
  { key: "principales", label: "Principales" },
  { key: "postres", label: "Postres" },
  { key: "bebidas", label: "Bebidas" },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("entradas");
  const currentMenu = menuData[activeCategory];

  return (
    <section id="menu" className="py-20 sm:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-sm tracking-[0.3em] uppercase mb-3"
          >
            Nuestra Carta
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-6"
          >
            Menú Peruano
          </motion.h2>
          <div className="peru-divider max-w-xs mx-auto mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Una selección curada de los platos más representativos de la gastronomía peruana, 
            preparados con ingredientes auténticos y mucho cariño.
          </motion.p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-sm sm:text-base font-medium tracking-wide transition-all duration-300 ${
                activeCategory === cat.key
                  ? "bg-terracotta text-white shadow-lg shadow-terracotta/20"
                  : "bg-white text-foreground/60 hover:text-charcoal hover:shadow-md border border-border"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-10">
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-charcoal mb-2">
                {currentMenu.title}
              </h3>
              <p className="text-foreground/50 text-sm">{currentMenu.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 lg:gap-6 max-w-5xl mx-auto">
              {currentMenu.dishes.map((dish, i) => (
                <motion.div
                  key={dish.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 group border border-transparent hover:border-gold/20"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-[family-name:var(--font-playfair)] text-base sm:text-lg font-bold text-charcoal group-hover:text-terracotta transition-colors">
                          {dish.name}
                        </h4>
                        {dish.tag && (
                          <Badge className="bg-gold/15 text-gold border-gold/30 text-[10px] px-2 py-0">
                            {dish.tag}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <span className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl font-bold text-terracotta whitespace-nowrap">
                      {dish.price}
                    </span>
                  </div>
                  <p className="text-foreground/55 text-sm leading-relaxed">
                    {dish.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Delivery CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="https://wa.me/56912345678?text=Hola!%20Quisiera%20hacer%20un%20pedido%20para%20delivery%20%E2%80%BC%EF%B8%8F"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold rounded-full px-7 py-5 text-base shadow-lg shadow-green-500/20 hover:scale-105 transition-all duration-300">
              <Truck className="w-5 h-5 mr-2" />
              Pedir por Delivery
            </Button>
          </a>
          <a
            href="#contacto"
          >
            <Button variant="outline" className="border-terracotta/30 text-terracotta hover:bg-terracotta hover:text-white rounded-full px-7 py-5 text-base transition-all duration-300">
              <MessageCircle className="w-5 h-5 mr-2" />
              Reservar Mesa
            </Button>
          </a>
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-foreground/40 text-xs mt-8 tracking-wide"
        >
          * Los precios son referenciales. Consulte disponibilidad y precios actualizados en el local.
        </motion.p>
      </div>
    </section>
  );
}