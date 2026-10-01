'use client';

import { useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ChevronDown } from 'lucide-react';

import { officeNavigation, type OfficeNavigationItem } from './OfficeUserMenu';

function isItemActive(item: OfficeNavigationItem, pathname: string): boolean {
  if (item.href) {
    if (item.href === '/office') {
      return pathname === '/office';
    }

    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }

  return item.children?.some((child) => isItemActive(child, pathname)) ?? false;
}

type NavigationItemProps = {
  item: OfficeNavigationItem;
  pathname: string;
};

function NavigationItem({ item, pathname }: NavigationItemProps) {
  const active = isItemActive(item, pathname);

  const hasChildren = item.children !== undefined && item.children.length > 0;

  const [open, setOpen] = useState(active);

  const Icon = item.icon;

  if (hasChildren) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={[
            'flex w-full items-center gap-3 rounded-xl px-4 py-3',
            'text-left text-sm font-medium',
            'transition-colors duration-200 ease-out',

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

          <span className="min-w-0 flex-1 truncate">{item.label}</span>

          {item.badge && (
            <span className="rounded-full bg-brand-gold-soft px-2 py-0.5 text-[10px] font-semibold text-brand-purple">
              {item.badge}
            </span>
          )}

          <ChevronDown
            size={17}
            strokeWidth={1.8}
            className={[
              'shrink-0',
              'transition-transform duration-200 ease-out',
              open ? 'rotate-180' : 'rotate-0',
            ].join(' ')}
          />
        </button>

        <div
          className={[
            'grid',
            'transition-[grid-template-rows] duration-250 ease-out',
            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
          ].join(' ')}
        >
          <div className="overflow-hidden">
            <div
              className={[
                'space-y-1 pl-8 pt-1',
                'transition-all duration-200 ease-out',
                open ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0',
              ].join(' ')}
            >
              {item.children?.map((child) => (
                <NavigationChildItem
                  key={child.href ?? child.label}
                  item={child}
                  pathname={pathname}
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
      className={[
        'flex items-center gap-3 rounded-xl px-4 py-3',
        'text-sm font-medium',
        'transition-colors duration-200 ease-out',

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

      <span className="min-w-0 flex-1 truncate">{item.label}</span>

      {item.badge && (
        <span className="rounded-full bg-brand-gold-soft px-2 py-0.5 text-[10px] font-semibold text-brand-purple">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

function NavigationChildItem({ item, pathname }: NavigationItemProps) {
  if (!item.href) {
    return null;
  }

  const active = isItemActive(item, pathname);

  return (
    <Link
      href={item.href}
      className={[
        'block rounded-lg px-4 py-2.5',
        'text-sm',
        'transition-colors duration-200 ease-out',

        active
          ? 'bg-brand-action-soft font-semibold text-brand-action'
          : [
              'text-default-600',
              'hover:bg-brand-action-soft/70',
              'hover:text-brand-action',
            ].join(' '),
      ].join(' ')}
    >
      {item.label}
    </Link>
  );
}

export function OfficeSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[296px] flex-col border-r border-default-200 bg-background lg:flex">
      <div className="flex h-[88px] shrink-0 items-center px-5">
        <Link href="/office">
          <Image
            src="/logo/logo.svg"
            alt="Forever Life"
            width={156}
            height={56}
            priority
            className="h-auto w-[156px] object-contain"
          />
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-6">
        <div className="mb-4 px-3 text-[11px] font-medium uppercase tracking-wide text-default-400">
          Меню
        </div>

        <div className="space-y-1">
          {officeNavigation.map((item) => (
            <NavigationItem
              key={item.href ?? item.label}
              item={item}
              pathname={pathname}
            />
          ))}
        </div>
      </nav>
    </aside>
  );
}
