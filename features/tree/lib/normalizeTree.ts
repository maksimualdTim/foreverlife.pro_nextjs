import type {
  EmptyTreeSlot,
  PartnerTreeNode,
  TreeSearchResult,
  TreeSide,
} from '../types';

export function createEmptyTreeSlot(
  parentPublicId: string,
  side: TreeSide,
): EmptyTreeSlot {
  return {
    type: 'empty',
    parentPublicId,
    side,
  };
}

export function createPlacedPartnerNode(
  partner: TreeSearchResult,
  parentPublicId: string,
): PartnerTreeNode {
  return {
    publicId: partner.publicId,

    firstName: partner.firstName,
    lastName: partner.lastName,

    sponsorPublicId: parentPublicId,

    leftBranchPublicId: null,
    rightBranchPublicId: null,

    leftVolume: 0,
    rightVolume: 0,

    packageName: 'Start',
    registeredAt: new Date().toISOString(),

    status: {
      code: 'partner',
      name: 'Partner',
    },

    isExpanded: true,

    children: [
      createEmptyTreeSlot(
        partner.publicId,
        'left',
      ),
      createEmptyTreeSlot(
        partner.publicId,
        'right',
      ),
    ],
  };
}