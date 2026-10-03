import { PARTNER_STATUS_ICONS } from '@/features/partner-status/constants';
import { PartnerStatusCode } from '@/features/partner-status/types';

export default function getStatusIconUrl(code: PartnerStatusCode): string {
  return PARTNER_STATUS_ICONS[code] ?? PARTNER_STATUS_ICONS.partner;
}
