'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSales } from '@/store/slices/salesSlice';

export default function SalesTable() {
  const dispatch = useDispatch();

  const { items: sales, status } = useSelector((state) => state.sales);

  // Fetch UNE SEULE FOIS
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSales());
    }
  }, [status, dispatch]);

  return (
    <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-lg overflow-hidden border border-neutral-200 dark:border-neutral-800">
      
      {/* Header */}
      <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
          Dernières ventes
        </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-neutral-100 dark:bg-neutral-900">
            <tr>
              <th className="px-6 py-4 text-left">Produit</th>
              <th className="px-6 py-4 text-left">Catégorie</th>
              <th className="px-6 py-4 text-left">Quantité</th>
              <th className="px-6 py-4 text-left">Prix unitaire</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-right">Total</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {status === 'loading' && (
              <tr>
                <td colSpan="6" className="px-6 py-6 text-center">
                  Chargement...
                </td>
              </tr>
            )}

            {status === 'succeeded' && sales.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-6 text-center">
                  Aucune vente trouvée
                </td>
              </tr>
            )}

            {status === 'succeeded' &&
              sales.map((sale) => {
                const total =
                  (sale.quantity_sold ?? 0) * (sale.unit_price ?? 0);

                return (
                  <tr key={sale.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-900">
                    <td className="px-6 py-4">{sale.product_name}</td>
                    <td className="px-6 py-4">{sale.category_name}</td>
                    <td className="px-6 py-4">{sale.quantity_sold}</td>
                    <td className="px-6 py-4">{sale.unit_price} MAD</td>
                    <td className="px-6 py-4">{sale.sale_date}</td>
                    <td className="px-6 py-4 text-right font-semibold">
                      {total} MAD
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
