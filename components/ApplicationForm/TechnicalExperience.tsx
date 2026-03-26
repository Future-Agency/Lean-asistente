"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { FormData } from "@/lib/formSchema";

interface Props {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

const experienceOptions = ["Menos de 1 año", "1-2 años", "3-4 años", "5-6 años", "6+ años"];
const levelOptions = ["Sin experiencia", "Básico", "Intermedio", "Avanzado"];
const platformOptions = ["TikTok Ads", "LinkedIn Ads", "Twitter/X Ads", "Pinterest Ads", "Programática"];

export default function TechnicalExperience({ register, errors }: Props) {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold gradient-text">
        Experiencia Técnica
      </h3>

      {/* Años de experiencia */}
      <div>
        <label className="text-sm font-medium mb-1.5 block">
          Años de experiencia en marketing digital *
        </label>
        <select
          {...register("anosExperiencia")}
          className={`form-input ${errors.anosExperiencia ? "error" : ""}`}
          aria-label="Años de experiencia"
        >
          <option value="">Selecciona...</option>
          {experienceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.anosExperiencia && (
          <p className="text-red-400 text-xs mt-1">{errors.anosExperiencia.message}</p>
        )}
      </div>

      {/* Meta Ads */}
      <div className="glass-card p-4 border-[#667eea]/20">
        <label className="text-sm font-medium mb-3 block">
          Nivel en Meta Ads (Facebook/Instagram) * <span className="text-yellow-500">CRÍTICO</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {levelOptions.map((level) => (
            <label
              key={`meta-${level}`}
              className="flex items-center gap-2 cursor-pointer text-sm"
            >
              <input
                {...register("metaAdsNivel")}
                type="radio"
                value={level}
                className="form-radio"
              />
              {level}
            </label>
          ))}
        </div>
        {errors.metaAdsNivel && (
          <p className="text-red-400 text-xs mt-2">{errors.metaAdsNivel.message}</p>
        )}

        <div className="mt-3">
          <label className="text-sm text-[var(--text-muted)] mb-1 block">
            Presupuesto máximo gestionado en Meta Ads (USD)
          </label>
          <input
            {...register("presupuestoMeta")}
            className="form-input"
            placeholder="Ej: 50,000"
            aria-label="Presupuesto Meta Ads"
          />
        </div>
      </div>

      {/* Google Ads */}
      <div className="glass-card p-4 border-[#667eea]/20">
        <label className="text-sm font-medium mb-3 block">
          Nivel en Google Ads * <span className="text-yellow-500">CRÍTICO</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {levelOptions.map((level) => (
            <label
              key={`google-${level}`}
              className="flex items-center gap-2 cursor-pointer text-sm"
            >
              <input
                {...register("googleAdsNivel")}
                type="radio"
                value={level}
                className="form-radio"
              />
              {level}
            </label>
          ))}
        </div>
        {errors.googleAdsNivel && (
          <p className="text-red-400 text-xs mt-2">{errors.googleAdsNivel.message}</p>
        )}

        <div className="mt-3">
          <label className="text-sm text-[var(--text-muted)] mb-1 block">
            Presupuesto máximo gestionado en Google Ads (USD)
          </label>
          <input
            {...register("presupuestoGoogle")}
            className="form-input"
            placeholder="Ej: 30,000"
            aria-label="Presupuesto Google Ads"
          />
        </div>
      </div>

      {/* Otras plataformas */}
      <div>
        <label className="text-sm font-medium mb-3 block">
          Otras plataformas publicitarias
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {platformOptions.map((platform) => (
            <label
              key={platform}
              className="flex items-center gap-2 cursor-pointer text-sm"
            >
              <input
                {...register("otrasPlataformas")}
                type="checkbox"
                value={platform}
                className="form-checkbox"
              />
              {platform}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
