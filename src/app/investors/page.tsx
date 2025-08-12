import { investorsData } from '@/lib/data';
import { DashboardClientPage } from '@/components/dashboard-client-page';

export default function InvestorsPage() {
  return (
    <DashboardClientPage
      title="Investors"
      description="View summaries and detailed information for all investors."
      data={investorsData}
      searchable={true}
    />
  );
}
