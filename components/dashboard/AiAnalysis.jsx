'use client';

import { useSelector } from 'react-redux';
import { selectSalesByCategory } from '@/store/slices/selectors';
import { generateSalesInsight } from '@/lib/aiAnalysis';

export default function AiAnalysis() {
  const data = useSelector(selectSalesByCategory);
  const insight = generateSalesInsight(data);

  return (
    <div className="bg-purple-50 p-6 rounded-xl">
      <h2 className="font-bold mb-2">Analyse IA</h2>
      <p>{insight}</p>
    </div>
  );
}
