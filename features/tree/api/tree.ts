import {
  createEmptyTreeSlot,
  createPlacedPartnerNode,
} from '../lib/normalizeTree';

import type {
  PartnerTreeNode,
  TreeSearchResult,
  TreeSide,
} from '../types';

export const MOCK_CURRENT_USER_PUBLIC_ID =
  'RN10AB01';

const MOCK_IS_PLACED = true;

const MOCK_DIRECTORY: TreeSearchResult[] = [
  {
    publicId: 'RN10AB01',
    firstName: 'Рано',
    lastName: 'Хамроева',
  },
  {
    publicId: 'AL20CD02',
    firstName: 'Алишер',
    lastName: 'Ахмедов',
  },
  {
    publicId: 'MK30EF03',
    firstName: 'Малика',
    lastName: 'Абдуллаева',
  },
  {
    publicId: 'JK40GH04',
    firstName: 'Жахонгир',
    lastName: 'Каримов',
  },
  {
    publicId: 'DN50KL05',
    firstName: 'Диана',
    lastName: 'Исмаилова',
  },
  {
    publicId: 'SH60MN06',
    firstName: 'Шерзод',
    lastName: 'Абдурахманов',
  },
];

let mockAvailablePartners: TreeSearchResult[] = [
  {
    publicId: 'DL70PQ01',
    firstName: 'Дилшод',
    lastName: 'Рахимов',
  },
  {
    publicId: 'MD80RS02',
    firstName: 'Мадина',
    lastName: 'Хасанова',
  },
  {
    publicId: 'TM90TU03',
    firstName: 'Темур',
    lastName: 'Назаров',
  },
  {
    publicId: 'AZ11VW04',
    firstName: 'Азиза',
    lastName: 'Каримова',
  },
];

type TreePlacementResponse = {
  placed: boolean;
};

type PlaceTreePartnerInput = {
  parentPublicId: string;
  side: TreeSide;
  partnerPublicId: string;
};

