"use client";

import { motion } from "framer-motion";
import { ArrowDown, Briefcase, DollarSign, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#667eea]/20 via-transparent to-[#764ba2]/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#667eea]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#764ba2]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-card mb-8 text-sm"
        >
          <span className="flex items-center gap-1.5">
            <DollarSign className="w-4 h-4 text-[#667eea]" />
            USD 750-1,000
          </span>
          <span className="w-px h-4 bg-white/20" />
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#667eea]" />
            Híbrido
          </span>
          <span className="w-px h-4 bg-white/20" />
          <span className="flex items-center gap-1.5">
            <Briefcase className="w-4 h-4 text-[#667eea]" />
            3-4 años exp
          </span>
        </motion.div>

        {/* Título */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6"
        >
          Buscamos un{" "}
          <span className="gradient-text">Trafficker Digital</span>
          <br />
          Semi-Senior
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-10"
        >
          Únete a un equipo que usa IA de punta, gestiona clientes de múltiples
          industrias y trabaja con las plataformas publicitarias más relevantes
          del mercado.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#formulario"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold text-white bg-gradient-to-r from-[#667eea] to-[#764ba2] hover:opacity-90 transition-opacity shadow-lg shadow-[#667eea]/25"
          >
            Aplicar ahora
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
