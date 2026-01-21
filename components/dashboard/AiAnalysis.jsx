'use client';

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export default function AiAnalysis() {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);



 useEffect(() => {
  const analyzeStock = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", { method: "POST" });
      const data = await res.json();
      setAnalysis(data.analysis);
    } catch {
      setAnalysis("Impossible de récupérer l'analyse IA.");
      setError(true);
    } finally {
      setLoading(false);
    }
  };
  analyzeStock();
}, []);

  return (
    <div className="bg-gradient-to-r from-purple-50 to-cyan-50 dark:from-purple-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-6 border-2 border-purple-200 dark:border-purple-800">
      <div className="flex items-start gap-4">
        
        {/* Icône */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
          <Sparkles size={24} className="text-white" />
        </div>

        {/* Contenu */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 font-sora">
            Analyse IA du stock
          </h3>

          {/* États */}
          {loading && (
            <p className="text-neutral-600 dark:text-neutral-400 font-inter">
              Analyse des données en cours…
            </p>
          )}

          {!loading && error && (
            <p className="text-red-500 font-inter">
              Impossible de récupérer l’analyse IA.
            </p>
          )}

          {!loading && !error && (
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed font-inter whitespace-pre-line">
              {analysis}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
