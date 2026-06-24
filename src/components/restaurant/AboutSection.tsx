"use client";

import { motion } from "framer-motion";
import { Leaf, Heart, Flame } from "lucide-react";

export default function AboutSection() {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-forest" />,
      title: "Ingredientes Frescos",
      description:
        "Seleccionamos diariamente los ingredientes más frescos, priorizando productos locales y especias importadas directamente del Perú para garantizar la autenticidad de cada plato.",
    },
    {
      icon: <Heart className="w-8 h-8 text-terracotta" />,
      title: "Recetas de Familia",
      description:
        "Nuestras recetas han sido transmitidas por generaciones, combinando técnicas tradicionales peruanas con un toque contemporáneo que honra nuestras raíces culinarias.",
    },
    {
      icon: <Flame className="w-8 h-8 text-gold" />,
      title: "Cocina con Alma",
      description:
        "Cada plato que sale de nuestra cocina es preparado con pasión y dedicación. Nuestro equipo de chefs peruanos se enorgullece de llevar la gastronomía peruana a Chile.",
    },
  ];

  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-sm tracking-[0.3em] uppercase mb-3"
          >
            Nuestra Historia
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-6"
          >
            Sobre Yuyo
          </motion.h2>
          <div className="peru-divider max-w-xs mx-auto mb-8" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed"
          >
            &ldquo;Yuyo&rdquo; significa hierba en quechua, un homenaje a las hierbas aromáticas 
            y los sabores de la tierra que son la esencia de la cocina peruana. Nacimos en Villa Alemana 
            con la misión de traer los sabores auténticos del Perú a cada mesa, creando un espacio 
            donde la tradición se encuentra con la calidez chilena.
          </motion.p>
        </div>

        {/* Image and text grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
                alt="Interior del Restaurante Yuyo"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold/40 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold/10 rounded-2xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-charcoal">
              Una puerta a los sabores del Perú
            </h3>
            <p className="text-foreground/70 leading-relaxed">
              En Yuyo, cada plato cuenta una historia. Desde el ceviche más fresco hasta el lomo 
              saltado más jugoso, nuestra carta es un viaje por las regiones culinarias del Perú. 
              La costa, la sierra y la selva se unen en un menú que celebra la diversidad y riqueza 
              de una de las cocinas más reconocidas del mundo.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              Ubicados en el corazón de Villa Alemana, hemos creado un ambiente acogedor donde 
              familias, amigos y parejas pueden disfrutar de una experiencia gastronómica completa, 
              acompañada de pisco sour artesanal y la mejor música peruana en vivo los fines de semana.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="text-center">
                <span className="block font-[family-name:var(--font-playfair)] text-3xl font-bold text-terracotta">8+</span>
                <span className="text-sm text-foreground/50">Años</span>
              </div>
              <span className="h-10 w-px bg-border" />
              <div className="text-center">
                <span className="block font-[family-name:var(--font-playfair)] text-3xl font-bold text-gold">25+</span>
                <span className="text-sm text-foreground/50">Platos</span>
              </div>
              <span className="h-10 w-px bg-border" />
              <div className="text-center">
                <span className="block font-[family-name:var(--font-playfair)] text-3xl font-bold text-forest">4.8</span>
                <span className="text-sm text-foreground/50">Rating</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-500 group text-center"
            >
              <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h4 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-charcoal mb-3">
                {feature.title}
              </h4>
              <p className="text-foreground/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}