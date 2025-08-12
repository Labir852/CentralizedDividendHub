import { regulatorsData } from '@/lib/data';
import { DashboardClientPage } from '@/components/dashboard-client-page';

export default function RegulatorsPage() {
  return (
    <DashboardClientPage
      title="Regulators"
      description="Access metrics and detailed information for regulatory bodies."
      data={regulatorsData}
      searchable={false}
    />
  );
}
