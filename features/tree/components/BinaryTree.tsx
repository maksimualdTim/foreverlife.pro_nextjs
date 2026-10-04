'use client';

import { AddPartnerModal } from './AddPartnerModal';
import { PartnerDetailsModal } from './PartnerDetailsModal';
import { TreeCanvas } from './TreeCanvas';
import { TreeLoading } from './TreeLoading';
import { TreeToolbar } from './TreeToolbar';
import { useTranslations } from 'next-intl';
import { useBinaryTree } from '../hooks/useBinaryTree';
import { useCurrentUser } from '@/features/office/hooks/useCurrentUser';

export function BinaryTree() {
  const { user, isLoading: isUserLoading } = useCurrentUser();
  const t = useTranslations("office.tree")

  const {
    rootNode,

    isViewingOwnTree,

    isLoading,
    error,

    selectedPartner,
    placementTarget,

    availablePartners,
    isPlacingPartner,

    searchResults,
    isSearching,

    searchPartners,
    selectRoot,
    resetToMyTree,

    toggleNode,

    openPartnerDetails,
    closePartnerDetails,

    openPlacement,
    closePlacement,
    placePartner,
  } = useBinaryTree(user?.publicId ?? '');

  if (isLoading && !rootNode) {
    return <TreeLoading />;
  }
  if (isUserLoading || !user) {
    return <TreeLoading />;
  }
  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">{t("title")}</h1>

        <p className="mt-1 text-sm text-default-500">
          {t("description")}
        </p>
      </div>

      <div
        className="
    flex
    min-h-[calc(100vh-180px)]
    flex-1
    flex-col
    overflow-hidden
    rounded-2xl
    border border-default-200
    bg-background
  "
      >
        <TreeToolbar
          searchResults={searchResults}
          isSearching={isSearching}
          isViewingOwnTree={isViewingOwnTree}
          onSearch={searchPartners}
          onSelectPartner={selectRoot}
          onReset={resetToMyTree}
        />

        <div className="relative min-h-0 flex-1">
          {error ? (
            <TreeErrorState message={error} />
          ) : rootNode ? (
            <>
              <TreeCanvas
                rootNode={rootNode}
                onToggleNode={toggleNode}
                onPartnerDetails={openPartnerDetails}
                onAddPartner={openPlacement}
              />

              {isLoading && (
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-0.5 overflow-hidden bg-brand-action-soft">
                  <div className="h-full w-1/3 animate-pulse bg-brand-action" />
                </div>
              )}
            </>
          ) : (
            <TreeEmptyState />
          )}
        </div>
      </div>

      <PartnerDetailsModal
        partner={selectedPartner}
        isOpen={selectedPartner !== null}
        onClose={closePartnerDetails}
      />

      <AddPartnerModal
        target={placementTarget}
        isOpen={placementTarget !== null}
        partners={availablePartners}
        isSubmitting={isPlacingPartner}
        onClose={closePlacement}
        onSubmit={placePartner}
      />
    </section>
  );
}

type TreeErrorStateProps = {
  message: string;
};

function TreeErrorState({ message }: TreeErrorStateProps) {
  const t = useTranslations("office.tree")
  return (
    <div className="flex h-full min-h-[500px] items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="text-base font-semibold text-foreground">
          {t("loadTreeError")}
        </p>

        <p className="mt-2 text-sm text-default-500">{message}</p>
      </div>
    </div>
  );
}

function TreeEmptyState() {
  const t = useTranslations("office.tree")
  return (
    <div className="flex h-full min-h-[500px] items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="text-base font-semibold text-foreground">
          {t("notFound")}
        </p>

        <p className="mt-2 text-sm text-default-500">
          {t("noData")}
        </p>
      </div>
    </div>
  );
}
