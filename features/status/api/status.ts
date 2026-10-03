import { api } from '@/api/client';
import type { StatusOverview } from '../types';

export async function getStatusOverview(): Promise<StatusOverview> {
  return api.get<StatusOverview>('/api/v1/tree/status');
}
