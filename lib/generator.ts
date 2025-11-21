import { studies, type Study } from "@/data/research";

export type AgentInput = {
  brandName: string;
  brandVoice: string;
  audience: string;
  platform: "instagram" | "tiktok" | "youtube" | "twitter" | "linkedin";
  primaryGoal: "captacion" | "engagement" | "autoridad";
  trainingFocus:
    | "hipertrofia"
    | "fuerza"
    | "perdida_grasa"
    | "movilidad"
    | "longevidad";
  tone: "inspirador" | "cientifico" | "energico" | "minimalista";
  callToAction: string;
  postingFrequency: "3" | "5" | "7";
  productOrOffer: string;
};

export type GeneratedPlan = {
  headline: string;
  positioning: string;
  voicePrinciples: string[];
  contentPillars: {
    title: string;
    description: string;
    whyItMatters: string;
    recommendedFormats: string[];
    spotlightStudy: Study;
  }[];
  postIdeas: {
    title: string;
    hook: string;
    copy: string;
    callToAction: string;
    format: string;
    hashtags: string[];
    references: {
      id: string;
      title: string;
      link: string;
    }[];
  }[];
  weeklyRhythm: {
    day: string;
    focus: string;
    keyMetric: string;
  }[];
  rapidIdeas: string[];
  socialCopySnippets: {
    bio: string;
    slogan: string;
    elevatorPitch: string;
  };
  measurementChecklist: string[];
};

const platformFormats: Record<AgentInput["platform"], string[]> = {
  instagram: [
    "Carrusel 5-7 láminas",
    "Reel 45s con hook analítico",
    "Historia con encuesta clínica",
  ],
  tiktok: [
    "Video 30s con texto on-screen",
    "Serie de 3 clips con mito/realidad",
    "Transición mostrando progreso",
  ],
  youtube: [
    "Mini documental 6 minutos",
    "Short 60s explicando dato",
    "Live Q&A semanal",
  ],
  twitter: [
    "Hilo de 6 tweets con datos",
    "Tweet individual con gráfico",
    "Space de 20 minutos",
  ],
  linkedin: [
    "Artículo 1.200 palabras",
    "Post con gráfico comparativo",
    "Newsletter quincenal",
  ],
};

const tonePrompts: Record<AgentInput["tone"], { hook: string; copy: string[] }> = {
  inspirador: {
    hook: "Transforma tu disciplina en resultados medibles",
    copy: [
      "Integra evidencia con historias reales de progreso.",
      "Muestra cómo la consistencia supera la motivación momentánea.",
    ],
  },
  cientifico: {
    hook: "Decisiones guiadas por datos, no por hype",
    copy: [
      "Traducimos papers complejos a tácticas accionables.",
      "Cada recomendación cita al menos un estudio revisado por pares.",
    ],
  },
  energico: {
    hook: "Tu entrenamiento, upgradeado con ciencia",
    copy: [
      "Convertimos métricas en momentum para tu comunidad.",
      "La evidencia puede ser ágil, dinámica y contagiosa.",
    ],
  },
  minimalista: {
    hook: "Menos ruido, más progreso medible",
    copy: [
      "Selecciona solo las intervenciones con mayor retorno.",
      "Optimiza tu semana con protocolos esenciales.",
    ],
  },
};

const focusToTags: Record<AgentInput["trainingFocus"], string[]> = {
  hipertrofia: ["hipertrofia", "volumen", "suplementacion"],
  fuerza: ["fuerza", "periodizacion", "frecuencia"],
  perdida_grasa: ["perdida_grasa", "cardio", "habitos"],
  movilidad: ["movilidad", "longevidad", "recuperacion"],
  longevidad: ["longevidad", "bienestar", "habitos", "recuperacion"],
};

const goalAngles: Record<AgentInput["primaryGoal"], string[]> = {
  captacion: [
    "Enfatiza llamadas a la acción hacia retos gratuitos o lead magnets.",
    "Destaca casos de éxito cuantificados para reducir fricción.",
  ],
  engagement: [
    "Formula preguntas que inviten a compartir experiencias personales.",
    "Usa comparativas antes/después para detonar comentarios.",
  ],
  autoridad: [
    "Incluye análisis visual de datos y recursos descargables.",
    "Publica insights que anticipen tendencias de entrenamiento.",
  ],
};

