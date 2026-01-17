'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowUpDown, Filter } from 'lucide-react';

export default function SalesTable({
  categories = [],
  toggleSort = () => {},
  formatCurrency = (v) => (v ? v.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }) : '0 €'),
  formatDate = (dateString) => (dateString ? new Date(dateString).toLocaleDateString('fr-FR') : '-'),
  getCategoryColor = () => 'bg-gray-100 text-gray-700',
  salesLoading = false
}) {
  const sales = useSelector((state) => state.sales.items || []);
  const [selectedCategory, setSelectedCategory] = useState('');

  // Filtrer les ventes par catégorie sélectionnée
  const filteredSales = selectedCategory
    ? sales.filter((s) => s.category_name === categories.find((c) => c.id === selectedCategory)?.name)
    : sales;

  return (
    <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-lg overflow-hidden border border-neutral-200 dark:border-neutral-800">
      {/* Header */}
      <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white font-sora">
            Dernières ventes
          </h2>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-neutral-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border-2 border-neutral-200 dark:border-neutral-700 rounded-lg focus:border-purple-500 focus:outline-none bg-white dark:bg-[#262626] text-neutral-700 dark:text-neutral-300 transition-all font-inter"
              >
                <option value="">Toutes les catégories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-purple-50 to-cyan-50 dark:from-purple-900/20 dark:to-cyan-900/20">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300 font-inter">
                Produit
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300 font-inter">
                Catégorie
              </th>
              <th
                className="px-6 py-4 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300 cursor-pointer hover:text-purple-600 transition-colors font-inter"
                onClick={() => toggleSort('quantity_sold')}
              >
                <div className="flex items-center gap-2">
                  Quantité
                  <ArrowUpDown size={16} />
                </div>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300 font-inter">
                Prix unitaire
              </th>
              <th
                className="px-6 py-4 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300 cursor-pointer hover:text-purple-600 transition-colors font-inter"
                onClick={() => toggleSort('sale_date')}
              >
                <div className="flex items-center gap-2">
                  Date
                  <ArrowUpDown size={16} />
                </div>
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-neutral-700 dark:text-neutral-300 font-inter">
                Total
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {salesLoading ? (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-neutral-600 dark:text-neutral-400 font-inter">
                  Chargement...
                </td>
              </tr>
            ) : filteredSales.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-neutral-600 dark:text-neutral-400 font-inter">
                  Aucune vente trouvée
                </td>
              </tr>
            ) : (
              filteredSales.map((sale) => (
                <tr
                  key={sale.id}
                  className="hover:bg-neutral-50 dark:hover:bg-neutral-900/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-neutral-900 dark:text-white font-inter">
                    {sale.product_name || '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        getCategoryColor(sale.category_name || '')
                      }`}
                    >
                      {sale.category_name || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-neutral-900 dark:text-white font-inter">
                    {sale.quantity_sold ?? 0}
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-700 dark:text-neutral-300 font-inter">
                    {formatCurrency(sale.unit_price ?? 0)}
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-700 dark:text-neutral-300 font-inter">
                    {formatDate(sale.sale_date)}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-right text-neutral-900 dark:text-white font-inter">
                    {formatCurrency((sale.quantity_sold ?? 0) * (sale.unit_price ?? 0))}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
