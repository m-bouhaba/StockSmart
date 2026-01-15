'use client';

import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-8">
        StockSmart
      </h2>

      <nav className="space-y-4">
        <Link href="/" className="block hover:text-purple-400">
          Dashboard
        </Link>
        <Link href="/products" className="block hover:text-purple-400">
          Produits
        </Link>
      </nav>
    </aside>
  );
}
