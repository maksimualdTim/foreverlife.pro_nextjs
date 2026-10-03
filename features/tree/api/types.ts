import type { PartnerStatus } from '@/features/partner-status/types';

export type TreeApiPosition = 'left' | 'right';

export type TreeApiChild = {
  position: TreeApiPosition;

  node: TreeApiNode | null;
};

export type TreeApiNode = {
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

  children: TreeApiChild[];
};
