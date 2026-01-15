'use client';

import { useSelector } from 'react-redux';
import {
  selectTotalStock,
  selectStockValue,
  selectTotalSales,
  selectTotalRevenue
} from '@/store/slices/selectors';

export default function StatsCards() {
  const totalStock = useSelector(selectTotalStock);
  const stockValue = useSelector(selectStockValue);
  const totalSales = useSelector(selectTotalSales);
  const totalRevenue = useSelector(selectTotalRevenue);

  const Card = ({ title, value }) => (
    <div className="bg-white rounded-xl p-4 shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card title="Stock total" value={totalStock} />
      <Card title="Valeur du stock (€)" value={stockValue} />
      <Card title="Produits vendus" value={totalSales} />
      <Card title="Chiffre d'affaires (€)" value={totalRevenue} />
    </div>
  );
}
