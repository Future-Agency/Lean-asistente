"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { formSchema, FormData, FORM_STEPS } from "@/lib/formSchema";
import { submitForm } from "@/lib/submitForm";
import PersonalInfo from "./PersonalInfo";
import TechnicalExperience from "./TechnicalExperience";
import AIUsage from "./AIUsage";
import ClientCommunication from "./ClientCommunication";
import Analytics from "./Analytics";
import IndustryExperience from "./IndustryExperience";
import Availability from "./Availability";
import FinalQuestions from "./FinalQuestions";
import {
  ChevronLeft,
  ChevronRight,
  Send,
  Loader2,
  CheckCircle2,
  Clock,
} from "lucide-react";

const STORAGE_KEY = "trafficker-form-draft";

export default function ApplicationForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  const watchedValues = watch();

  // Auto-save to localStorage
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isSuccess) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(watchedValues));
        } catch {
          // localStorage not available
        }
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [watchedValues, isSuccess]);

  // Load saved data on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        reset(data);
      }
    } catch {
      // localStorage not available
    }
  }, [reset]);

  // Calculate progress
  const calculateProgress = useCallback(() => {
    const requiredFields = [
      "nombre", "email", "telefono", "linkedin", "ciudad",
      "anosExperiencia", "metaAdsNivel", "googleAdsNivel",
      "usoIA", "descripcionUsoIA",
      "experienciaClientes", "situacionCliente",
      "herramientasAnalytics", "kpiFavorito",
      "disponibilidad", "pretensionSalarial", "disponibilidadHibrida",
      "interesPosicion",
    ] as const;

    let filled = 0;
    for (const field of requiredFields) {
      const value = watchedValues[field];
      if (Array.isArray(value) ? value.length > 0 : value && String(value).length > 0) {
        filled++;
      }
    }
    return Math.round((filled / requiredFields.length) * 100);
  }, [watchedValues]);

  const progress = calculateProgress();

  // Estimated time
  const estimatedMinutes = Math.max(1, Math.round(((100 - progress) / 100) * 15));

  const stepComponents = [
    <PersonalInfo key="personal" register={register} errors={errors} />,
    <TechnicalExperience key="tech" register={register} errors={errors} />,
    <AIUsage key="ia" register={register} errors={errors} />,
    <ClientCommunication key="clients" register={register} errors={errors} />,
    <Analytics key="analytics" register={register} errors={errors} />,
    <IndustryExperience key="industry" register={register} errors={errors} />,
    <Availability key="availability" register={register} errors={errors} />,
    <FinalQuestions key="final" register={register} errors={errors} />,
  ];

  const handleNext = async () => {
    const stepFields = FORM_STEPS[currentStep].fields;
    const isValid = await trigger(stepFields as unknown as (keyof FormData)[]);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, FORM_STEPS.length - 1));
      window.scrollTo({ top: document.getElementById("formulario")?.offsetTop ?? 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: document.getElementById("formulario")?.offsetTop ?? 0, behavior: "smooth" });
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const result = await submitForm(data);
      if (result.ok) {
        setIsSuccess(true);
        setSubmitMessage(result.message);
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
          colors: ["#667eea", "#764ba2", "#22c55e"],
        });
      } else {
        setSubmitMessage(result.message);
      }
    } catch {
      setSubmitMessage("Error inesperado. Intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="formulario" className="py-24 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center glass-card p-12"
        >
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">
            ¡Aplicación enviada!
          </h2>
          <p className="text-[var(--text-muted)] text-lg mb-2">
            {submitMessage}
          </p>
          <p className="text-[var(--text-muted)]">
            Revisaremos tu perfil y te contactaremos pronto. Gracias por tu
            interés.
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="formulario" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Formulario de{" "}
            <span className="gradient-text">pre-selección</span>
          </h2>
          <p className="text-[var(--text-muted)] text-lg">
            Completa todos los campos para que podamos conocerte mejor.
          </p>
        </motion.div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-[var(--text-muted)]">
              Paso {currentStep + 1} de {FORM_STEPS.length}:{" "}
              <span className="text-white font-medium">
                {FORM_STEPS[currentStep].label}
              </span>
            </span>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              <span className="text-[var(--text-muted)]">
                ~{estimatedMinutes} min restantes
              </span>
            </div>
          </div>
          <div className="progress-bar h-2">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="text-right text-xs text-[var(--text-muted)] mt-1">
            {progress}% completado
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex gap-1 mb-8 overflow-x-auto pb-2">
          {FORM_STEPS.map((step, index) => (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                if (index < currentStep) setCurrentStep(index);
              }}
              className={`flex-1 min-w-[40px] h-1.5 rounded-full transition-colors ${
                index === currentStep
                  ? "bg-gradient-to-r from-[#667eea] to-[#764ba2]"
                  : index < currentStep
                  ? "bg-[#667eea]/50 cursor-pointer"
                  : "bg-white/10"
              }`}
              aria-label={`Paso ${index + 1}: ${step.label}`}
            />
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="glass-card p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {stepComponents[currentStep]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium glass-card hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </button>

            {currentStep < FORM_STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#667eea] to-[#764ba2] hover:opacity-90 transition-opacity"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#667eea] to-[#764ba2] hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Enviar aplicación
                  </>
                )}
              </button>
            )}
          </div>

          {/* Submit error message */}
          {submitMessage && !isSuccess && (
            <p className="text-center text-red-400 text-sm mt-4">
              {submitMessage}
            </p>
          )}
        </form>

        {/* Auto-save indicator */}
        <p className="text-center text-xs text-[var(--text-muted)] mt-4">
          Tu progreso se guarda automáticamente
        </p>
      </div>
    </section>
  );
}
