export type TreeSide = 'left' | 'right';

export type PartnerStatusCode =
  | 'partner'
  | 'leader'
  | 'bronze'
  | 'silver'
  | 'gold'
  | 'platinum'
  | 'ruby'
  | 'emerald'
  | 'brilliant'
  | 'prime';

export type PartnerStatus = {
  code: PartnerStatusCode;
  name: string;
};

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
