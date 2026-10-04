import { api } from '@/api/client';

import type { CurrentUser, OfficeRole } from '../types';

type CurrentUserResponse = {
  first_name: string;
  last_name: string;
  public_id: string;
  phone: string;
  role: OfficeRole;
  balance: number;
};
export const CURRENT_USER_KEY = '/api/v1/users/me';

export async function getCurrentUser(): Promise<CurrentUser> {
  const user = await api.get<CurrentUserResponse>(CURRENT_USER_KEY);

  return {
    firstName: user.first_name,
    lastName: user.last_name,
    publicId: user.public_id,
    phone: user.phone,
    balance: user.balance,
    role: user.role,
  };
}
