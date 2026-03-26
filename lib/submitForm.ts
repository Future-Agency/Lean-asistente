import { FormData } from "./formSchema";

const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "";

export async function submitForm(data: FormData): Promise<{ ok: boolean; message: string }> {
  if (!GOOGLE_SCRIPT_URL) {
    console.warn("NEXT_PUBLIC_GOOGLE_SCRIPT_URL no está configurada");
    // Simulamos éxito en desarrollo
    return {
      ok: true,
      message: "Formulario recibido (modo demo — Google Sheets no conectado)",
    };
  }

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toISOString(),
        otrasPlataformas: data.otrasPlataformas?.join(", ") || "",
        herramientasIA: data.herramientasIA?.join(", ") || "",
        formaComunicacion: data.formaComunicacion?.join(", ") || "",
        herramientasAnalytics: data.herramientasAnalytics?.join(", ") || "",
        industrias: data.industrias?.join(", ") || "",
        tipoTrabajo: data.tipoTrabajo?.join(", ") || "",
      }),
    });

    // no-cors siempre devuelve opaque response, asumimos éxito
    return { ok: true, message: "¡Aplicación enviada con éxito!" };
  } catch (error) {
    console.error("Error al enviar formulario:", error);
    return { ok: false, message: "Error al enviar. Intenta de nuevo." };
  }
}