function pickStudies(focus: AgentInput["trainingFocus"], limit = 3): Study[] {
  const tags = focusToTags[focus];
  const matched = studies
    .filter((study) => study.tags.some((tag) => tags.includes(tag)))
    .sort((a, b) => b.year - a.year);

  if (matched.length >= limit) {
    return matched.slice(0, limit);
  }

  const fallback = studies
    .filter((study) => !matched.includes(study))
    .sort((a, b) => b.year - a.year);

  return [...matched, ...fallback].slice(0, limit);
}

function buildHashtags(input: AgentInput): string[] {
  const base = [
    "#EntrenaConCiencia",
    "#FitnessBasadoEnEvidencia",
    `#${input.trainingFocus.replace("_", "")}`,
  ];
  const audience = input.audience
    .split(/[,; ]+/)
    .filter(Boolean)
    .map((word) => `#${word.replace(/[^a-záéíóúñü0-9]/gi, "")}`)
    .slice(0, 3);
  const platformTags: Record<AgentInput["platform"], string[]> = {
    instagram: ["#IGFitness", "#ReelCientifico"],
    tiktok: ["#TikTokFitness", "#ScienceTok"],
    youtube: ["#YouTubeFitness", "#EvidenciaAplicada"],
    twitter: ["#XFitness", "#HiloCientifico"],
    linkedin: ["#WellnessProfesional", "#DataDrivenFitness"],
  };

  return [...base, ...audience, ...platformTags[input.platform]].slice(0, 8);
}

function formatReferences(selected: Study[]): {
  id: string;
  title: string;
  link: string;
}[] {
  return selected.map(({ id, title, link }) => ({ id, title, link }));
}

function createContentPillars(input: AgentInput, selected: Study[]): GeneratedPlan["contentPillars"] {
  const baseline = [
    {
      title: "Estrategia de entrenamiento semanal",
      description:
        "Desglosa sesiones clave, volumen y progresiones prácticas para la audiencia objetivo.",
      whyItMatters:
        "Facilita que la comunidad entienda qué hacer hoy para acercarse a su meta usando la guía de los estudios destacados.",
    },
    {
      title: "Nutrición y hábitos con respaldo científico",
      description:
        "Simplifica recomendaciones de nutrición, recuperación y estilo de vida que potencian el entrenamiento.",
      whyItMatters:
        "Complementa el entrenamiento con factores que aceleran resultados y diferencian tu propuesta de valor.",
    },
    {
      title: "Historias y métricas de progreso",
      description:
        "Presenta casos reales, tableros de métricas y aprendizajes accionables para inspirar y educar.",
      whyItMatters:
        "Demuestra autoridad y genera conexión emocional al vincular datos con narrativas humanas.",
    },
  ];

  return baseline.map((pillar, index) => ({
    ...pillar,
    recommendedFormats: platformFormats[input.platform].slice(index, index + 2),
    spotlightStudy: selected[index % selected.length],
  }));
}

function buildWeeklyRhythm(input: AgentInput, hashtags: string[]): GeneratedPlan["weeklyRhythm"] {
  const frequency = Number(input.postingFrequency);
  const template = [
    {
      day: "Lunes",
      focus: "Dato clínico + gráfico comparativo",
      keyMetric: "Tasa de guardados / shares",
    },
    {
      day: "Miércoles",
      focus: "Tutorial corto sobre técnica",
      keyMetric: "Retención al 75% del contenido",
    },
    {
      day: "Viernes",
      focus: "Caso de estudio + CTA",
      keyMetric: "Clicks hacia oferta principal",
    },
    {
      day: "Domingo",
      focus: "Resumen semanal + pregunta abierta",
      keyMetric: "Comentarios cualitativos",
    },
  ];

  return template.slice(0, frequency).map((slot, index) => ({
    ...slot,
    focus: `${slot.focus} (${hashtags[index % hashtags.length]})`,
  }));
}

