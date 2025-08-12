import { cmsfData } from '@/lib/data';
import { DashboardClientPage } from '@/components/dashboard-client-page';

export default function CmsfPage() {
  return (
    <DashboardClientPage
      title="Capital Market Stabilization Fund (CMSF)"
      description="Track the performance and specifics of the stabilization fund."
      data={cmsfData}
      searchable={false}
    />
  );
}
