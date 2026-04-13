import type { ResumiaData } from "./types";

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

export async function callN8n<T = unknown>(
  payload: Record<string, unknown>
): Promise<T> {
  if (!N8N_WEBHOOK_URL) {
    throw new Error("N8N_WEBHOOK_URL no está definida en las variables de entorno");
  }

  const res = await fetch(N8N_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => "Error desconocido");
    throw new Error(`n8n error ${res.status}: ${errorText}`);
  }

  const data = await res.json();

  // n8n AI Agent devuelve { output: "..." } donde output puede ser un JSON string
  if (data?.output && typeof data.output === "string") {
    try {
      return JSON.parse(data.output) as T;
    } catch {
      return data.output as T;
    }
  }

  // Si output ya es un objeto
  if (data?.output && typeof data.output === "object") {
    return data.output as T;
  }

  return data as T;
}

export type { ResumiaData };
