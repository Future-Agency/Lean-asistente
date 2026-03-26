"use client";

import { motion } from "framer-motion";
import { Laptop, DollarSign, Bot, Globe } from "lucide-react";

const benefits = [
  {
    icon: Laptop,
    title: "Trabajo híbrido flexible",
    description:
      "Combina lo mejor del trabajo remoto con la colaboración presencial. Tu productividad, tu espacio.",
  },
  {
    icon: DollarSign,
    title: "Salario competitivo en USD",
    description:
      "USD 750-1,000 mensuales con posibilidad de crecimiento según desempeño y resultados.",
  },
  {
    icon: Bot,
    title: "Tecnología de punta (IA)",
    description:
      "Trabajamos con Claude y las herramientas de IA más avanzadas para optimizar cada campaña.",
  },
  {
    icon: Globe,
    title: "Clientes de múltiples industrias",
    description:
      "E-commerce, B2B, SaaS, educación, tecnología... diversifica tu experiencia y portafolio.",
  },
];

export default function Benefits() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            ¿Por qué trabajar{" "}
            <span className="gradient-text">con nosotros</span>?
          </h2>
          <p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
            Ofrecemos un entorno donde la innovación y el crecimiento
            profesional van de la mano.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#667eea]/20 to-[#764ba2]/20 flex items-center justify-center">
                <benefit.icon className="w-7 h-7 text-[#667eea]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
              <p className="text-sm text-[var(--text-muted)]">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
