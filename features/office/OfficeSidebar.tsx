'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ChevronDown, X } from 'lucide-react';

import { officeNavigation, type OfficeNavigationItem } from './OfficeUserMenu';
import { useTranslations } from 'next-intl';

type OfficeSidebarProps = {
  isMobileOpen: boolean;
  onMobileClose: () => void;
};

type NavigationItemProps = {
  item: OfficeNavigationItem;
  pathname: string;
  onNavigate?: () => void;
};

function isItemActive(item: OfficeNavigationItem, pathname: string): boolean {
  if (item.href) {
    if (item.href === '/office') {
      return pathname === '/office';
    }

    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }

  return item.children?.some((child) => isItemActive(child, pathname)) ?? false;
}

function NavigationItem({ item, pathname, onNavigate }: NavigationItemProps) {
  const active = isItemActive(item, pathname);

  const hasChildren = !!item.children?.length;

  const [open, setOpen] = useState(active);

  const Icon = item.icon;

  const t = useTranslations(
    'office.navigation',
  );

  if (hasChildren) {
    return (
      <div>
        <button
          type="button"
          onClick={() => {
            setOpen((value) => !value);
          }}
          className={[
            'flex w-full items-center gap-3',
            'rounded-xl px-4 py-3',
            'text-left text-sm font-medium',
            'transition-colors duration-200',

            open || active
              ? 'bg-brand-action-soft text-brand-action'
              : [
                  'text-default-700',
                  'hover:bg-brand-action-soft/70',
                  'hover:text-brand-action',
                ].join(' '),
          ].join(' ')}
        >
          <Icon size={20} strokeWidth={1.8} className="shrink-0" />

          <span className="min-w-0 flex-1 truncate">{t(item.labelKey)}</span>

          {item.badgeKey && (
            <span
              className="
                rounded-full
                bg-brand-gold-soft
                px-2 py-0.5
                text-[10px]
                font-semibold
                text-brand-purple
              "
            >
              {t(item.badgeKey)}
            </span>
          )}

          <ChevronDown
            size={17}
            strokeWidth={1.8}
            className={[
              'shrink-0',
              'transition-transform duration-200',
              open ? 'rotate-180' : '',
            ].join(' ')}
          />
        </button>

        <div
          className={[
            'grid',
            'transition-[grid-template-rows]',
            'duration-200',

            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
          ].join(' ')}
        >
          <div className="overflow-hidden">
            <div className="space-y-1 pl-8 pt-1">
              {item.children?.map((child) => (
                <NavigationChildItem
                  key={child.href ?? child.labelKey}
                  item={child}
                  pathname={pathname}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!item.href) {
    return null;
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={[
        'flex items-center gap-3',
        'rounded-xl px-4 py-3',
        'text-sm font-medium',
        'transition-colors duration-200',

        active
          ? 'bg-brand-action-soft text-brand-action'
          : [
              'text-default-700',
              'hover:bg-brand-action-soft/70',
              'hover:text-brand-action',
            ].join(' '),
      ].join(' ')}
    >
      <Icon size={20} strokeWidth={1.8} className="shrink-0" />

      <span className="min-w-0 flex-1 truncate">{t(item.labelKey)}</span>

      {item.badgeKey && (
        <span
          className="
            rounded-full
            bg-brand-gold-soft
            px-2 py-0.5
            text-[10px]
            font-semibold
            text-brand-purple
          "
        >
          {t(item.badgeKey)}
        </span>
      )}
    </Link>
  );
}

function NavigationChildItem({
  item,
  pathname,
  onNavigate,
}: NavigationItemProps) {
  if (!item.href) {
    return null;
  }
  const t = useTranslations(
    'office.navigation',
  );

  const active = isItemActive(item, pathname);

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={[
        'block rounded-lg',
        'px-4 py-2.5',
        'text-sm',
        'transition-colors duration-200',

        active
          ? 'bg-brand-action-soft font-semibold text-brand-action'
          : [
              'text-default-600',
              'hover:bg-brand-action-soft/70',
              'hover:text-brand-action',
            ].join(' '),
      ].join(' ')}
    >
      {t(item.labelKey)}
    </Link>
  );
}

function SidebarContent({
  pathname,
  onNavigate,
  mobile = false,
  onClose,
}: {
  pathname: string;
  onNavigate?: () => void;
  mobile?: boolean;
  onClose?: () => void;
}) {
  const t = useTranslations(
    'office.navigation',
  );
  return (
    <>
      <div
        className="
          flex h-[88px]
          shrink-0
          items-center
          justify-between
          px-5
        "
      >
        <Link href="/office" onClick={onNavigate}>
          <Image
            src="/logo/logo.svg"
            alt="Forever Life"
            width={156}
            height={56}
            priority
            className="h-auto w-[156px]"
          />
        </Link>

        {mobile && (
          <button
            type="button"
            aria-label="Закрыть меню"
            onClick={onClose}
            className="
              inline-flex size-10
              items-center justify-center
              rounded-xl
              text-default-500
              transition-colors
              hover:bg-brand-action-soft
              hover:text-brand-action
            "
          >
            <X size={21} strokeWidth={1.8} />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-6">
        <div
          className="
            mb-4 px-3
            text-[11px]
            font-medium
            uppercase
            tracking-wide
            text-default-400
          "
        >
          {t('menu')}
        </div>

        <div className="space-y-1">
          {officeNavigation.map((item) => (
            <NavigationItem
              key={item.href ?? item.labelKey}
              item={item}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </nav>
    </>
  );
}

export function OfficeSidebar({
  isMobileOpen,
  onMobileClose,
}: OfficeSidebarProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isMobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onMobileClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileOpen, onMobileClose]);

  return (
    <>
      {/* Desktop */}
      <aside
        className="
          fixed inset-y-0 left-0
          z-40
          hidden
          w-[296px]
          flex-col
          border-r border-default-200
          bg-background
          lg:flex
        "
      >
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Mobile */}
      <div
        className={[
          'fixed inset-0 z-50 lg:hidden',
          'transition-[visibility]',
          isMobileOpen ? 'visible' : 'invisible',
        ].join(' ')}
      >
        <button
          type="button"
          aria-label="Закрыть меню"
          onClick={onMobileClose}
          className={[
            'absolute inset-0',
            'bg-black/30',
            'transition-opacity duration-200',
            isMobileOpen ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        />

        <aside
          className={[
            'absolute inset-y-0 left-0',
            'flex w-[min(86vw,296px)]',
            'flex-col',
            'border-r border-default-200',
            'bg-background',
            'shadow-xl',
            'transition-transform duration-250 ease-out',

            isMobileOpen ? 'translate-x-0' : '-translate-x-full',
          ].join(' ')}
        >
          <SidebarContent
            pathname={pathname}
            mobile
            onClose={onMobileClose}
            onNavigate={onMobileClose}
          />
        </aside>
      </div>
    </>
  );
}
