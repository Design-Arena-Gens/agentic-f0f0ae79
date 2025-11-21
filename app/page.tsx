import { ContentAgent } from "@/components/ContentAgent";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-10 px-6 py-12 lg:py-20">
      <header className="space-y-3 text-center lg:text-left">
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Agente de contenido</p>
        <h1 className="text-4xl font-semibold text-slate-50 sm:text-5xl">
          Diseña contenido fitness basado en evidencia científica
        </h1>
        <p className="mx-auto max-w-3xl text-sm text-slate-300 lg:mx-0">
          Genera pilares, guiones y métricas listos para publicar en minutos. Cada idea incluye
          referencias a estudios reales para sostener tu autoridad en redes sociales.
        </p>
      </header>
      <ContentAgent />
      <footer className="pb-16 text-center text-xs text-slate-500">
        Construido con ❤️ + ciencia para creadores fitness.
      </footer>
    </main>
  );
}
