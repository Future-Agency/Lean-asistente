"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { FormData } from "@/lib/formSchema";
import { Clock, DollarSign, Home } from "lucide-react";

interface Props {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

const startOptions = [
  "Inmediato",
  "1 semana",
  "2 semanas",
  "1 mes",
  "Más de 1 mes",
];

const hybridOptions = [
  { value: "Sí", label: "Sí, sin problema" },
  { value: "No", label: "No, solo remoto" },
  { value: "Negociable", label: "Negociable" },
];

export default function Availability({ register, errors }: Props) {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold gradient-text">Disponibilidad</h3>

      {/* Cuándo puedes empezar */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <Clock className="w-4 h-4 text-[#667eea]" />
          ¿Cuándo puedes empezar? *
        </label>
        <select
          {...register("disponibilidad")}
          className={`form-input ${errors.disponibilidad ? "error" : ""}`}
          aria-label="Disponibilidad para empezar"
        >
          <option value="">Selecciona...</option>
          {startOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.disponibilidad && (
          <p className="text-red-400 text-xs mt-1">
            {errors.disponibilidad.message}
          </p>
        )}
      </div>

      {/* Pretensión salarial */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <DollarSign className="w-4 h-4 text-[#667eea]" />
          Pretensión salarial mensual (USD) *
        </label>
        <input
          {...register("pretensionSalarial")}
          className={`form-input ${errors.pretensionSalarial ? "error" : ""}`}
          placeholder="Ej: 850"
          aria-label="Pretensión salarial"
        />
        {errors.pretensionSalarial && (
          <p className="text-red-400 text-xs mt-1">
            {errors.pretensionSalarial.message}
          </p>
        )}
        <p className="text-xs text-[var(--text-muted)] mt-1">
          Rango de la posición: USD 750-1,000
        </p>
      </div>

      {/* Disponibilidad híbrida */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-3">
          <Home className="w-4 h-4 text-[#667eea]" />
          ¿Tienes disponibilidad para trabajo híbrido? *
        </label>
        <div className="grid grid-cols-3 gap-3">
          {hybridOptions.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 cursor-pointer text-sm glass-card p-3 justify-center text-center"
            >
              <input
                {...register("disponibilidadHibrida")}
                type="radio"
                value={opt.value}
                className="form-radio"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.disponibilidadHibrida && (
          <p className="text-red-400 text-xs mt-1">
            {errors.disponibilidadHibrida.message}
          </p>
        )}
      </div>
    </div>
  );
}
