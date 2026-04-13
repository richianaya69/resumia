"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SearchFormProps {
  onSubmit: (topic: string) => void;
  isLoading: boolean;
}

const EXAMPLES = [
  "machine learning",
  "calistenia",
  "bitcoin",
  "estoicismo",
  "docker",
];

export function SearchForm({ onSubmit, isLoading }: SearchFormProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed && !isLoading) {
      onSubmit(trimmed);
    }
  }

  function handleExample(ex: string) {
    if (isLoading) return;
    setValue(ex);
    onSubmit(ex);
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="text"
          placeholder="Ingresa un tema... ej. machine learning"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={isLoading}
          maxLength={200}
          className="flex-1 h-11 bg-slate-800/60 border-slate-600 text-slate-100 placeholder:text-slate-500 focus-visible:ring-violet-500 focus-visible:border-violet-500"
          aria-label="Tema a resumir"
        />
        <Button
          type="submit"
          disabled={!value.trim() || isLoading}
          className="h-11 px-6 font-semibold bg-violet-600 hover:bg-violet-500 text-white disabled:opacity-40 transition-colors"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generando...
            </span>
          ) : (
            "Resumir"
          )}
        </Button>
      </form>

      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs text-slate-600">Prueba con:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => handleExample(ex)}
            disabled={isLoading}
            className="text-xs text-slate-500 hover:text-violet-400 border border-slate-700 hover:border-violet-600 rounded-full px-3 py-1 transition-colors disabled:opacity-40 cursor-pointer"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}
