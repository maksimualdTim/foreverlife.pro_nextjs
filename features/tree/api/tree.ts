import { api } from '@/api/client';
import {
  createPlacedPartnerNode,
  normalizeTreeNode,
} from '../lib/normalizeTree';

import type { PartnerTreeNode, TreeSearchResult, TreeSide } from '../types';
import { TreeApiNode } from './types';

export const MOCK_CURRENT_USER_PUBLIC_ID = 'RN10AB01';

const MOCK_IS_PLACED = true;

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

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

export async function getTreePlacement(): Promise<TreePlacementResponse> {
  return {
    placed: MOCK_IS_PLACED,
  };
}

export async function getTree(
  publicId: string,
  depth = 3
): Promise<PartnerTreeNode> {
  const response = await api.get<TreeApiNode>(
    `/api/v1/tree/${publicId}?depth=${depth}`
  );

  return normalizeTreeNode(response);
}

export async function searchTreePartners(
  query: string
): Promise<TreeSearchResult[]> {
  return api.get<TreeSearchResult[]>(`/api/v1/tree/search?q=${query}`);
}

export async function getAvailableTreePartners(): Promise<TreeSearchResult[]> {
  await delay(250);

  return mockAvailablePartners.map((partner) => ({
    ...partner,
  }));
}

export async function placeTreePartner(
  input: PlaceTreePartnerInput
): Promise<PartnerTreeNode> {
  await delay(600);

  const partner = mockAvailablePartners.find(
    (item) => item.publicId === input.partnerPublicId
  );

  if (!partner) {
    throw new Error('Partner is not available for placement');
  }

  const placedPartner = createPlacedPartnerNode(partner, input.parentPublicId);

  mockAvailablePartners = mockAvailablePartners.filter(
    (item) => item.publicId !== input.partnerPublicId
  );

  return placedPartner;
}
