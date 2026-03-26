"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const requirements = [
  { text: "3-4 años de experiencia en marketing digital", stars: 1 },
  { text: "Meta Ads nivel intermedio/avanzado", stars: 1 },
  { text: "Google Ads nivel intermedio/avanzado", stars: 1 },
  { text: "Uso avanzado de Claude e IA en el trabajo diario", stars: 3 },
  { text: "Excelente comunicación con clientes", stars: 3 },
  { text: "Capacidad analítica y orientación a resultados", stars: 1 },
  { text: "Experiencia con GA4, Looker Studio o similares", stars: 1 },
  { text: "Rápida incorporación y adaptabilidad", stars: 1 },
];

export default function Requirements() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent via-[#667eea]/5 to-transparent">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Lo que <span className="gradient-text">buscamos</span>
          </h2>
          <p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
            Los requisitos clave para esta posición. Las estrellas indican
            prioridad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requirements.map((req, index) => (
            <motion.div
              key={req.text}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`glass-card p-4 flex items-start gap-3 ${
                req.stars >= 3
                  ? "border-[#667eea]/30 bg-[#667eea]/5"
                  : ""
              }`}
            >
              <Check className="w-5 h-5 text-[#667eea] mt-0.5 shrink-0" />
              <div className="flex-1">
                <p className="text-sm sm:text-base">{req.text}</p>
              </div>
              <div className="flex gap-0.5 shrink-0">
                {Array.from({ length: req.stars }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
