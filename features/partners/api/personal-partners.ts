import { api } from '@/api/client';
import type {
  PersonalPartnersParams,
  PersonalPartnersResponse,
} from '../types';

export async function getPersonalPartners({
  page,
  perPage,
  query = '',
}: PersonalPartnersParams): Promise<PersonalPartnersResponse> {
  return api.get<PersonalPartnersResponse>(
    `/api/v1/tree/personal-partners?page=${page}&per_page=${perPage}&q=${query}`
  );
}
