import { getStatusOverview } from '@/features/status/api/status';

import { StatusDashboard } from '@/features/status/components/StatusDashboard';

export default async function StatusPage() {
  const status = await getStatusOverview();

  return <StatusDashboard status={status} />;
}
