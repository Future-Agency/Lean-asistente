"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { FormData } from "@/lib/formSchema";
import { Bot } from "lucide-react";

interface Props {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

const iaLevels = [
  { value: "No", label: "No uso IA" },
  { value: "Ocasional", label: "Ocasionalmente" },
  { value: "Regular", label: "Regularmente" },
  { value: "Avanzado", label: "Uso avanzado" },
];

const iaTools = ["Claude", "ChatGPT", "Gemini", "Midjourney", "Copilot", "Otras"];

export default function AIUsage({ register, errors }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Bot className="w-6 h-6 text-[#667eea]" />
        <h3 className="text-xl font-semibold gradient-text">
          Uso de Inteligencia Artificial
        </h3>
      </div>

      <div className="glass-card p-4 border-[#667eea]/30 bg-[#667eea]/5">
        <p className="text-sm text-yellow-400 font-medium mb-1">
          SECCIÓN CRÍTICA
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          El uso de IA es fundamental para esta posición. Buscamos personas que
          integren activamente herramientas de IA en su flujo de trabajo.
        </p>
      </div>

      {/* Nivel de uso */}
      <div>
        <label className="text-sm font-medium mb-3 block">
          ¿Usas IA en tu trabajo diario? *
        </label>
        <div className="grid grid-cols-2 gap-3">
          {iaLevels.map((level) => (
            <label
              key={level.value}
              className="flex items-center gap-2 cursor-pointer text-sm glass-card p-3"
            >
              <input
                {...register("usoIA")}
                type="radio"
                value={level.value}
                className="form-radio"
              />
              {level.label}
            </label>
          ))}
        </div>
        {errors.usoIA && (
          <p className="text-red-400 text-xs mt-1">{errors.usoIA.message}</p>
        )}
      </div>

      {/* Descripción */}
      <div>
        <label className="text-sm font-medium mb-1.5 block">
          Describe cómo usas IA en tu trabajo *
        </label>
        <textarea
          {...register("descripcionUsoIA")}
          className={`form-input min-h-[120px] resize-y ${
            errors.descripcionUsoIA ? "error" : ""
          }`}
          placeholder="Cuéntanos cómo integras herramientas de IA en tu flujo de trabajo diario, qué tareas automatizas, cómo te ayuda a optimizar campañas, etc. (mínimo 50 caracteres)"
          aria-label="Descripción uso de IA"
        />
        {errors.descripcionUsoIA && (
          <p className="text-red-400 text-xs mt-1">
            {errors.descripcionUsoIA.message}
          </p>
        )}
      </div>

      {/* Herramientas */}
      <div>
        <label className="text-sm font-medium mb-3 block">
          Herramientas de IA que utilizas
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {iaTools.map((tool) => (
            <label
              key={tool}
              className="flex items-center gap-2 cursor-pointer text-sm"
            >
              <input
                {...register("herramientasIA")}
                type="checkbox"
                value={tool}
                className="form-checkbox"
              />
              {tool}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
