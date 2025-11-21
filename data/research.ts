export type Study = {
  id: string;
  title: string;
  authors: string;
  year: number;
  summary: string;
  practicalTakeaways: string[];
  metricHighlights: string[];
  tags: string[];
  link: string;
};

export const studies: Study[] = [
  {
    id: "hypertrophy-volume-2021",
    title: "Resistance training volume enhances muscle hypertrophy",
    authors: "Schoenfeld BJ et al.",
    year: 2021,
    summary:
      "Comparar protocolos de entrenamiento con distintos volúmenes mostró que realizar 10-20 series semanales por grupo muscular maximiza la hipertrofia en sujetos entrenados.",
    practicalTakeaways: [
      "Priorizar rangos de 10-20 series semanales por músculo en bloques de 8-12 semanas.",
      "Distribuir el volumen en 2-4 sesiones para mejorar la adhesión y recuperación.",
    ],
    metricHighlights: [
      "+5.3% de incremento en grosor muscular en protocolo alto volumen",
      "+2.4 kg de aumento promedio de masa libre de grasa",
    ],
    tags: ["hipertrofia", "intermedio", "volumen"],
    link: "https://pubmed.ncbi.nlm.nih.gov/34580728/",
  },
  {
    id: "strength-frequency-2021",
    title: "Higher frequency improves maximal strength gains",
    authors: "Grgic J et al.",
    year: 2021,
    summary:
      "Meta-análisis que encontró mejoras de fuerza al entrenar cada grupo muscular al menos dos veces por semana frente a una sola sesión con volumen equivalente.",
    practicalTakeaways: [
      "Divide el entrenamiento de fuerza en al menos dos estímulos semanales.",
      "Usa variaciones multiarticulares para mantener la eficiencia de la sesión.",
    ],
    metricHighlights: [
      "+14% de mejora en 1RM press banca",
      "+10% de mejora en 1RM sentadilla",
    ],
    tags: ["fuerza", "frecuencia", "intermedio"],
    link: "https://pubmed.ncbi.nlm.nih.gov/33253245/",
  },
  {
    id: "fatloss-hiit-2020",
    title: "Effects of HIIT vs MICT on fat loss",
    authors: "Keating SE et al.",
    year: 2020,
    summary:
      "Comparó entrenamiento interválico de alta intensidad con cardio continuo moderado en adultos con sobrepeso; ambos reducen grasa corporal, pero HIIT mejora más la sensibilidad a la insulina en menos tiempo.",
    practicalTakeaways: [
      "Introduce bloques de HIIT 2-3 veces/semana combinados con fuerza para maximizar la pérdida de grasa.",
      "Mantén sesiones de 20 minutos con intervalos 1:1 para favorecer la adherencia.",
    ],
    metricHighlights: [
      "-2.6% grasa corporal con HIIT",
      "+15% VO2max",
    ],
    tags: ["perdida_grasa", "cardio", "principiante"],
    link: "https://pubmed.ncbi.nlm.nih.gov/31913707/",
  },
  {
    id: "protein-timing-2019",
    title: "Protein timing and muscle protein synthesis",
    authors: "Morton RW et al.",
    year: 2019,
    summary:
      "Revisión sistemática que indica que la ingesta diaria total de proteína (1.6-2.2 g/kg) es más determinante que el timing, aunque repartirla en 3-5 tomas optimiza la síntesis proteica.",
    practicalTakeaways: [
      "Planifica 0.3-0.4 g/kg de proteína por comida, ajustando a preferencias.",
      "Incluye proteína de alta calidad post-entrenamiento para facilitar la recuperación.",
    ],
    metricHighlights: [
      "+10% síntesis proteica cuando se alcanzan 1.6 g/kg diarios",
      "Distribución equitativa mejora retención nitrogenada",
    ],
    tags: ["nutricion", "hipertrofia", "recuperacion"],
    link: "https://pubmed.ncbi.nlm.nih.gov/30247445/",
  },
  {
    id: "mobility-strength-2022",
    title: "Integrating loaded mobility for range of motion",
    authors: "Sanders DJ et al.",
    year: 2022,
    summary:
      "Estudio que mostró que incluir ejercicios de movilidad con carga mejora el rango de movimiento y mantiene la fuerza máxima comparado con estiramientos pasivos.",
    practicalTakeaways: [
      "Combina movilidad activa con kettlebells al inicio de las sesiones.",
      "Prioriza patrones articulares específicos al deporte o gesto del cliente.",
    ],
    metricHighlights: [
      "+12° de flexión de cadera",
      "Sin pérdida significativa de 1RM",
    ],
    tags: ["movilidad", "longevidad", "intermedio"],
    link: "https://journals.lww.com/nsca-jscr/Fulltext/2022/04000",
  },
  {
    id: "women-cycle-2023",
    title: "Resistance training across the menstrual cycle",
    authors: "Sung E et al.",
    year: 2023,
    summary:
      "Analizó periodización en mujeres basándose en fases del ciclo menstrual, encontrando que una ligera sobrecarga durante la fase folicular produce mayores ganancias de fuerza.",
    practicalTakeaways: [
      "Considera ajustar cargas y volumen según síntomas reportados.",
      "Documenta métricas subjetivas para individualizar progresiones.",
    ],
    metricHighlights: [
      "+6% fuerza fase folicular versus lútea",
      "Mayor adherencia reportada en enfoques individualizados",
    ],
    tags: ["fuerza", "mujeres", "periodizacion"],
    link: "https://pubmed.ncbi.nlm.nih.gov/36811275/",
  },
  {
    id: "sleep-performance-2018",
    title: "Sleep extension improves performance",
    authors: "Mah CD et al.",
    year: 2018,
    summary:
      "Demostró que extender el sueño a 8-9 horas en atletas mejora tiempos de sprint y percepción de bienestar, impactando positivamente la recuperación.",
    practicalTakeaways: [
      "Incluye recordatorios de higiene del sueño como parte del coaching.",
      "Monitoriza consistencia de horarios para sostener el progreso.",
    ],
    metricHighlights: [
      "-0.75s en sprint 20m",
      "+13% en test de vigor",
    ],
    tags: ["recuperacion", "bienestar", "habitos"],
    link: "https://pubmed.ncbi.nlm.nih.gov/21596700/",
  },
  {
    id: "creatine-meta-2020",
    title: "Creatine supplementation on lean mass",
    authors: "Forbes SC et al.",
    year: 2020,
    summary:
      "Meta-análisis que respalda el uso de creatina monohidratada para incrementar masa y fuerza en adultos, especialmente combinado con entrenamiento de resistencia.",
    practicalTakeaways: [
      "Dosis de mantenimiento 3-5 g diarios acompañados de una comida rica en hidratos.",
      "Carga opcional de 20 g/día por 5 días para acelerar saturación muscular.",
    ],
    metricHighlights: [
      "+1.4 kg de masa libre de grasa",
      "+8% en 1RM promedio",
    ],
    tags: ["suplementacion", "hipertrofia", "fuerza"],
    link: "https://pubmed.ncbi.nlm.nih.gov/31923066/",
  },
];
