import { TREE_STATUS_ICONS } from '../constants';
import { PartnerStatusCode } from '../types';

export default function getStatusIconUrl(code: PartnerStatusCode): string {
  return TREE_STATUS_ICONS[code] ?? TREE_STATUS_ICONS.partner;
}
