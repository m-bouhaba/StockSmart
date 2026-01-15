'use client';

import { useSelector } from 'react-redux';

export default function SalesTable() {
  const sales = useSelector(state => state.sales.items);

  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Produit</th>
            <th className="p-3">Quantité</th>
            <th className="p-3">Prix</th>
          </tr>
        </thead>
        <tbody>
          {sales.map(sale => (
            <tr key={sale.id} className="border-t">
              <td className="p-3">{sale.productName}</td>
              <td className="p-3 text-center">{sale.quantity}</td>
              <td className="p-3 text-center">{sale.unitPrice} €</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
