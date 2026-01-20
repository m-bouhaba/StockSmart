'use client';

import { useSelector } from 'react-redux';
import {
  Package,
  DollarSign,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react';

export default function StatsCards() {
  const products = useSelector((state) => state.products?.items || []);
  const sales = useSelector((state) => state.sales?.items || []);

  // Calculs simples et sûrs
  const totalStock = products.reduce(
    (sum, p) => sum + (p.quantity ?? 0),
    0
  );

  const stockValue = products.reduce(
    (sum, p) => sum + (p.quantity ?? 0) * (p.price ?? 0),
    0
  );

  const totalSales = sales.reduce(
    (sum, s) => sum + (s.quantity_sold ?? 0),
    0
  );

  const totalRevenue = sales.reduce(
    (sum, s) =>
      sum + (s.quantity_sold ?? 0) * (s.unit_price ?? 0),
    0
  );

  const Card = ({
    value,
    subtitle,
    icon: Icon,
    gradient,
    borderColor,
    badge,
    badgeBg,
    badgeText,
  }) => (
    <div className={`bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-lg p-6 border-l-4 ${borderColor}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          <Icon size={24} className="text-white" />
        </div>

        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${badgeBg} ${badgeText}`}>
          {badge}
        </span>
      </div>

      <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-1">
        {value}
      </h3>

      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        {subtitle}
      </p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card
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
        value={`${stockValue} MAD`}
        subtitle="Valeur du stock"
        icon={DollarSign}
        badge="Valeur"
        gradient="from-cyan-500 to-cyan-600"
        borderColor="border-cyan-500"
        badgeBg="bg-cyan-100 dark:bg-cyan-900/30"
        badgeText="text-cyan-700 dark:text-cyan-300"
      />

      <Card
        value={totalSales}
        subtitle="Produits vendus"
        icon={ShoppingCart}
        badge="Ventes"
        gradient="from-rose-500 to-rose-600"
        borderColor="border-rose-500"
        badgeBg="bg-rose-100 dark:bg-rose-900/30"
        badgeText="text-rose-700 dark:text-rose-300"
      />

      <Card
        value={`${totalRevenue} MAD`}
        subtitle="Chiffre d'affaires"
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
