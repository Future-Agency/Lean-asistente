"use client";

import { motion } from "framer-motion";
import { FileText, Users, ClipboardCheck, Trophy } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Formulario de pre-selección",
    description: "Completa el formulario con tus datos y experiencia.",
    step: "01",
  },
  {
    icon: Users,
    title: "Entrevista técnica",
    description: "Conversación sobre tu experiencia y conocimientos.",
    step: "02",
  },
  {
    icon: ClipboardCheck,
    title: "Caso práctico",
    description: "Evaluación con un caso real de campaña publicitaria.",
    step: "03",
  },
  {
    icon: Trophy,
    title: "Decisión final",
    description: "Selección del candidato y propuesta formal.",
    step: "04",
  },
];

export default function Process() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            El proceso de{" "}
            <span className="gradient-text">selección</span>
          </h2>
          <p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
            Transparente y directo. Así es nuestro proceso.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#667eea]/30 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="glass-card p-6 text-center relative"
              >
                <div className="text-xs font-bold text-[#667eea] mb-3 tracking-widest">
                  PASO {step.step}
                </div>
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
