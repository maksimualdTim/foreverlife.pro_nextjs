export type OfficeRole =
  | 'partner'
  // | 'manager'
  // | 'storekeeper'
  // | 'accountant'
  | 'admin';

export type CurrentUser = {
  firstName: string;
  lastName: string;

  publicId: string;
  phone: string;

  balance: number;

  /**
   * Пока backend role не возвращает.
   * После подключения убрать optional.
   */
  role: OfficeRole;
};
