'use client';

import { useSelector } from 'react-redux';
import { selectSalesByCategory } from '@/store/slices/selectors';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

export default function SalesBarChart() {
  const data = useSelector(selectSalesByCategory);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="font-bold mb-4">Ventes par catégorie</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="quantity" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
