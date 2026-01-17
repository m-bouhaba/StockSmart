'use client';

import { useSelector } from 'react-redux';
import {
  selectTotalStock,
  selectStockValue,
  selectTotalSales,
  selectTotalRevenue,
} from '@/store/slices/selectors';

import {
  Package,
  DollarSign,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react';

export default function StatsCards() {
  const totalStock = useSelector(selectTotalStock);
  const stockValue = useSelector(selectStockValue);
  const totalSales = useSelector(selectTotalSales);
  const totalRevenue = useSelector(selectTotalRevenue);

  const Card = ({
    title,
    value,
    subtitle,
    icon: Icon,
    gradient,
    borderColor,
    badge,
    badgeBg,
  badgeText,
  }) => (
    <div
      className={`bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-lg p-6 border-l-4 ${borderColor} hover:shadow-xl transition-all`}
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}
        >
          <Icon size={24} className="text-white" strokeWidth={2} />
        </div>

        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${badgeBg} ${badgeText}`}>
          {badge}
        </span>
      </div>

      <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-1 font-sora">
        {value}
      </h3>

      <p className="text-sm text-neutral-600 dark:text-neutral-400 font-inter">
        {subtitle}
      </p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card
        title="Stock total"
        value={totalStock}
        subtitle="Produits en stock"
        icon={Package}
        badge="Stock"
        gradient="from-purple-500 to-purple-600"
        borderColor="border-purple-500"
        badgeBg="bg-purple-100 dark:bg-purple-900/30"
        badgeText="text-purple-700 dark:text-purple-300"
      />

      <Card
        title="Valeur du stock"
        value={`${stockValue} €`}
        subtitle="Valeur totale du stock"
        icon={DollarSign}
        badge="Valeur"
        gradient="from-cyan-500 to-cyan-600"
        borderColor="border-cyan-500"
        badgeBg="bg-cyan-100 dark:bg-cyan-900/30"
        badgeText="text-cyan-700 dark:text-cyan-300"
      />

      <Card
        title="Produits vendus"
        value={totalSales}
        subtitle="Unités vendues"
        icon={ShoppingCart}
        badge="Ventes"
        gradient="from-rose-500 to-rose-600"
        borderColor="border-rose-500"
        badgeBg="bg-rose-100 dark:bg-rose-900/30"
        badgeText="text-rose-700 dark:text-rose-300"
        
      />

      <Card
        title="Chiffre d'affaires"
        value={`${totalRevenue} €`}
        subtitle="Revenus totaux"
        icon={TrendingUp}
        badge="Revenus"
        gradient="from-emerald-500 to-emerald-600"
        borderColor="border-emerald-500"
        badgeBg="bg-emerald-100 dark:bg-emerald-900/30"
        badgeText="text-emerald-700 dark:text-emerald-300"
      />
    </div>
  );
}
