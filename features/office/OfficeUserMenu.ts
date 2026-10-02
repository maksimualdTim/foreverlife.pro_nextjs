import type { LucideIcon } from 'lucide-react';

import {
  BadgeDollarSign,
  CircleUserRound,
  ClipboardCheck,
  FileClock,
  History,
  Network,
  Settings,
  ShoppingBasket,
  Store,
  WalletCards,
} from 'lucide-react';

export type OfficeNavigationItem = {
  labelKey: string;
  href?: string;
  icon: LucideIcon;
  badgeKey?: string;
  children?: OfficeNavigationItem[];
};

export const officeNavigation: OfficeNavigationItem[] = [
  {
    labelKey: 'expectedPayouts',
    href: '/office',
    icon: BadgeDollarSign,
  },
  {
    labelKey: 'balance',
    href: '/office/balance',
    icon: WalletCards,
  },
  {
    labelKey: 'tree',
    icon: Network,
    children: [
      {
        labelKey: 'structure',
        href: '/office/tree',
        icon: Network,
      },
      {
        labelKey: 'partners',
        href: '/office/partners',
        icon: CircleUserRound,
      },
    ],
  },
  {
    labelKey: 'store',
    href: '/office/store',
    icon: Store,
  },
  {
    labelKey: 'status',
    href: '/office/status',
    icon: ClipboardCheck,
  },
  {
    labelKey: 'verification',
    href: '/office/verification',
    icon: FileClock,
  },
  {
    labelKey: 'withdrawals',
    href: '/office/withdrawals',
    icon: WalletCards,
  },
  {
    labelKey: 'foreverPlus',
    icon: ShoppingBasket,
    badgeKey: 'new',
    children: [
      {
        labelKey: 'foreverPlus',
        href: '/office/forever-plus',
        icon: ShoppingBasket,
      },
      {
        labelKey: 'myBonuses',
        href: '/office/forever-plus/bonuses',
        icon: BadgeDollarSign,
      },
    ],
  },
  {
    labelKey: 'orderHistory',
    href: '/office/orders',
    icon: History,
  },
  {
    labelKey: 'settings',
    href: '/office/settings',
    icon: Settings,
  },
];
