'use client';
import { useSelector } from 'react-redux';
import { selectTotalSales, selectTotalRevenue } from '../store/slices/selectors';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function SalesChart() {
  const totalSales = useSelector(selectTotalSales);
  const totalRevenue = useSelector(selectTotalRevenue);

  // Pour un exemple simple : un graphique bar montrant ventes vs revenue
  const data = [
    { name: 'Produits vendus', value: totalSales },
    { name: 'Valeur totale', value: totalRevenue }
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#4F46E5" />
      </BarChart>
    </ResponsiveContainer>
  );
}
