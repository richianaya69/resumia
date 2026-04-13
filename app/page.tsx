"use client";

import { useState } from "react";
import { SearchForm } from "@/components/resumia/SearchForm";
import { ResultCard } from "@/components/resumia/ResultCard";
import { ResultSkeleton } from "@/components/resumia/ResultSkeleton";
import type { ResumiaData } from "@/lib/types";

type Status = "idle" | "loading" | "success" | "error";

export default function Home() {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<ResumiaData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [lastTopic, setLastTopic] = useState("");

  async function handleSearch(topic: string) {
    setStatus("loading");
    setErrorMessage("");
    setLastTopic(topic);

    try {
      const res = await fetch("/api/n8n", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Error al obtener el resumen");
      }

      setResult(data);
      setStatus("success");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error desconocido";
      setErrorMessage(message);
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800/50 sticky top-0 z-10 bg-slate-950/90 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight text-white">
            Resum<span className="text-violet-400">IA</span>
          </span>
          <span className="text-xs text-slate-600">Powered by GPT-4o mini</span>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 pt-16 pb-24 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
            Entiende cualquier tema{" "}
            <span className="text-violet-400">en segundos</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-lg mx-auto">
            Ingresa un tema y obtén un resumen estructurado: contexto, puntos
            clave y recursos para profundizar.
          </p>
        </div>

        {/* Search form */}
        <SearchForm onSubmit={handleSearch} isLoading={status === "loading"} />

        {/* Result area */}
        <div className="min-h-[200px]">
          {status === "loading" && <ResultSkeleton />}

          {status === "error" && (
            <div className="w-full max-w-2xl mx-auto bg-red-950/30 border border-red-800/50 rounded-xl p-5 text-center space-y-3">
              <p className="text-red-400 font-medium">Algo salió mal</p>
              <p className="text-red-500/80 text-sm">{errorMessage}</p>
              <button
                onClick={() => lastTopic && handleSearch(lastTopic)}
                className="text-xs text-red-400 underline hover:text-red-300 transition-colors"
              >
                Intentar de nuevo
              </button>
            </div>
          )}

          {status === "success" && result && <ResultCard data={result} />}

          {status === "idle" && (
            <p className="text-center text-slate-700 text-sm pt-8">
              Escribe un tema arriba para comenzar
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
