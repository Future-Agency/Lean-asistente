"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { FormData } from "@/lib/formSchema";
import { User, Mail, Phone, ExternalLink, MapPin } from "lucide-react";

interface Props {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

export default function PersonalInfo({ register, errors }: Props) {
  return (
    <div className="space-y-5">
      <h3 className="text-xl font-semibold gradient-text">Datos Personales</h3>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <User className="w-4 h-4 text-[#667eea]" />
          Nombre completo *
        </label>
        <input
          {...register("nombre")}
          className={`form-input ${errors.nombre ? "error" : ""}`}
          placeholder="Tu nombre completo"
          aria-label="Nombre completo"
        />
        {errors.nombre && (
          <p className="text-red-400 text-xs mt-1">{errors.nombre.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <Mail className="w-4 h-4 text-[#667eea]" />
          Email *
        </label>
        <input
          {...register("email")}
          type="email"
          className={`form-input ${errors.email ? "error" : ""}`}
          placeholder="tu@email.com"
          aria-label="Email"
        />
        {errors.email && (
          <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <Phone className="w-4 h-4 text-[#667eea]" />
          Teléfono / WhatsApp *
        </label>
        <input
          {...register("telefono")}
          className={`form-input ${errors.telefono ? "error" : ""}`}
          placeholder="+54 11 1234-5678"
          aria-label="Teléfono"
        />
        {errors.telefono && (
          <p className="text-red-400 text-xs mt-1">{errors.telefono.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <ExternalLink className="w-4 h-4 text-[#667eea]" />
          LinkedIn *
        </label>
        <input
          {...register("linkedin")}
          className={`form-input ${errors.linkedin ? "error" : ""}`}
          placeholder="https://linkedin.com/in/tu-perfil"
          aria-label="LinkedIn"
        />
        {errors.linkedin && (
          <p className="text-red-400 text-xs mt-1">{errors.linkedin.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
          <MapPin className="w-4 h-4 text-[#667eea]" />
          Ciudad *
        </label>
        <input
          {...register("ciudad")}
          className={`form-input ${errors.ciudad ? "error" : ""}`}
          placeholder="Ej: Buenos Aires, Argentina"
          aria-label="Ciudad"
        />
        {errors.ciudad && (
          <p className="text-red-400 text-xs mt-1">{errors.ciudad.message}</p>
        )}
      </div>
    </div>
  );
}
