import { NextResponse } from "next/server";
import { z } from "zod";
import { generateContentPlan, type AgentInput } from "@/lib/generator";

const requestSchema = z.object({
  brandName: z.string().min(2),
  brandVoice: z.string().min(10),
  audience: z.string().min(3),
  platform: z.enum(["instagram", "tiktok", "youtube", "twitter", "linkedin"]),
  primaryGoal: z.enum(["captacion", "engagement", "autoridad"]),
  trainingFocus: z.enum([
    "hipertrofia",
    "fuerza",
    "perdida_grasa",
    "movilidad",
    "longevidad",
  ]),
  tone: z.enum(["inspirador", "cientifico", "energico", "minimalista"]),
  callToAction: z.string().min(5),
  postingFrequency: z.enum(["3", "5", "7"]),
  productOrOffer: z.string().min(5),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = requestSchema.parse(json);
    const plan = generateContentPlan(parsed as AgentInput);

    return NextResponse.json(plan);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Validación fallida",
          details: error.flatten(),
        },
        { status: 400 }
      );
    }

    console.error("Error al generar plan", error);
    return NextResponse.json(
      {
        error: "No se pudo generar el plan. Intenta de nuevo más tarde.",
      },
      { status: 500 }
    );
  }
}
