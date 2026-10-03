import { PartnerStatus } from '../partner-status/types';

export type TreeSide = 'left' | 'right';

export type EmptyTreeSlot = {
  type: 'empty';
  parentPublicId: string;
  side: TreeSide;
};

export type PartnerTreeSlot = {
  type: 'partner';
  side: TreeSide;
  node: PartnerTreeNode;
};

export type BinaryTreeSlot = EmptyTreeSlot | PartnerTreeSlot;

export type PartnerTreeNode = {
  publicId: string;

  firstName: string;
  lastName: string;

  sponsorPublicId: string | null;

  leftBranchPublicId: string | null;
  rightBranchPublicId: string | null;

  leftVolume: number;
  rightVolume: number;

  packageName: string | null;

  registeredAt: string | null;

  status: PartnerStatus;

  isExpanded: boolean;

  /**
   * Tells frontend whether the children for this node
   * have already been resolved.
   *
   * This is NOT a backend field.
   */
  childrenLoaded: boolean;

  children: BinaryTreeSlot[];
};

export type TreePlacementTarget = {
  parentPublicId: string;
  side: TreeSide;
};

export type TreeSearchResult = {
  publicId: string;
  firstName: string;
  lastName: string;
};
