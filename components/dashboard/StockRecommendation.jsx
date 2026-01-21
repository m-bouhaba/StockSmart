'use client';

import { useSelector } from 'react-redux';
import { selectLowStockProducts } from '@/store/slices/selectors';
import { useState } from 'react';

export default function StockRecommendation() {
  const lowStock = useSelector(selectLowStockProducts);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [loading, setLoading] = useState(false);

  const getAiRecommendation = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // On envoie les produits récupérés via Redux
        body: JSON.stringify({ stocks: lowStock }),
      });

      const data = await res.json();
      setAiSuggestion(data.reorderAdvice);
    } catch (error) {
      setAiSuggestion("Impossible de générer la recommandation IA.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg text-yellow-900">🚀 Réapprovisionnement Intelligent</h2>
        {lowStock.length > 0 && (
          <button 
            onClick={getAiRecommendation}
            disabled={loading}
            className="text-xs bg-yellow-600 text-white px-3 py-1 rounded-full hover:bg-yellow-700 disabled:bg-gray-400"
          >
            {loading ? "Analyse..." : "Demander à l'IA"}
          </button>
        )}
      </div>

      {lowStock.length === 0 ? (
        <p className="text-green-700 font-medium">Stock optimal 👍 Tout est sous contrôle.</p>
      ) : (
        <div className="space-y-4">
          {/* Liste classique */}
          <ul className="list-disc ml-6 text-yellow-800">
            {lowStock.map(p => (
              <li key={p.id}>
                <span className="font-semibold">{p.name}</span> — {p.quantity} restants
              </li>
            ))}
          </ul>

          {/* Affichage de l'IA */}
          {aiSuggestion && (
            <div className="mt-4 p-4 bg-white rounded-lg border-l-4 border-yellow-500 text-sm italic text-gray-700 animate-fade-in">
              <p className="font-bold not-italic text-yellow-700 mb-1">💡 Suggestion IA :</p>
              <div className="whitespace-pre-wrap">{aiSuggestion}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}