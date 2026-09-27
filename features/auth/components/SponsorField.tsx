'use client';

import { useState } from 'react';

import { Check, LoaderCircle, Search, X } from 'lucide-react';

import { FieldError, Input, Label, TextField } from '@heroui/react';

import { useTranslations } from 'next-intl';

import useSWR from 'swr';

import { searchSponsors, type SponsorSearchItem } from '../api/sponsors';

import { useDebouncedValue } from '@/hooks/useDebouncedValue';

type Props = {
  value?: number;

  onChange: (value: number | undefined) => void;

  onBlur?: () => void;

  error?: string;

  isRequired?: boolean;
};

const MIN_SEARCH_LENGTH = 2;

export default function SponsorField({
  value,
  onChange,
  onBlur,
  error,
  isRequired = false,
}: Props) {
  const t = useTranslations('auth.signup');

  const [query, setQuery] = useState('');

  const [isOpen, setIsOpen] = useState(false);

  /*
   * Keep the complete selected object locally.
   *
   * RHF only needs sponsor.id, but the UI
   * still needs the name/public_id after
   * the search result disappears.
   */
  const [selectedSponsor, setSelectedSponsor] =
    useState<SponsorSearchItem | null>(null);

  const debouncedQuery = useDebouncedValue(query.trim(), 300);

  const shouldSearch = debouncedQuery.length >= MIN_SEARCH_LENGTH;

  const {
    data: sponsors = [],
    error: searchError,
    isLoading,
  } = useSWR(
    shouldSearch ? ['sponsors', debouncedQuery] : null,

    ([, search]) => searchSponsors(search),

    {
      keepPreviousData: false,
      revalidateOnFocus: false,
    }
  );

  const handleSelect = (sponsor: SponsorSearchItem) => {
    setSelectedSponsor(sponsor);

    onChange(sponsor.id);

    setQuery('');
    setIsOpen(false);
  };

  const handleClear = () => {
    setSelectedSponsor(null);

    onChange(undefined);

    setQuery('');
    setIsOpen(false);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);

    setIsOpen(nextQuery.trim().length >= MIN_SEARCH_LENGTH);
  };

  /*
   * RHF may clear/reset sponsorId from
   * outside SponsorField.
   */
  const hasSelection =
    value !== undefined &&
    selectedSponsor !== null &&
    selectedSponsor.id === value;

  return (
    <TextField
      isRequired={isRequired}
      isInvalid={Boolean(error)}
      className="w-full"
    >
      <Label>{t('sponsor')}</Label>

      {hasSelection ? (
        <div
          className="
            flex
            min-h-10
            items-center
            justify-between
            gap-3
            rounded-xl
            border
            border-default-200
            bg-white
            px-3
          "
        >
          <div className="min-w-0">
            <div
              className="
                flex
                items-center
                gap-2
              "
            >
              <span
                className="
                  truncate
                  text-sm
                  font-medium
                  text-foreground
                "
              >
                {selectedSponsor.first_name} {selectedSponsor.last_name}
              </span>

              <Check
                size={16}
                className="
                  shrink-0
                  text-success
                "
              />
            </div>

            <p
              className="
                mt-0.5
                truncate
                text-xs
                text-muted
              "
            >
              {selectedSponsor.public_id}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClear}
            aria-label={t('sponsorClear')}
            className="
              flex
              size-8
              shrink-0
              items-center
              justify-center
              rounded-lg
              text-muted
              transition-colors
              hover:bg-default-100
              hover:text-foreground
            "
          >
            <X size={17} />
          </button>
        </div>
      ) : (
        <div className="relative">
          <Search
            size={18}
            className="
              pointer-events-none
              absolute
              left-3
              top-1/2
              z-10
              -translate-y-1/2
              text-muted
            "
          />

          <Input
            value={query}
            onChange={(event) => {
              handleQueryChange(event.target.value);
            }}
            onFocus={() => {
              if (query.trim().length >= MIN_SEARCH_LENGTH) {
                setIsOpen(true);
              }
            }}
            onBlur={() => {
              setIsOpen(false);

              onBlur?.();
            }}
            autoComplete="off"
            placeholder={t('sponsorPlaceholder')}
            className="
              w-full
              border-default-200
              pl-10
              focus:border-brand-action
              focus:ring-brand-action
            "
          />

          {isLoading && (
            <LoaderCircle
              size={18}
              className="
                absolute
                right-3
                top-1/2
                -translate-y-1/2
                animate-spin
                text-muted
              "
            />
          )}

          {isOpen && (
            <div
              className="
                absolute
                left-0
                right-0
                top-[calc(100%+6px)]
                z-50
                overflow-hidden
                rounded-xl
                border
                border-default-200
                bg-white
                shadow-lg
              "
            >
              <SponsorResults
                sponsors={sponsors}
                isLoading={isLoading}
                hasError={Boolean(searchError)}
                onSelect={handleSelect}
              />
            </div>
          )}
        </div>
      )}

      {error && <FieldError>{error}</FieldError>}
    </TextField>
  );
}

type SponsorResultsProps = {
  sponsors: SponsorSearchItem[];
  isLoading: boolean;
  hasError: boolean;

  onSelect: (sponsor: SponsorSearchItem) => void;
};

function SponsorResults({
  sponsors,
  isLoading,
  hasError,
  onSelect,
}: SponsorResultsProps) {
  const t = useTranslations('auth.signup');

  if (isLoading) {
    return (
      <div
        className="
          px-4
          py-5
          text-center
          text-sm
          text-muted
        "
      >
        {t('sponsorSearching')}
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        className="
          px-4
          py-5
          text-center
          text-sm
          text-danger
        "
      >
        {t('sponsorSearchError')}
      </div>
    );
  }

  if (sponsors.length === 0) {
    return (
      <div
        className="
          px-4
          py-5
          text-center
          text-sm
          text-muted
        "
      >
        {t('sponsorNotFound')}
      </div>
    );
  }

  return (
    <div className="max-h-64 overflow-y-auto p-1">
      {sponsors.map((sponsor) => (
        <button
          key={sponsor.id}
          type="button"
          onMouseDown={(event) => {
            /*
             * Prevent Input.onBlur
             * before the click selects
             * this sponsor.
             */
            event.preventDefault();
          }}
          onClick={() => onSelect(sponsor)}
          className="
            flex
            w-full
            items-center
            justify-between
            gap-4
            rounded-lg
            px-3
            py-2.5
            text-left
            transition-colors
            duration-150
            hover:bg-brand-action-soft
            focus-visible:bg-brand-action-soft
            focus-visible:outline-none
            "
        >
          <div className="min-w-0">
            <p
              className="
                truncate
                text-sm
                font-medium
                text-foreground
                "
            >
              {sponsor.first_name} {sponsor.last_name}{' '}
            </p>

            <p
              className="
                mt-0.5
                truncate
                text-xs
                text-muted
                "
            >
              {sponsor.phone}
            </p>
          </div>

          <span
            className="
                shrink-0
                text-xs
                text-muted
            "
          >
            ID: {sponsor.public_id}
          </span>
        </button>
      ))}
    </div>
  );
}
