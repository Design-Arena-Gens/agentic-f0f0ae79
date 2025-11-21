"use client";

import { useState, useTransition } from "react";
import type { AgentInput, GeneratedPlan } from "@/lib/generator";

const defaultInput: AgentInput = {
  brandName: "Atleta Curioso",
  brandVoice: "Comunicamos con claridad científica y empatía práctica.",
  audience: "personas ocupadas que entrenan en casa",
  platform: "instagram",
  primaryGoal: "captacion",
  trainingFocus: "hipertrofia",
  tone: "cientifico",
  callToAction: "Descarga la checklist gratuita",
  postingFrequency: "5",
  productOrOffer: "programa híbrido de fuerza + nutrición personalizada",
};

const platformLabels = {
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  twitter: "X/Twitter",
  linkedin: "LinkedIn",
} as const;

const goalLabels = {
  captacion: "Captación de nuevos leads",
  engagement: "Engagement y comunidad",
  autoridad: "Autoridad y posicionamiento",
} as const;

const focusLabels = {
  hipertrofia: "Hipertrofia",
  fuerza: "Fuerza máxima",
  perdida_grasa: "Pérdida de grasa",
  movilidad: "Movilidad funcional",
  longevidad: "Salud/Longevidad",
} as const;

const toneLabels = {
  inspirador: "Inspirador",
  cientifico: "Científico",
  energico: "Enérgico",
  minimalista: "Minimalista",
} as const;

type FetchState = {
  loading: boolean;
  error: string | null;
};

