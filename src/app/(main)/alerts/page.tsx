import { AlertsTable } from '@/components/alerts/alerts-table';
import { PageHeader } from '@/components/shared/page-header';

export default function AlertsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Alerts" />
      <AlertsTable />
    </div>
  );
}
