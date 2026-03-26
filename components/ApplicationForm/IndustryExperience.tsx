"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { FormData } from "@/lib/formSchema";
import { Building2 } from "lucide-react";

interface Props {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

const industries = [
  "E-commerce",
  "B2B / SaaS",
  "Educación",
  "Salud",
  "Finanzas",
  "Turismo",
  "Real Estate",
  "Tecnología",
  "Otras",
];

const workTypes = ["Agencia", "In-house", "Freelance"];

export default function IndustryExperience({ register, errors }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Building2 className="w-6 h-6 text-[#667eea]" />
        <h3 className="text-xl font-semibold gradient-text">
          Experiencia por Industria
        </h3>
      </div>

      {/* Industrias */}
      <div>
        <label className="text-sm font-medium mb-3 block">
          Industrias en las que has trabajado
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {industries.map((industry) => (
            <label
              key={industry}
              className="flex items-center gap-2 cursor-pointer text-sm"
            >
              <input
                {...register("industrias")}
                type="checkbox"
                value={industry}
                className="form-checkbox"
              />
              {industry}
            </label>
          ))}
        </div>
      </div>

      {/* Tipo de trabajo */}
      <div>
        <label className="text-sm font-medium mb-3 block">
          Tipo de trabajo que has realizado
        </label>
        <div className="grid grid-cols-3 gap-3">
          {workTypes.map((type) => (
            <label
              key={type}
              className="flex items-center gap-2 cursor-pointer text-sm glass-card p-3 justify-center"
            >
              <input
                {...register("tipoTrabajo")}
                type="checkbox"
                value={type}
                className="form-checkbox"
              />
              {type}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
