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
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Header title="Dashboard" />
        <main className="p-6 space-y-8">
          <StatsCards />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SalesBarChart />
            <SalesPieChart />
          </div>
          <AiAnalysis />
          <StockRecommendation />
          <SalesTable />
        </main>
      </div>
    </div>
  );
}
