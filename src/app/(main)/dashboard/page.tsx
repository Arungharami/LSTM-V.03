import { PageHeader } from '@/components/shared/page-header';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { TransactionsTable } from '@/components/dashboard/transactions-table';
import { Activity, AlertTriangle, BarChart, CreditCard } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Dashboard" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Transactions (24h)"
          value="4,205"
          description="+20.1% from last 24h"
          Icon={CreditCard}
        />
        <KpiCard
          title="Open Alerts"
          value="12"
          description="2 critical alerts"
          Icon={AlertTriangle}
          iconClassName="text-destructive"
        />
        <KpiCard
          title="Fraud Rate (24h)"
          value="1.2%"
          description="vs 0.8% previous period"
          Icon={BarChart}
        />
        <KpiCard
          title="Avg. Score (1h)"
          value="0.78"
          description="High risk activity detected"
          Icon={Activity}
        />
      </div>
      <div>
        <TransactionsTable />
      </div>
    </div>
  );
}
