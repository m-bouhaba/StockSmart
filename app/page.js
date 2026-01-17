'use client';

import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import StatsCards from '@/components/dashboard/StatsCards';
import SalesBarChart from '@/components/dashboard/SalesBarChart';
import SalesPieChart from '@/components/dashboard/SalesPieChart';
import AiAnalysis from '@/components/dashboard/AiAnalysis';
import StockRecommendation from '@/components/dashboard/StockRecommendation';
import SalesTable from '@/components/dashboard/SalesTable';

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-[#0A0A0A] dark:to-[#1A1A1A]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Tableau de bord" />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <StatsCards />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SalesBarChart />
              <SalesPieChart />
            </div>

            <AiAnalysis />
            <StockRecommendation />
            <SalesTable />
          </div>
        </main>
      </div>
    </div>
  );
}
