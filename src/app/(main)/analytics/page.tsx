import { PageHeader } from '@/components/shared/page-header';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FraudOverTimeChart } from '@/components/analytics/fraud-over-time-chart';
import { ProbabilityDistributionChart } from '@/components/analytics/probability-distribution-chart';

const MetricCard = ({ title, value }: { title: string; value: string }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Analytics & Monitoring" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Precision" value="89.5%" />
        <MetricCard title="Recall" value="92.1%" />
        <MetricCard title="F1-Score" value="90.8%" />
        <MetricCard title="AUC" value="0.95" />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FraudOverTimeChart />
        <ProbabilityDistributionChart />
      </div>
    </div>
  );
}