function craftPostIdeas(input: AgentInput, selected: Study[], hashtags: string[]): GeneratedPlan["postIdeas"] {
  const toneCopy = tonePrompts[input.tone];

  const templates = [
    {
      title: "Blueprint semanal según la evidencia",
      hook: `${toneCopy.hook}: ${selected[0].metricHighlights[0]}`,
      body: `• ${selected[0].summary}\n• Qué aplicar esta semana: ${selected[0].practicalTakeaways[0]}\n• Seguimiento: registra cómo responde tu ${input.audience} a la progresión del volumen.`,
      format: platformFormats[input.platform][0],
      refs: [selected[0]],
    },
    {
      title: "Mito vs evidencia",
      hook: `Mito: ${input.trainingFocus === "perdida_grasa" ? "hacer cardio en ayunas acelera el metabolismo" : "más repeticiones ligeras siempre definen"}. Realidad: ${selected[1].metricHighlights[0]}.`,
      body: `Qué muestra el estudio (${selected[1].authors}, ${selected[1].year}): ${selected[1].summary}\nAcción específica: ${selected[1].practicalTakeaways[0]}\nCTA: ${input.callToAction}.`,
      format: platformFormats[input.platform][1] ?? platformFormats[input.platform][0],
      refs: [selected[1]],
    },
    {
      title: "Hábitos que multiplican resultados",
      hook: `Tu progreso no depende solo del gym. ${selected[2].metricHighlights[0]} cuando optimizas hábitos clave.`,
      body: `${selected[2].summary}\nChecklist express: ${selected[2].practicalTakeaways
        .slice(0, 2)
        .map((item, index) => `${index + 1}. ${item}`)
        .join(" ")}.\nRecordatorio: ${input.brandVoice}.`,
      format: platformFormats[input.platform][2] ?? platformFormats[input.platform][0],
      refs: [selected[2]],
    },
  ];

  return templates.map((template, index) => ({
    title: template.title,
    hook: template.hook,
    copy: template.body,
    callToAction: input.callToAction,
    format: template.format,
    hashtags: hashtags.slice(index, index + 4),
    references: formatReferences(template.refs),
  }));
}

function craftRapidIdeas(input: AgentInput, selected: Study[]): string[] {
  const angles = goalAngles[input.primaryGoal];
  return [
    `Swipe con gráfico interactivo mostrando ${selected[0].metricHighlights[0]} y CTA a ${input.productOrOffer}.`,
    `Mini test A/B: dos rutinas inspiradas en ${selected[1].title}. Pide a la audiencia votar por su favorita y recoge métricas de ${angles[0].toLowerCase()}.`,
    `Entrevista corta con especialista aplicando ${selected[2].practicalTakeaways[0]} al contexto de ${input.audience}.`,
    angles[1],
  ];
}

function craftCopySnippets(input: AgentInput, toneCopy: typeof tonePrompts[AgentInput["tone"]]): GeneratedPlan["socialCopySnippets"] {
  return {
    bio: `${input.brandName} | ${input.trainingFocus.replace("_", " ")} basada en evidencia. ${input.brandVoice}. ${input.callToAction}`,
    slogan: `${toneCopy.hook}.`,
    elevatorPitch: `${input.brandName} acompaña a ${input.audience} a lograr ${input.trainingFocus.replace(
      "_",
      " "
    )} con protocolos validados científicamente y ${input.productOrOffer}.`,
  };
}

export function generateContentPlan(input: AgentInput): GeneratedPlan {
  const selectedStudies = pickStudies(input.trainingFocus);
  const toneCopy = tonePrompts[input.tone];
  const hashtags = buildHashtags(input);

  return {
    headline: `${input.brandName}: ${toneCopy.hook}`,
    positioning: `${input.brandName} se posiciona como la referencia de ${input.trainingFocus.replace(
      "_",
      " "
    )} basada en datos para ${input.audience}, enfocándose en ${goalAngles[input.primaryGoal][0].toLowerCase()}.`,
    voicePrinciples: [toneCopy.copy[0], toneCopy.copy[1], goalAngles[input.primaryGoal][1]],
    contentPillars: createContentPillars(input, selectedStudies),
    postIdeas: craftPostIdeas(input, selectedStudies, hashtags),
    weeklyRhythm: buildWeeklyRhythm(input, hashtags),
    rapidIdeas: craftRapidIdeas(input, selectedStudies),
    socialCopySnippets: craftCopySnippets(input, toneCopy),
    measurementChecklist: [
      "Revisa guardados, compartidos y mensajes directos después de cada publicación clave.",
      "Documenta preguntas frecuentes derivadas de los comentarios para nuevos contenidos.",
      "Analiza el tiempo medio de visualización en formatos en video para optimizar hooks.",
      "Evalúa conversión hacia la oferta principal usando parámetros UTM específicos.",
    ],
  };
}
