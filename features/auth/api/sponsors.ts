import { api } from '@/api/client';

export type SponsorSearchItem = {
  id: number;
  public_id: string;
  phone: string;
  first_name: string;
  last_name: string;
};

export function searchSponsors(search: string, signal?: AbortSignal) {
  return api.get<SponsorSearchItem[]>('/api/v1/auth/sponsors', {
    query: {
      search,
    },

    signal,
  });
}
