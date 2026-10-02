'use client';

import { type Key, useState } from 'react';

import { useRouter } from 'next/navigation';

import { Dropdown, Label, Separator } from '@heroui/react';

import {
  Check,
  ChevronDown,
  Copy,
  LogOut,
  Menu,
  Settings,
  WalletCards,
} from 'lucide-react';
import { LanguageSwitcher } from '@/i18n/components/LanguageSwitcher';
import { NotificationBell } from '../notifications/components/NotificationBell';

export type OfficeUser = {
  firstName: string;
  lastName: string;
  publicId?: string | null;
  phone?: string | null;
  avatarUrl?: string | null;
  balance?: number | null;
};

type OfficeTopbarProps = {
  user: OfficeUser;
  onLogout?: () => void | Promise<void>;
  onMenuOpen: () => void;
  isLoggingOut?: boolean;
};

function formatBalance(balance?: number | null): string {
  if (balance === undefined || balance === null) {
    return '0 у.е.';
  }

  return `${balance.toLocaleString('ru-RU')} у.е.`;
}

export function OfficeTopbar({
  user,
  onLogout,
  onMenuOpen,
  isLoggingOut = false,
}: OfficeTopbarProps) {
  const router = useRouter();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const [isIdCopied, setIsIdCopied] = useState(false);

  const fullName = `${user.firstName} ${user.lastName}`.trim();

  const handleAction = async (key: Key): Promise<void> => {
    switch (key) {
      case 'balance':
        router.push('/office/balance');
        return;

      case 'settings':
        router.push('/office/settings');
        return;

      case 'logout':
        if (isLoggingOut) {
          return;
        }

        await onLogout?.();
        return;

      default:
        return;
    }
  };

  const handleCopyPublicId = async (): Promise<void> => {
    if (!user.publicId) {
      return;
    }

    await navigator.clipboard.writeText(user.publicId);

    setIsIdCopied(true);

    window.setTimeout(() => {
      setIsIdCopied(false);
    }, 1500);
  };

  return (
    <header
      className="
        sticky top-0 z-30
        h-[88px]
        border-b border-default-200
        bg-background
      "
    >
      <div
        className="
          flex h-full
          items-center
          justify-between
          gap-3
          px-4
          sm:px-5
          lg:justify-end
          lg:px-8
        "
      >
        {/* Mobile menu */}
        <button
          type="button"
          aria-label="Открыть меню"
          onClick={onMenuOpen}
          className="
            inline-flex size-11
            shrink-0
            items-center justify-center
            rounded-xl
            text-brand-action
            transition-colors duration-200
            hover:bg-brand-action-soft
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-brand-action
            lg:hidden
          "
        >
          <Menu size={23} strokeWidth={1.8} />
        </button>
        <div
          className="
    ml-auto
    flex min-w-0
    items-center
    gap-1
  "
        >
          {/* Desktop language */}
          <div className="hidden sm:block">
            <LanguageSwitcher variant="topbar" />
          </div>

          <NotificationBell />
          {/* User dropdown */}
          <Dropdown isOpen={isUserMenuOpen} onOpenChange={setIsUserMenuOpen}>
            <Dropdown.Trigger
              className={[
                'flex min-w-0 items-center gap-2',
                'rounded-xl px-2 py-2',
                'outline-none',
                'transition-colors duration-200',

                isUserMenuOpen
                  ? 'bg-brand-action-soft'
                  : 'hover:bg-brand-action-soft/70',

                'focus-visible:ring-2',
                'focus-visible:ring-brand-action',
              ].join(' ')}
            >
              <OfficeUserAvatar />

              {/* Do not hide on mobile */}
              <span
                className="
                min-w-0
                max-w-[150px]
                text-left
                sm:max-w-[220px]
              "
              >
                <span
                  className="
                  block truncate
                  text-sm
                  font-semibold
                  text-default-800
                "
                >
                  {fullName}
                </span>
              </span>

              <ChevronDown
                size={17}
                strokeWidth={1.8}
                className={[
                  'shrink-0 text-default-500',
                  'transition-transform duration-200',
                  isUserMenuOpen ? 'rotate-180' : 'rotate-0',
                ].join(' ')}
              />
            </Dropdown.Trigger>

            <Dropdown.Popover
              placement="bottom end"
              className="
              min-w-[280px]
              rounded-2xl
              border border-default-200
              bg-background
              p-2
              shadow-lg
            "
            >
              {/* Not a Dropdown.Item intentionally */}
              <div className="px-2 py-2">
                <div className="font-semibold text-default-800">{fullName}</div>

                {user.publicId && (
                  <div
                    className="
                    mt-1
                    flex items-center gap-1.5
                    text-xs text-default-500
                  "
                  >
                    <span>ID: {user.publicId}</span>

                    <button
                      type="button"
                      aria-label="Скопировать ID"
                      title={isIdCopied ? 'Скопировано' : 'Скопировать ID'}
                      onClick={(event) => {
                        event.stopPropagation();

                        void handleCopyPublicId();
                      }}
                      className="
                      inline-flex size-6
                      items-center justify-center
                      rounded-md
                      text-default-400
                      transition-colors duration-150
                      hover:bg-brand-action-soft
                      hover:text-brand-action
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-brand-action
                    "
                    >
                      {isIdCopied ? (
                        <Check
                          size={14}
                          strokeWidth={2}
                          className="text-brand-teal"
                        />
                      ) : (
                        <Copy size={14} strokeWidth={1.8} />
                      )}
                    </button>
                  </div>
                )}

                {user.phone && (
                  <div className="mt-1 text-xs text-default-500">
                    {user.phone}
                  </div>
                )}
              </div>

              <Separator />

              {/* Main user actions */}
              <Dropdown.Menu
                aria-label="Меню пользователя"
                onAction={(key) => {
                  void handleAction(key);
                }}
              >
                <Dropdown.Item
                  id="balance"
                  textValue="Баланс"
                  className="
                    transition-colors duration-150
                    hover:bg-brand-action-soft
                  "
                >
                  <WalletCards
                    size={19}
                    strokeWidth={1.8}
                  />

                  <Label
                    className="
                      flex min-w-0 flex-1
                      items-center
                      justify-between gap-4
                    "
                  >
                    <span>Баланс</span>

                    <span className="font-semibold">
                      {formatBalance(user.balance)}
                    </span>
                  </Label>
                </Dropdown.Item>

                <Dropdown.Item
                  id="settings"
                  textValue="Настройки"
                  className="
                    transition-colors duration-150
                    hover:bg-brand-action-soft
                  "
                >
                  <Settings
                    size={19}
                    strokeWidth={1.8}
                  />

                  <Label>
                    Настройки
                  </Label>
                </Dropdown.Item>
              </Dropdown.Menu>

              {/* Mobile language switcher */}
              <div className="sm:hidden">
                <LanguageSwitcher
                  variant="menu"
                />
              </div>

              <Separator />

              {/* Logout */}
              <Dropdown.Menu
                aria-label="Выход из аккаунта"
                disabledKeys={
                  isLoggingOut
                    ? ['logout']
                    : []
                }
                onAction={(key) => {
                  void handleAction(key);
                }}
              >
                <Dropdown.Item
                  id="logout"
                  textValue="Выйти"
                  variant="danger"
                >
                  <LogOut
                    size={19}
                    strokeWidth={1.8}
                  />

                  <Label>
                    {isLoggingOut
                      ? 'Выход...'
                      : 'Выйти'}
                  </Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}

function OfficeUserAvatar() {
  return (
    <span
      className="
        flex size-11
        shrink-0
        items-center justify-center
        rounded-full
        bg-brand-action-soft
      "
    >
      <svg viewBox="0 0 56 56" width="36" height="36" aria-hidden="true">
        {/* Head */}
        <circle
          cx="28"
          cy="19"
          r="9"
          fill="var(--color-brand-action)"
          opacity="0.6"
        />

        {/* Body */}
        <path
          d="
            M 11 47
            C 12 35, 19 29, 28 29
            C 37 29, 44 35, 45 47
            Z
          "
          fill="var(--color-brand-action)"
          opacity="0.6"
        />
      </svg>
    </span>
  );
}
