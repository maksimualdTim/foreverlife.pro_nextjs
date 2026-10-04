import { api } from '@/api/client';
import type {
  PersonalPartner,
  PersonalPartnersParams,
  PersonalPartnersResponse,
} from '../types';

const MOCK_DELAY = 400;

const mockPartners: PersonalPartner[] = [
  {
    publicId: '55545',
    firstName: 'Муштарий',
    lastName: 'Зокирова',
    registeredAt: '2024-11-16T23:33:29+05:00',
  },
  {
    publicId: '1528693',
    firstName: 'Мадина',
    lastName: 'Саидова',
    registeredAt: '2024-11-17T18:30:42+05:00',
  },
  {
    publicId: '8641675',
    firstName: 'Ибрагимова',
    lastName: 'Барно',
    registeredAt: '2024-11-17T20:37:50+05:00',
  },
  {
    publicId: '7113335',
    firstName: 'Адхам',
    lastName: 'Эргашев',
    registeredAt: '2024-11-17T20:31:15+05:00',
  },
  {
    publicId: '5916585',
    firstName: 'Азиза',
    lastName: 'Бабакулова',
    registeredAt: '2024-11-17T14:05:55+05:00',
  },
  {
    publicId: '1450890',
    firstName: 'Зухра',
    lastName: 'Примбетова',
    registeredAt: '2024-11-17T12:41:03+05:00',
  },
  {
    publicId: '6979281',
    firstName: 'Зулфия',
    lastName: 'Эргашова',
    registeredAt: '2025-07-28T19:41:47+05:00',
  },
  {
    publicId: '1254906',
    firstName: 'Данияр',
    lastName: 'Габбасов',
    registeredAt: '2024-11-17T15:31:58+05:00',
  },
  {
    publicId: '7669305',
    firstName: 'Мархабо',
    lastName: 'Шарипова',
    registeredAt: '2024-11-18T16:21:47+05:00',
  },
  {
    publicId: '900821',
    firstName: 'Убай',
    lastName: 'Саидов',
    registeredAt: '2026-09-01T23:17:18+05:00',
  },
  {
    publicId: '745640',
    firstName: 'Нодира',
    lastName: 'Рашидова',
    registeredAt: '2026-09-02T18:02:32+05:00',
  },

  // дополнительные записи для проверки pagination

  {
    publicId: '1010001',
    firstName: 'Дилноза',
    lastName: 'Каримова',
    registeredAt: '2025-01-12T10:20:00+05:00',
  },
  {
    publicId: '1010002',
    firstName: 'Алишер',
    lastName: 'Рахимов',
    registeredAt: '2025-01-15T11:40:00+05:00',
  },
  {
    publicId: '1010003',
    firstName: 'Малика',
    lastName: 'Абдуллаева',
    registeredAt: '2025-02-01T09:15:00+05:00',
  },
  {
    publicId: '1010004',
    firstName: 'Темур',
    lastName: 'Назаров',
    registeredAt: '2025-02-11T14:00:00+05:00',
  },
  {
    publicId: '1010005',
    firstName: 'Шахноза',
    lastName: 'Юсупова',
    registeredAt: '2025-03-03T18:30:00+05:00',
  },
  {
    publicId: '1010006',
    firstName: 'Бахтиёр',
    lastName: 'Хамидов',
    registeredAt: '2025-03-17T16:10:00+05:00',
  },
  {
    publicId: '1010007',
    firstName: 'Нигора',
    lastName: 'Исмоилова',
    registeredAt: '2025-04-05T13:45:00+05:00',
  },
  {
    publicId: '1010008',
    firstName: 'Сардор',
    lastName: 'Алиев',
    registeredAt: '2025-04-21T12:25:00+05:00',
  },
  {
    publicId: '1010009',
    firstName: 'Мухлиса',
    lastName: 'Турсунова',
    registeredAt: '2025-05-02T17:50:00+05:00',
  },
  {
    publicId: '1010010',
    firstName: 'Фаррух',
    lastName: 'Салимов',
    registeredAt: '2025-05-19T08:40:00+05:00',
  },
];

function delay(ms = MOCK_DELAY): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function getPersonalPartners({
  page,
  perPage,
  query = '',
}: PersonalPartnersParams): Promise<PersonalPartnersResponse> {
  return api.get<PersonalPartnersResponse>(
    `/api/v1/tree/personal-partners?page=${page}&per_page=${perPage}&q=${query}`
  );
}
