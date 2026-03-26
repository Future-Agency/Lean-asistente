"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { FormData } from "@/lib/formSchema";
import { BarChart3 } from "lucide-react";

interface Props {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

const analyticsTools = [
  "Google Analytics 4",
  "Looker Studio",
  "Meta Pixel",
  "Google Tag Manager",
  "Excel/Google Sheets",
  "BigQuery",
];

export default function Analytics({ register, errors }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-[#667eea]" />
        <h3 className="text-xl font-semibold gradient-text">
          Capacidades Analíticas
        </h3>
      </div>

      {/* Herramientas */}
      <div>
        <label className="text-sm font-medium mb-3 block">
          Herramientas de analytics que dominas *
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {analyticsTools.map((tool) => (
            <label
              key={tool}
              className="flex items-center gap-2 cursor-pointer text-sm"
            >
              <input
                {...register("herramientasAnalytics")}
                type="checkbox"
                value={tool}
                className="form-checkbox"
              />
              {tool}
            </label>
          ))}
        </div>
        {errors.herramientasAnalytics && (
          <p className="text-red-400 text-xs mt-1">
            {errors.herramientasAnalytics.message}
          </p>
        )}
      </div>

      {/* KPI favorito */}
      <div>
        <label className="text-sm font-medium mb-1.5 block">
          ¿Cuál es tu KPI favorito y por qué? *
        </label>
        <textarea
          {...register("kpiFavorito")}
          className={`form-input min-h-[100px] resize-y ${
            errors.kpiFavorito ? "error" : ""
          }`}
          placeholder="Cuéntanos cuál es la métrica que más te gusta seguir (ROAS, CPA, CTR, etc.) y por qué es importante para ti. (mínimo 50 caracteres)"
          aria-label="KPI favorito"
        />
        {errors.kpiFavorito && (
          <p className="text-red-400 text-xs mt-1">
            {errors.kpiFavorito.message}
          </p>
        )}
      </div>

      {/* Caso de éxito */}
      <div>
        <label className="text-sm font-medium mb-1.5 block">
          Comparte un caso de éxito (opcional)
        </label>
        <textarea
          {...register("casoExito")}
          className="form-input min-h-[100px] resize-y"
          placeholder="Describe brevemente una campaña exitosa: objetivo, estrategia, resultados obtenidos."
          aria-label="Caso de éxito"
        />
      </div>
    </div>
  );
}