export function ContentAgent() {
  const [form, setForm] = useState<AgentInput>(defaultInput);
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [fetchState, setFetchState] = useState<FetchState>({ loading: false, error: null });
  const [isPending, startTransition] = useTransition();

  const updateField = <K extends keyof AgentInput>(key: K, value: AgentInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFetchState({ loading: true, error: null });

    const generate = async () => {
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        if (!response.ok) {
          const payload = await response.json();
          throw new Error(payload.error ?? "Error desconocido");
        }

        const payload = (await response.json()) as GeneratedPlan;
        setPlan(payload);
        setFetchState({ loading: false, error: null });
      } catch (error) {
        console.error(error);
        setFetchState({
          loading: false,
          error:
            error instanceof Error
              ? error.message
              : "No pudimos generar el plan, intenta nuevamente.",
        });
      }
    };

    startTransition(() => {
      void generate();
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[420px,1fr]">
      <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-glow">
        <header className="mb-6 space-y-2">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-400">Brief</p>
          <h2 className="text-2xl font-semibold text-slate-50">Configura tu agente</h2>
          <p className="text-sm text-slate-400">
            Ajusta los parámetros y genera un plan semanal listo para publicar.
          </p>
        </header>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="brandName">
              Nombre del proyecto
            </label>
            <input
              id="brandName"
              value={form.brandName}
              onChange={(event) => updateField("brandName", event.target.value)}
              placeholder="Ej. Fuerza Inteligente"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="brandVoice">
              Diferencial de voz / tono narrativo
            </label>
            <textarea
              id="brandVoice"
              value={form.brandVoice}
              onChange={(event) => updateField("brandVoice", event.target.value)}
              rows={3}
              placeholder="Describe cómo hablas con tu comunidad"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="audience">
              Audiencia objetivo
            </label>
            <input
              id="audience"
              value={form.audience}
              onChange={(event) => updateField("audience", event.target.value)}
              placeholder="Personas, profesión, contexto"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="platform">
                Plataforma principal
              </label>
              <select
                id="platform"
                value={form.platform}
                onChange={(event) =>
                  updateField("platform", event.target.value as AgentInput["platform"])
                }
              >
                {Object.entries(platformLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="primaryGoal">
                Objetivo
              </label>
              <select
                id="primaryGoal"
                value={form.primaryGoal}
                onChange={(event) =>
                  updateField("primaryGoal", event.target.value as AgentInput["primaryGoal"])
                }
              >
                {Object.entries(goalLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="trainingFocus">
                Enfoque de entrenamiento
              </label>
              <select
                id="trainingFocus"
                value={form.trainingFocus}
                onChange={(event) =>
                  updateField("trainingFocus", event.target.value as AgentInput["trainingFocus"])
                }
              >
                {Object.entries(focusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="tone">
                Tono base
              </label>
              <select
                id="tone"
                value={form.tone}
                onChange={(event) =>
                  updateField("tone", event.target.value as AgentInput["tone"])
                }
              >
                {Object.entries(toneLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="postingFrequency">
                Publicaciones/semana
              </label>
              <select
                id="postingFrequency"
                value={form.postingFrequency}
                onChange={(event) =>
                  updateField(
                    "postingFrequency",
                    event.target.value as AgentInput["postingFrequency"]
                  )
                }
              >
                <option value="3">3</option>
                <option value="5">5</option>
                <option value="7">7</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200" htmlFor="productOrOffer">
                Oferta principal
              </label>
              <input
                id="productOrOffer"
                value={form.productOrOffer}
                onChange={(event) => updateField("productOrOffer", event.target.value)}
                placeholder="Programa, servicio o producto"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="callToAction">
              Llamada a la acción
            </label>
            <input
              id="callToAction"
              value={form.callToAction}
              onChange={(event) => updateField("callToAction", event.target.value)}
              placeholder="Reserva una sesión, descarga la guía, etc."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-emerald-300"
            disabled={fetchState.loading || isPending}
          >
            {fetchState.loading || isPending ? "Generando plan..." : "Generar plan accionable"}
          </button>

          {fetchState.error ? (
            <p className="text-sm text-rose-400">{fetchState.error}</p>
          ) : null}
        </form>
      </section>

      <section className="space-y-6">
        {!plan ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8 text-slate-400">
            <h3 className="text-xl font-semibold text-slate-100">
              Genera tu primer roadmap basado en evidencia
            </h3>
            <p className="mt-3 text-sm leading-6">
              Completa el brief y el agente construirá pilares de contenido, publicaciones con
              referencias científicas y un calendario de métricas clave. Todo adaptado a tu voz.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-300">
              <li>• 3 ideas de contenido listas para publicar</li>
              <li>• Referencias a estudios reales con enlaces</li>
              <li>• Sugerencias de hashtags y calendario semanal</li>
            </ul>
          </div>
        ) : (
          <div className="space-y-6">
            <article className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-glow">
              <header className="space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Posicionamiento</p>
                <h3 className="text-3xl font-semibold text-slate-50">{plan.headline}</h3>
                <p className="text-sm text-slate-300">{plan.positioning}</p>
              </header>
              <div className="mt-6 grid gap-3 lg:grid-cols-3">
                {plan.voicePrinciples.map((principle) => (
                  <div
                    key={principle}
                    className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200"
                  >
                    {principle}
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
              <header className="mb-6 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Pilares</p>
                  <h4 className="text-2xl font-semibold text-slate-100">Contenido estratégico</h4>
                </div>
                <span className="text-xs text-slate-400">Basado en estudios recientes</span>
              </header>
              <div className="space-y-6">
                {plan.contentPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h5 className="text-lg font-semibold text-slate-100">{pillar.title}</h5>
                        <p className="mt-2 text-sm text-slate-300">{pillar.description}</p>
                      </div>
                      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300">
                        Estudio: <a href={pillar.spotlightStudy.link} target="_blank" rel="noreferrer">{pillar.spotlightStudy.authors} ({pillar.spotlightStudy.year})</a>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-slate-400">{pillar.whyItMatters}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.3em] text-slate-500">
                      Formatos sugeridos
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {pillar.recommendedFormats.map((format) => (
                        <span
                          key={format}
                          className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300"
                        >
                          {format}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8">
              <header className="mb-6">
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Publicaciones</p>
                <h4 className="text-2xl font-semibold text-slate-100">Ideas listas para lanzar</h4>
              </header>
              <div className="space-y-6">
                {plan.postIdeas.map((post) => (
                  <div key={post.title} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h5 className="text-lg font-semibold text-emerald-300">{post.title}</h5>
                        <p className="text-sm text-slate-200">Hook: {post.hook}</p>
                      </div>
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                        {post.format}
                      </span>
                    </div>
                    <pre className="mt-3 whitespace-pre-wrap text-sm text-slate-300">{post.copy}</pre>
                    <p className="mt-3 text-sm text-emerald-300">CTA sugerida: {post.callToAction}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {post.hashtags.map((tag) => (
                        <span key={tag} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 space-y-1 text-xs text-slate-400">
                      <p className="uppercase tracking-[0.2em] text-slate-500">Referencias</p>
                      {post.references.map((ref) => (
                        <a key={ref.id} href={ref.link} className="block" target="_blank" rel="noreferrer">
                          {ref.title}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <div className="grid gap-6 lg:grid-cols-2">
              <article className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
                <header className="mb-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Ritmo semanal</p>
                  <h5 className="text-lg font-semibold text-slate-100">Agenda y métricas</h5>
                </header>
                <ul className="space-y-3 text-sm text-slate-300">
                  {plan.weeklyRhythm.map((slot) => (
                    <li key={slot.day} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
                      <div className="flex items-center justify-between text-slate-200">
                        <span className="font-semibold">{slot.day}</span>
                        <span className="text-xs text-slate-400">{slot.keyMetric}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-300">{slot.focus}</p>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
                <header className="mb-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Bio & Copy</p>
                  <h5 className="text-lg font-semibold text-slate-100">Snippets clave</h5>
                </header>
                <div className="space-y-3 text-sm text-slate-300">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-500">Bio</span>
                    <p className="mt-1 text-slate-200">{plan.socialCopySnippets.bio}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-500">Slogan</span>
                    <p className="mt-1 text-slate-200">{plan.socialCopySnippets.slogan}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-500">Elevator pitch</span>
                    <p className="mt-1 text-slate-200">{plan.socialCopySnippets.elevatorPitch}</p>
                  </div>
                </div>
              </article>
            </div>

            <article className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
              <header className="mb-4">
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Acciones extra</p>
                <h5 className="text-lg font-semibold text-slate-100">Iteraciones rápidas</h5>
              </header>
              <ul className="space-y-2 text-sm text-slate-300">
                {plan.rapidIdeas.map((idea, index) => (
                  <li key={`${idea}-${index}`} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
                    {idea}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
              <header className="mb-4">
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Control</p>
                <h5 className="text-lg font-semibold text-slate-100">Checklist de medición</h5>
              </header>
              <ul className="space-y-2 text-sm text-slate-300">
                {plan.measurementChecklist.map((item) => (
                  <li key={item} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        )}
      </section>
    </div>
  );
}
