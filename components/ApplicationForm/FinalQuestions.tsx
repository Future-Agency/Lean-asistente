"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { FormData } from "@/lib/formSchema";
import { Heart, Link, MessageCircle } from "lucide-react";

interface Props {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

export default function FinalQuestions({ register, errors }: Props) {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold gradient-text">
        Preguntas Finales
      </h3>

      {/* Interés en la posición */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <Heart className="w-4 h-4 text-[#667eea]" />
          ¿Por qué te interesa esta posición? *
        </label>
        <textarea
          {...register("interesPosicion")}
          className={`form-input min-h-[120px] resize-y ${
            errors.interesPosicion ? "error" : ""
          }`}
          placeholder="Cuéntanos qué te motiva a aplicar a esta posición y qué puedes aportar al equipo. (mínimo 50 caracteres)"
          aria-label="Interés en la posición"
        />
        {errors.interesPosicion && (
          <p className="text-red-400 text-xs mt-1">
            {errors.interesPosicion.message}
          </p>
        )}
      </div>

      {/* Comentarios adicionales */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <MessageCircle className="w-4 h-4 text-[#667eea]" />
          Comentarios adicionales (opcional)
        </label>
        <textarea
          {...register("comentariosAdicionales")}
          className="form-input min-h-[80px] resize-y"
          placeholder="¿Algo más que quieras compartir?"
          aria-label="Comentarios adicionales"
        />
      </div>

      {/* Portfolio */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <Link className="w-4 h-4 text-[#667eea]" />
          Portfolio o casos de estudio (URL, opcional)
        </label>
        <input
          {...register("portfolio")}
          className={`form-input ${errors.portfolio ? "error" : ""}`}
          placeholder="https://tu-portfolio.com"
          aria-label="Portfolio"
        />
        {errors.portfolio && (
          <p className="text-red-400 text-xs mt-1">
            {errors.portfolio.message}
          </p>
        )}
      </div>
    </div>
  );
}
