# Agentic Fitness Content Planner

Aplicación web construida con Next.js que genera planes de contenido para redes sociales sobre entrenamiento de fuerza e hipertrofia respaldados por evidencia científica. El agente transforma un brief corto en pilares editoriales, publicaciones listas para publicar, calendario semanal y snippets de copy.

## 🚀 Tecnologías

- Next.js 14 (App Router)
- React 18 con componentes cliente/servidor
- Tailwind CSS 3 para la UI
- TypeScript + Zod para validación y tipado

## 🧭 Características

- Formulario configurable con voz de marca, audiencia, objetivo, enfoque de entrenamiento y CTA.
- Generación instantánea de pilares editoriales con referencias a estudios científicos.
- Ideas de publicaciones con hooks, copy, formato recomendado, hashtags y enlaces a papers.
- Agenda semanal con métricas clave, ideas rápidas y checklist de medición.
- Snippets de copy para bios y pitch comercial.

## 🛠️ Scripts

```bash
npm run dev       # desarrollo en http://localhost:3000
npm run build     # compilación de producción
npm run start     # iniciar servidor de producción
npm run lint      # análisis estático con ESLint
npm run typecheck # verificación de tipos
```

## ▶️ Uso

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Levanta el entorno local:
   ```bash
   npm run dev
   ```
3. Completa el brief en la interfaz y genera el plan personalizado.

## 📦 Despliegue

Se puede desplegar en Vercel ejecutando:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-f0f0ae79
```

## 📚 Datos de referencia

La información científica proviene de una colección curada en `data/research.ts` con enlaces a PubMed y journals especializados. Cada idea lista para publicar incluye un subconjunto de estas referencias.

---
Crea, mide y ajusta contenido fitness con respaldo científico en minutos.
