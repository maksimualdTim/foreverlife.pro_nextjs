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
  label: string;
  href?: string;
  icon: LucideIcon;
  badge?: string;
  children?: OfficeNavigationItem[];
};

export const officeNavigation: OfficeNavigationItem[] = [
  {
    label: 'Ожидаемые выплаты',
    href: '/office',
    icon: BadgeDollarSign,
  },
  {
    label: 'Баланс',
    href: '/office/balance',
    icon: WalletCards,
  },
  {
    label: 'Дерево',
    icon: Network,
    children: [
      {
        label: 'Структура',
        href: '/office/tree/full',
        icon: Network,
      },
      {
        label: 'Партнёры',
        href: '/office/partners',
        icon: CircleUserRound,
      },
    ],
  },
  {
    label: 'Магазин',
    href: '/office/store',
    icon: Store,
  },
  {
    label: 'Статус',
    href: '/office/status',
    icon: ClipboardCheck,
  },
  {
    label: 'Верификация',
    href: '/office/verification',
    icon: FileClock,
  },
  {
    label: 'Заявки на вывод средств',
    href: '/office/withdrawals',
    icon: WalletCards,
  },
  {
    label: 'Forever Plus',
    icon: ShoppingBasket,
    badge: 'NEW',
    children: [
      {
        label: 'Forever Plus',
        href: '/office/forever-plus',
        icon: ShoppingBasket,
      },
      {
        label: 'Мои бонусы',
        href: '/office/forever-plus/bonuses',
        icon: BadgeDollarSign,
      },
    ],
  },
  {
    label: 'История заказов',
    href: '/office/orders',
    icon: History,
  },
  {
    label: 'Настройки',
    href: '/office/settings',
    icon: Settings,
  },
];
