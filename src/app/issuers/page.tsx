import { issuersData } from '@/lib/data';
import { DashboardClientPage } from '@/components/dashboard-client-page';

export default function IssuersPage() {
  return (
    <DashboardClientPage
      title="Issuers"
      description="Monitor key metrics and investor details for issuers."
      data={issuersData}
      searchable={true}
    />
  );
}
