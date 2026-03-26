"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { FormData } from "@/lib/formSchema";
import { MessageSquare } from "lucide-react";

interface Props {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

const clientExpLevels = [
  { value: "No", label: "Sin experiencia" },
  { value: "Ocasional", label: "Ocasional" },
  { value: "Regular", label: "Regular" },
  { value: "Principal", label: "Rol principal" },
];

const communicationMethods = [
  "Dashboards en vivo",
  "Reportes PDF",
  "Videollamadas",
  "Emails detallados",
  "Mensajería (Slack/WhatsApp)",
];

const clientQuantities = ["1-3", "4-6", "7-10", "10+"];

export default function ClientCommunication({ register, errors }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageSquare className="w-6 h-6 text-[#667eea]" />
        <h3 className="text-xl font-semibold gradient-text">
          Comunicación con Clientes
        </h3>
      </div>

      <div className="glass-card p-4 border-[#667eea]/30 bg-[#667eea]/5">
        <p className="text-sm text-yellow-400 font-medium mb-1">
          SECCIÓN CRÍTICA
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          La comunicación directa con clientes es prioridad máxima en esta posición.
        </p>
      </div>

      {/* Experiencia con clientes */}
      <div>
        <label className="text-sm font-medium mb-3 block">
          ¿Cuál es tu nivel de experiencia comunicándote con clientes? *
        </label>
        <div className="grid grid-cols-2 gap-3">
          {clientExpLevels.map((level) => (
            <label
              key={level.value}
              className="flex items-center gap-2 cursor-pointer text-sm glass-card p-3"
            >
              <input
                {...register("experienciaClientes")}
                type="radio"
                value={level.value}
                className="form-radio"
              />
              {level.label}
            </label>
          ))}
        </div>
        {errors.experienciaClientes && (
          <p className="text-red-400 text-xs mt-1">
            {errors.experienciaClientes.message}
          </p>
        )}
      </div>

      {/* Situación difícil */}
      <div>
        <label className="text-sm font-medium mb-1.5 block">
          Describe una situación difícil con un cliente y cómo la resolviste *
        </label>
        <textarea
          {...register("situacionCliente")}
          className={`form-input min-h-[120px] resize-y ${
            errors.situacionCliente ? "error" : ""
          }`}
          placeholder="Cuéntanos sobre una situación desafiante con un cliente: qué pasó, cómo lo manejaste y cuál fue el resultado. (mínimo 50 caracteres)"
          aria-label="Situación difícil con cliente"
        />
        {errors.situacionCliente && (
          <p className="text-red-400 text-xs mt-1">
            {errors.situacionCliente.message}
          </p>
        )}
      </div>

      {/* Forma de comunicar resultados */}
      <div>
        <label className="text-sm font-medium mb-3 block">
          ¿Cómo comunicas resultados a tus clientes?
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {communicationMethods.map((method) => (
            <label
              key={method}
              className="flex items-center gap-2 cursor-pointer text-sm"
            >
              <input
                {...register("formaComunicacion")}
                type="checkbox"
                value={method}
                className="form-checkbox"
              />
              {method}
            </label>
          ))}
        </div>
      </div>

      {/* Cantidad de clientes */}
      <div>
        <label className="text-sm font-medium mb-1.5 block">
          ¿Cuántos clientes has gestionado simultáneamente?
        </label>
        <select
          {...register("cantidadClientes")}
          className="form-input"
          aria-label="Cantidad de clientes"
        >
          <option value="">Selecciona...</option>
          {clientQuantities.map((q) => (
            <option key={q} value={q}>
              {q} clientes
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
