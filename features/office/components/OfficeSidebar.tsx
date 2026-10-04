'use client';

import Image from 'next/image';
import Link from 'next/link';

import { usePathname } from 'next/navigation';

import { useTranslations } from 'next-intl';

import { officeNavigationByRole } from './OfficeUserMenu';

import { OfficeNavigationList } from './OfficeNavigationList';

import type { OfficeRole } from '../types';

type OfficeSidebarProps = {
  role: OfficeRole;
};

export function OfficeSidebar({ role }: OfficeSidebarProps) {
  const pathname = usePathname();

  const t = useTranslations('office.navigation');

  const navigation = officeNavigationByRole[role];

  return (
    <aside
      className="
        fixed
        inset-y-0
        left-0
        z-40

        hidden
        w-[296px]
        flex-col

        border-r
        border-default-200
        bg-background

        lg:flex
      "
    >
      <div
        className="
          flex
          h-[88px]
          shrink-0
          items-center
          px-5
        "
      >
        <Link href="/office">
          <Image
            src="/logo/logo.svg"
            alt="Forever Life"
            width={156}
            height={56}
            priority
            className="
              h-auto
              w-[156px]
            "
          />
        </Link>
      </div>

      <nav
        className="
          flex-1
          overflow-y-auto
          px-3
          pb-6
        "
      >
        <div
          className="
            mb-4
            px-3
            text-[11px]
            font-medium
            uppercase
            tracking-wide
            text-default-400
          "
        >
          {t('menu')}
        </div>

        <OfficeNavigationList items={navigation.sidebar} pathname={pathname} />
      </nav>
    </aside>
  );
}
