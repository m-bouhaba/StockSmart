'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Package, Plus } from 'lucide-react';

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('Dashboard');

  const navigationItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Produits', href: '/products', icon: Package },
    { name: 'Ajouter produit', href: '/products/new', icon: Plus },
  ];

  return (
    <aside className="w-60 min-h-screen bg-[#FAFBFC] dark:bg-[#1A1A1A] border-r border-[#E8EBF0] dark:border-[#2A2A2A] flex flex-col">
      
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-xl flex items-center justify-center">
          <Package size={20} className="text-white" />
        </div>
        <span className="text-xl font-bold text-[#1E293B] dark:text-white font-sora">
          StockSmart
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setActiveItem(item.name)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-500 to-purple-400 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#262626] hover:text-slate-900 dark:hover:text-white'
                }
              `}
            >
              <Icon size={20} />
              <span className="text-sm font-medium font-inter">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#E8EBF0] dark:border-[#2A2A2A] text-center text-xs text-slate-400">
        © 2026 StockSmart
      </div>
    </aside>
  );
}
