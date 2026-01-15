'use client';

import { useSelector } from 'react-redux';
import { selectSalesByCategory } from '@/store/slices/selectors';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer
} from 'recharts';

const COLORS = ['#6366f1', '#22c55e', '#f97316', '#ec4899'];

export default function SalesPieChart() {
  const data = useSelector(selectSalesByCategory);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="font-bold mb-4">Répartition des ventes</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} dataKey="quantity" nameKey="category">
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
