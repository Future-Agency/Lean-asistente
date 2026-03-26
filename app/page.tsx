import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Requirements from "@/components/Requirements";
import Process from "@/components/Process";
import ApplicationForm from "@/components/ApplicationForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <Benefits />
      <Requirements />
      <Process />
      <ApplicationForm />

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/5">
        <p className="text-center text-sm text-[var(--text-muted)]">
          &copy; {new Date().getFullYear()} — Proceso de selección Trafficker
          Digital Semi-Senior
        </p>
      </footer>
    </main>
  );
}
