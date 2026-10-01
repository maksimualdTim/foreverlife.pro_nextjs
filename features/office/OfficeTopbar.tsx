'use client';

import { type Key, useState } from 'react';

import { useRouter } from 'next/navigation';

import { Avatar, Dropdown, Label, Separator } from '@heroui/react';

import {
  ChevronDown,
  LogOut,
  Settings,
  WalletCards,
  Copy,
  Check,
} from 'lucide-react';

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
};

function formatBalance(balance?: number | null): string {
  if (balance === undefined || balance === null) {
    return '0 у.е.';
  }

  return `${balance.toLocaleString('ru-RU')} у.е.`;
}

function getInitials(user: OfficeUser): string {
  const firstNameInitial = user.firstName.trim().charAt(0);

  const lastNameInitial = user.lastName.trim().charAt(0);

  return `${firstNameInitial}${lastNameInitial}`.toUpperCase();
}

export function OfficeTopbar({ user, onLogout }: OfficeTopbarProps) {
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
    <header className="sticky top-0 z-30 h-[88px] border-b border-default-200 bg-background">
      <div className="flex h-full items-center justify-end px-5 lg:px-8">
        <Dropdown isOpen={isUserMenuOpen} onOpenChange={setIsUserMenuOpen}>
          <Dropdown.Trigger
            className={[
              'flex items-center gap-3 rounded-xl px-2 py-2',
              'outline-none',
              'transition-colors duration-200 ease-out',

              isUserMenuOpen
                ? 'bg-brand-action-soft'
                : 'hover:bg-brand-action-soft/70',

              'focus-visible:ring-2',
              'focus-visible:ring-brand-action',
            ].join(' ')}
          >
            <Avatar size="md" className="bg-brand-action-soft">
              {user.avatarUrl && (
                <Avatar.Image src={user.avatarUrl} alt={fullName} />
              )}

              <Avatar.Fallback className="font-semibold text-brand-action">
                {getInitials(user)}
              </Avatar.Fallback>
            </Avatar>

            <span className="hidden max-w-[220px] text-left sm:block">
              <span className="block truncate text-sm font-semibold text-default-800">
                {fullName}
              </span>
            </span>

            <ChevronDown
              size={17}
              strokeWidth={1.8}
              className={[
                'text-default-500',
                'transition-transform duration-200 ease-out',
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
            <div className="px-2 py-2">
              <div className="font-semibold text-default-800">{fullName}</div>

              {user.publicId && (
                <div className="mt-1 flex items-center gap-1.5 text-xs text-default-500">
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
            inline-flex size-6 items-center justify-center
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
        transition-colors
        duration-150
        hover:bg-brand-action-soft
      "
              >
                <WalletCards size={19} strokeWidth={1.8} />

                <Label className="flex min-w-0 flex-1 items-center justify-between gap-4">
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
        transition-colors
        duration-150
        hover:bg-brand-action-soft
      "
              >
                <Settings size={19} strokeWidth={1.8} />

                <Label>Настройки</Label>
              </Dropdown.Item>

              <Separator />

              <Dropdown.Item id="logout" textValue="Выйти" variant="danger">
                <LogOut size={19} strokeWidth={1.8} />

                <Label>Выйти</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </div>
    </header>
  );
}
