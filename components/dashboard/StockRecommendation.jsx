'use client';

import { useSelector } from 'react-redux';
import { selectLowStockProducts } from '@/store/slices/selectors';

export default function StockRecommendation() {
  const lowStock = useSelector(selectLowStockProducts);

  return (
    <div className="bg-yellow-50 p-6 rounded-xl">
      <h2 className="font-bold mb-2">Réapprovisionnement</h2>

      {lowStock.length === 0 ? (
        <p>Stock optimal 👍</p>
      ) : (
        <ul className="list-disc ml-6">
          {lowStock.map(p => (
            <li key={p.id}>
              {p.name} — {p.quantity} restants
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
