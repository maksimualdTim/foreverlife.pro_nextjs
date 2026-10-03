import type { StatusOverview } from '../types';

const MOCK_DELAY = 450;

const mockStatus: StatusOverview = {
  leftVolume: 28_450,
  rightVolume: 21_780,

  statuses: [
    {
      code: 'partner',

      volume: {
        current: 1_000,
        required: 1_000,
      },

      partners: {
        current: 2,
        required: 2,

        items: [
          {
            publicId: 'AL20CD02',
            firstName: 'Алишер',
            lastName: 'Каримов',
            statusCode: 'partner',
          },
          {
            publicId: 'MK30EF03',
            firstName: 'Малика',
            lastName: 'Рахимова',
            statusCode: 'prime',
          },
        ],
      },
    },

    {
      code: 'prime',

      volume: {
        current: 5_000,
        required: 5_000,
      },

      partners: {
        current: 3,
        required: 3,

        items: [
          {
            publicId: 'AL20CD02',
            firstName: 'Алишер',
            lastName: 'Каримов',
            statusCode: 'partner',
          },
          {
            publicId: 'MK30EF03',
            firstName: 'Малика',
            lastName: 'Рахимова',
            statusCode: 'prime',
          },
          {
            publicId: 'TN40GH04',
            firstName: 'Темур',
            lastName: 'Назаров',
            statusCode: 'partner',
          },
        ],
      },
    },

    {
      code: 'gold',

      volume: {
        current: 8_750,
        required: 15_000,
      },

      partners: {
        current: 3,
        required: 5,

        items: [
          {
            publicId: 'AL20CD02',
            firstName: 'Алишер',
            lastName: 'Каримов',
            statusCode: 'partner',
          },
          {
            publicId: 'MK30EF03',
            firstName: 'Малика',
            lastName: 'Рахимова',
            statusCode: 'prime',
          },
          {
            publicId: 'TN40GH04',
            firstName: 'Темур',
            lastName: 'Назаров',
            statusCode: 'partner',
          },
        ],
      },
    },

    {
      code: 'leader',

      volume: {
        current: 8_750,
        required: 30_000,
      },

      partners: {
        current: 1,
        required: 3,

        items: [
          {
            publicId: 'MK30EF03',
            firstName: 'Малика',
            lastName: 'Рахимова',
            statusCode: 'prime',
          },
        ],
      },
    },
    {
      code: 'silver',

      volume: {
        current: 8_750,
        required: 60_000,
      },

      partners: {
        current: 1,
        required: 3,

        items: [
          {
            publicId: 'MK30EF03',
            firstName: 'Малика',
            lastName: 'Рахимова',
            statusCode: 'prime',
          },
        ],
      },
    },
  ],
};

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function getStatusOverview(): Promise<StatusOverview> {
  await delay(MOCK_DELAY);

  return structuredClone(mockStatus);
}
