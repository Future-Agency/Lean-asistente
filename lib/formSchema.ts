import { z } from "zod";

export const formSchema = z.object({
  // Información Personal
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  email: z.string().email("Ingresa un email válido"),
  telefono: z.string().min(8, "Ingresa un teléfono válido"),
  linkedin: z
    .string()
    .url("Ingresa una URL válida")
    .refine(
      (val) => val.includes("linkedin.com"),
      "Debe ser una URL de LinkedIn"
    ),
  ciudad: z.string().min(2, "Ingresa tu ciudad"),

  // Experiencia Técnica
  anosExperiencia: z.string().min(1, "Selecciona tus años de experiencia"),
  metaAdsNivel: z.string().min(1, "Selecciona tu nivel en Meta Ads"),
  presupuestoMeta: z.string().optional(),
  googleAdsNivel: z.string().min(1, "Selecciona tu nivel en Google Ads"),
  presupuestoGoogle: z.string().optional(),
  otrasPlataformas: z.array(z.string()).optional(),

  // Uso de IA
  usoIA: z.string().min(1, "Selecciona tu nivel de uso de IA"),
  descripcionUsoIA: z
    .string()
    .min(50, "Describe con al menos 50 caracteres cómo usas IA"),
  herramientasIA: z.array(z.string()).optional(),

  // Comunicación con Clientes
  experienciaClientes: z
    .string()
    .min(1, "Selecciona tu experiencia con clientes"),
  situacionCliente: z
    .string()
    .min(50, "Describe con al menos 50 caracteres una situación difícil"),
  formaComunicacion: z.array(z.string()).optional(),
  cantidadClientes: z.string().optional(),

  // Capacidades Analíticas
  herramientasAnalytics: z
    .array(z.string())
    .min(1, "Selecciona al menos 1 herramienta"),
  kpiFavorito: z
    .string()
    .min(50, "Describe con al menos 50 caracteres tu KPI favorito"),
  casoExito: z.string().optional(),

  // Experiencia por Industria
  industrias: z.array(z.string()).optional(),
  tipoTrabajo: z.array(z.string()).optional(),

  // Disponibilidad
  disponibilidad: z.string().min(1, "Selecciona tu disponibilidad"),
  pretensionSalarial: z
    .string()
    .regex(/^\d+$/, "Solo números (USD mensuales)"),
  disponibilidadHibrida: z
    .string()
    .min(1, "Selecciona tu disponibilidad híbrida"),

  // Preguntas Finales
  interesPosicion: z
    .string()
    .min(50, "Describe con al menos 50 caracteres tu interés"),
  comentariosAdicionales: z.string().optional(),
  portfolio: z.union([z.string().url("Ingresa una URL válida"), z.literal("")]).optional(),
});

export type FormData = z.infer<typeof formSchema>;

// Campos totales requeridos para calcular progreso
export const TOTAL_REQUIRED_FIELDS = 18;

export const FORM_STEPS = [
  { id: "personal", label: "Datos personales", fields: ["nombre", "email", "telefono", "linkedin", "ciudad"] },
  { id: "tecnica", label: "Experiencia técnica", fields: ["anosExperiencia", "metaAdsNivel", "presupuestoMeta", "googleAdsNivel", "presupuestoGoogle", "otrasPlataformas"] },
  { id: "ia", label: "Uso de IA", fields: ["usoIA", "descripcionUsoIA", "herramientasIA"] },
  { id: "clientes", label: "Comunicación", fields: ["experienciaClientes", "situacionCliente", "formaComunicacion", "cantidadClientes"] },
  { id: "analytics", label: "Analytics", fields: ["herramientasAnalytics", "kpiFavorito", "casoExito"] },
  { id: "industria", label: "Industria", fields: ["industrias", "tipoTrabajo"] },
  { id: "disponibilidad", label: "Disponibilidad", fields: ["disponibilidad", "pretensionSalarial", "disponibilidadHibrida"] },
  { id: "final", label: "Preguntas finales", fields: ["interesPosicion", "comentariosAdicionales", "portfolio"] },
] as const;
