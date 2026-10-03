import { TreeApiChild, TreeApiNode } from '../api/types';
import type {
  BinaryTreeSlot,
  EmptyTreeSlot,
  PartnerTreeNode,
  TreeSearchResult,
  TreeSide,
} from '../types';

export function createEmptySlots(parentPublicId: string): BinaryTreeSlot[] {
  return [
    {
      type: 'empty',
      side: 'left',
      parentPublicId,
    },
    {
      type: 'empty',
      side: 'right',
      parentPublicId,
    },
  ];
}
export function findNode(
  root: PartnerTreeNode,
  nodeId: string
): PartnerTreeNode | null {
  if (root.publicId === nodeId) {
    return root;
  }

  for (const slot of root.children) {
    if (slot.type !== 'partner') {
      continue;
    }

    const found = findNode(slot.node, nodeId);

    if (found) {
      return found;
    }
  }

  return null;
}

export function createEmptyTreeSlot(
  parentPublicId: string,
  side: TreeSide
): EmptyTreeSlot {
  return {
    type: 'empty',
    parentPublicId,
    side,
  };
}

export function createPlacedPartnerNode(
  partner: TreeSearchResult,
  parentPublicId: string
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
    childrenLoaded: true,

    children: [
      createEmptyTreeSlot(partner.publicId, 'left'),
      createEmptyTreeSlot(partner.publicId, 'right'),
    ],
  };
}

function normalizeChild(
  parentPublicId: string,
  child: TreeApiChild
): BinaryTreeSlot {
  if (!child.node) {
    return {
      type: 'empty',

      side: child.position,

      parentPublicId,
    };
  }

  return {
    type: 'partner',

    side: child.position,

    node: normalizeTreeNode(child.node),
  };
}

export function normalizeTreeNode(node: TreeApiNode): PartnerTreeNode {
  return {
    publicId: node.publicId,

    firstName: node.firstName,

    lastName: node.lastName,

    sponsorPublicId: node.sponsorPublicId,

    leftBranchPublicId: node.leftBranchPublicId,

    rightBranchPublicId: node.rightBranchPublicId,

    leftVolume: node.leftVolume,

    rightVolume: node.rightVolume,

    packageName: node.packageName,

    registeredAt: node.registeredAt,

    status: node.status,

    isExpanded: node.isExpanded,

    childrenLoaded: node.isExpanded,

    children: (node.children ?? []).map((child) =>
      normalizeChild(node.publicId, child)
    ),
  };
}
