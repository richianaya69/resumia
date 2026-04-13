import { NextRequest, NextResponse } from "next/server";
import { callN8n } from "@/lib/n8n";
import type { ResumiaData } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    if (!topic) {
      return NextResponse.json(
        { error: "El campo 'topic' es requerido" },
        { status: 400 }
      );
    }

    if (topic.length > 200) {
      return NextResponse.json(
        { error: "El tema no puede superar los 200 caracteres" },
        { status: 400 }
      );
    }

    const result = await callN8n<ResumiaData>({ topic });

    if (
      !result.titulo ||
      !result.resumen ||
      !Array.isArray(result.puntos_clave)
    ) {
      console.error("Respuesta inesperada de n8n:", result);
      return NextResponse.json(
        { error: "Respuesta inesperada del workflow. Revisa que esté activo y funcionando." },
        { status: 502 }
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    console.error("API route error:", message);
    return NextResponse.json(
      { error: `Error al procesar: ${message}` },
      { status: 500 }
    );
  }
}
