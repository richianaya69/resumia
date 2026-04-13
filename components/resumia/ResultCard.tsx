import { Badge } from "@/components/ui/badge";
import type { ResumiaData } from "@/lib/types";

interface ResultCardProps {
  data: ResumiaData;
}

export function ResultCard({ data }: ResultCardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Título */}
      <div className="space-y-1">
        <p className="text-xs font-semibold tracking-widest text-violet-400 uppercase">
          Resumen
        </p>
        <h2 className="text-2xl font-bold text-slate-100 leading-tight">
          {data.titulo}
        </h2>
      </div>

      {/* Resumen */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
        <p className="text-slate-300 text-base leading-relaxed">
          {data.resumen}
        </p>
      </div>

      {/* Puntos clave */}
      <div className="space-y-3">
        <p className="text-xs font-semibold tracking-widest text-violet-400 uppercase">
          Puntos Clave
        </p>
        <ul className="space-y-2">
          {data.puntos_clave.map((punto, i) => (
            <li
              key={i}
              className="flex items-start gap-3 bg-slate-800/30 border border-slate-700/30 rounded-lg p-3"
            >
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-[10px] font-bold text-violet-400 mt-0.5">
                {i + 1}
              </span>
              <span className="text-slate-300 text-sm leading-relaxed">
                {punto}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Fuentes sugeridas */}
      {data.fuentes_sugeridas && data.fuentes_sugeridas.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-semibold tracking-widest text-violet-400 uppercase">
            Para Profundizar
          </p>
          <div className="flex flex-wrap gap-2">
            {data.fuentes_sugeridas.map((fuente, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="bg-slate-800 border border-slate-600 text-slate-300 hover:bg-slate-700 text-xs px-3 py-1"
              >
                {fuente}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