function delay(
  milliseconds: number,
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

function findPartner(
  publicId: string,
): TreeSearchResult {
  return (
    MOCK_DIRECTORY.find(
      (partner) =>
        partner.publicId === publicId,
    ) ?? {
      publicId,
      firstName: 'Партнёр',
      lastName: publicId,
    }
  );
}

function createMockTree(
  rootPublicId: string,
): PartnerTreeNode {
  const rootPartner =
    findPartner(rootPublicId);

  const leftPublicId = 'AL20CD02';
  const rightPublicId = 'MK30EF03';

  const leftLeftPublicId = 'SH60MN06';
  const leftRightPublicId = 'DN50KL05';
  const rightLeftPublicId = 'JK40GH04';

  const leftLeft: PartnerTreeNode = {
    publicId: leftLeftPublicId,

    firstName: 'Шерзод',
    lastName: 'Абдурахманов',

    sponsorPublicId: leftPublicId,

    leftBranchPublicId: null,
    rightBranchPublicId: null,

    leftVolume: 1300,
    rightVolume: 850,

    packageName: 'Start',

    registeredAt:
      '2026-06-04T00:00:00Z',

    status: {
      name: 'Emerald',
      code: 'emerald',
    },

    isExpanded: false,

    children: [
      createEmptyTreeSlot(
        leftLeftPublicId,
        'left',
      ),
      createEmptyTreeSlot(
        leftLeftPublicId,
        'right',
      ),
    ],
  };

  const leftRight: PartnerTreeNode = {
    publicId: leftRightPublicId,

    firstName: 'Диана',
    lastName: 'Исмаилова',

    sponsorPublicId: leftPublicId,

    leftBranchPublicId: null,
    rightBranchPublicId: null,

    leftVolume: 2400,
    rightVolume: 1100,

    packageName: 'Business',

    registeredAt:
      '2026-05-17T00:00:00Z',

    status: {
      name: 'Brilliant',
      code: 'brilliant',
    },

    isExpanded: false,

    children: [
      createEmptyTreeSlot(
        leftRightPublicId,
        'left',
      ),
      createEmptyTreeSlot(
        leftRightPublicId,
        'right',
      ),
    ],
  };

  const rightLeft: PartnerTreeNode = {
    publicId: rightLeftPublicId,

    firstName: 'Жахонгир',
    lastName: 'Каримов',

    sponsorPublicId: rightPublicId,

    leftBranchPublicId: null,
    rightBranchPublicId: null,

    leftVolume: 900,
    rightVolume: 1800,

    packageName: 'Start',

    registeredAt:
      '2026-07-08T00:00:00Z',

    status: {
      name: 'Partner',
      code: 'partner',
    },

    isExpanded: false,

    children: [
      createEmptyTreeSlot(
        rightLeftPublicId,
        'left',
      ),
      createEmptyTreeSlot(
        rightLeftPublicId,
        'right',
      ),
    ],
  };

  const left: PartnerTreeNode = {
    publicId: leftPublicId,

    firstName: 'Алишер',
    lastName: 'Ахмедов',

    sponsorPublicId: rootPublicId,

    leftBranchPublicId:
      leftLeftPublicId,

    rightBranchPublicId:
      leftRightPublicId,

    leftVolume: 7400,
    rightVolume: 3900,

    packageName: 'Premium',

    registeredAt:
      '2026-02-15T00:00:00Z',

    status: {
      name: 'Prime',
      code: 'prime',
    },

    isExpanded: true,

    children: [
      {
        type: 'partner',
        side: 'left',
        node: leftLeft,
      },
      {
        type: 'partner',
        side: 'right',
        node: leftRight,
      },
    ],
  };

  const right: PartnerTreeNode = {
    publicId: rightPublicId,

    firstName: 'Малика',
    lastName: 'Абдуллаева',

    sponsorPublicId: rootPublicId,

    leftBranchPublicId:
      rightLeftPublicId,

    rightBranchPublicId: null,

    leftVolume: 5100,
    rightVolume: 2900,

    packageName: 'Business',

    registeredAt:
      '2026-03-21T00:00:00Z',

    status: {
      name: 'Partner',
      code: 'partner',
    },

    isExpanded: true,

    children: [
      {
        type: 'partner',
        side: 'left',
        node: rightLeft,
      },

      createEmptyTreeSlot(
        rightPublicId,
        'right',
      ),
    ],
  };

  return {
    publicId:
      rootPartner.publicId,

    firstName:
      rootPartner.firstName,

    lastName:
      rootPartner.lastName,

    sponsorPublicId: null,

    leftBranchPublicId:
      leftPublicId,

    rightBranchPublicId:
      rightPublicId,

    leftVolume: 15400,
    rightVolume: 12850,

    packageName: 'Premium',

    registeredAt:
      '2025-11-08T00:00:00Z',

    status: {
      name: 'Prime',
      code: 'prime',
    },

    isExpanded: true,

    children: [
      {
        type: 'partner',
        side: 'left',
        node: left,
      },
      {
        type: 'partner',
        side: 'right',
        node: right,
      },
    ],
  };
}

export async function getTreePlacement(): Promise<TreePlacementResponse> {
  return {
    placed: MOCK_IS_PLACED,
  };
}

export async function getTree(
  rootPublicId: string,
): Promise<PartnerTreeNode> {
  await delay(450);

  return createMockTree(
    rootPublicId,
  );
}

export async function searchTreePartners(
  query: string,
): Promise<TreeSearchResult[]> {
  await delay(250);

  const normalized =
    query
      .trim()
      .toLocaleLowerCase('ru-RU');

  if (!normalized) {
    return [];
  }

  return MOCK_DIRECTORY.filter(
    (partner) => {
      const fullName =
        `${partner.firstName} ${partner.lastName}`
          .toLocaleLowerCase(
            'ru-RU',
          );

      return (
        fullName.includes(
          normalized,
        ) ||
        partner.publicId
          .toLocaleLowerCase()
          .includes(normalized)
      );
    },
  );
}

export async function getAvailableTreePartners(): Promise<
  TreeSearchResult[]
> {
  await delay(250);

  return mockAvailablePartners.map(
    (partner) => ({
      ...partner,
    }),
  );
}

export async function placeTreePartner(
  input: PlaceTreePartnerInput,
): Promise<PartnerTreeNode> {
  await delay(600);

  const partner =
    mockAvailablePartners.find(
      (item) =>
        item.publicId ===
        input.partnerPublicId,
    );

  if (!partner) {
    throw new Error(
      'Partner is not available for placement',
    );
  }

  const placedPartner =
    createPlacedPartnerNode(
      partner,
      input.parentPublicId,
    );

  mockAvailablePartners =
    mockAvailablePartners.filter(
      (item) =>
        item.publicId !==
        input.partnerPublicId,
    );

  return placedPartner;
}