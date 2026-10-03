import { PartnerStatusCode } from '../partner-status/types';

export type RequirementProgress = {
  current: number;
  required: number;
};

export type StatusPartner = {
  publicId: string;

  firstName: string;
  lastName: string;

  statusCode: PartnerStatusCode;
};

export type StatusRequirement = {
  code: PartnerStatusCode;

  volume: RequirementProgress;

  partners: RequirementProgress & {
    items: StatusPartner[];
  };
};

export type StatusOverview = {
  leftVolume: number;
  rightVolume: number;

  statuses: StatusRequirement[];
};

export type StatusState =
  | 'achieved'
  | 'current'
  | 'locked';