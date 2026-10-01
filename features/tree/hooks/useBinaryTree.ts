'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type {
  BinaryTreeSlot,
  PartnerTreeNode,
  TreePlacementTarget,
  TreeSearchResult,
} from '../types';
import { getAvailableTreePartners, getTree } from '../api/tree';

const MOCK_AVAILABLE_PARTNERS: TreeSearchResult[] = [
  {
    publicId: '20010111',
    firstName: 'Алишер',
    lastName: 'Каримов',
  },
  {
    publicId: '20010222',
    firstName: 'Мадина',
    lastName: 'Хасанова',
  },
  {
    publicId: '20010333',
    firstName: 'Дилшод',
    lastName: 'Рахимов',
  },
];

const MOCK_SEARCH_PARTNERS: TreeSearchResult[] = [
  {
    publicId: 'RN10AB01',
    firstName: 'Рано',
    lastName: 'Хамроева',
  },
  {
    publicId: 'AL20CD02',
    firstName: 'Алишер',
    lastName: 'Ахмедов',
  },
  {
    publicId: 'MK30EF03',
    firstName: 'Малика',
    lastName: 'Абдуллаева',
  },
  {
    publicId: 'JK40GH04',
    firstName: 'Жахонгир',
    lastName: 'Каримов',
  },
  ...MOCK_AVAILABLE_PARTNERS,
];

function createEmptySlot(
  parentPublicId: string,
  side: 'left' | 'right'
): BinaryTreeSlot {
  return {
    type: 'empty',
    parentPublicId,
    side,
  };
}

function updateNode(
  node: PartnerTreeNode,
  nodeId: string,
  updater: (node: PartnerTreeNode) => PartnerTreeNode
): PartnerTreeNode {
  if (node.publicId === nodeId) {
    return updater(node);
  }

  return {
    ...node,

    children: node.children.map((slot): BinaryTreeSlot => {
      if (slot.type === 'empty') {
        return slot;
      }

      return {
        ...slot,
        node: updateNode(slot.node, nodeId, updater),
      };
    }),
  };
}

function replaceEmptySlot(
  node: PartnerTreeNode,
  target: TreePlacementTarget,
  partner: PartnerTreeNode
): PartnerTreeNode {
  if (node.publicId === target.parentPublicId) {
    const children = node.children.map((slot): BinaryTreeSlot => {
      if (slot.side !== target.side || slot.type !== 'empty') {
        return slot;
      }

      return {
        type: 'partner',
        side: target.side,
        node: partner,
      };
    });

    return {
      ...node,

      leftBranchPublicId:
        target.side === 'left' ? partner.publicId : node.leftBranchPublicId,

      rightBranchPublicId:
        target.side === 'right' ? partner.publicId : node.rightBranchPublicId,

      children,
    };
  }

  return {
    ...node,

    children: node.children.map((slot): BinaryTreeSlot => {
      if (slot.type === 'empty') {
        return slot;
      }

      return {
        ...slot,
        node: replaceEmptySlot(slot.node, target, partner),
      };
    }),
  };
}

function createPlacedPartner(
  partner: TreeSearchResult,
  parentPublicId: string
): PartnerTreeNode {
  return {
    publicId: partner.publicId,

    firstName: partner.firstName,
    lastName: partner.lastName,

    sponsorPublicId: parentPublicId,

    leftBranchPublicId: null,
    rightBranchPublicId: null,

    leftVolume: 0,
    rightVolume: 0,

    packageName: 'Start',

    registeredAt: new Date().toISOString(),

    status: {
      name: 'Partner',
      code: 'prime',
    },

    isExpanded: true,

    children: [
      createEmptySlot(partner.publicId, 'left'),
      createEmptySlot(partner.publicId, 'right'),
    ],
  };
}

export function useBinaryTree(currentUserPublicId: string) {
  const [rootNode, setRootNode] = useState<PartnerTreeNode | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const [selectedPartner, setSelectedPartner] =
    useState<PartnerTreeNode | null>(null);

  const [placementTarget, setPlacementTarget] =
    useState<TreePlacementTarget | null>(null);

  const [availablePartners, setAvailablePartners] = useState<
    TreeSearchResult[]
  >(MOCK_AVAILABLE_PARTNERS);

  const [isPlacingPartner, setIsPlacingPartner] = useState(false);

  const [searchResults, setSearchResults] = useState<TreeSearchResult[]>([]);

  const [isSearching, setIsSearching] = useState(false);

  const [currentRootId, setCurrentRootId] = useState(currentUserPublicId);
  const treeRequestId = useRef(0);
  /*
   * Used to prevent an older search from overwriting
   * a newer search result.
   */
  const searchRequestId = useRef(0);

  const loadTree = useCallback(async (rootId: string) => {
    const requestId = ++treeRequestId.current;

    setIsLoading(true);
    setError(null);

    try {
      const tree = await getTree(rootId);

      if (requestId !== treeRequestId.current) {
        return;
      }

      setRootNode(tree);
      setCurrentRootId(rootId);
    } catch {
      if (requestId !== treeRequestId.current) {
        return;
      }

      setError('Не удалось получить данные дерева.');
    } finally {
      if (requestId === treeRequestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  const loadAvailablePartners = useCallback(async () => {
    try {
      const partners = await getAvailableTreePartners();

      setAvailablePartners(partners);
    } catch {
      setAvailablePartners([]);
    }
  }, []);

  useEffect(() => {
    void loadTree(currentUserPublicId);
  }, [currentUserPublicId, loadTree]);

  const searchPartners = useCallback(async (query: string) => {
    const normalizedQuery = query.trim().toLocaleLowerCase('ru-RU');

    if (!normalizedQuery) {
      searchRequestId.current += 1;
      setSearchResults([]);
      setIsSearching(false);

      return;
    }

    const requestId = ++searchRequestId.current;

    setIsSearching(true);

    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 250);
      });

      if (requestId !== searchRequestId.current) {
        return;
      }

      const results = MOCK_SEARCH_PARTNERS.filter((partner) => {
        const fullName =
          `${partner.firstName} ${partner.lastName}`.toLocaleLowerCase('ru-RU');

        return (
          fullName.includes(normalizedQuery) ||
          String(partner.publicId).includes(normalizedQuery)
        );
      });

      setSearchResults(results);
    } finally {
      if (requestId === searchRequestId.current) {
        setIsSearching(false);
      }
    }
  }, []);

  const selectRoot = useCallback(
    async (partner: TreeSearchResult) => {
      setSearchResults([]);

      await loadTree(partner.publicId);
    },
    [loadTree]
  );

  const resetToMyTree = useCallback(async () => {
    setSearchResults([]);

    await loadTree(currentUserPublicId);
  }, [currentUserPublicId, loadTree]);

  const toggleNode = useCallback(async (nodeId: string) => {
    setRootNode((current) => {
      if (!current) {
        return current;
      }

      return updateNode(current, nodeId, (node) => ({
        ...node,
        isExpanded: !node.isExpanded,
      }));
    });
  }, []);

  const openPartnerDetails = useCallback((partner: PartnerTreeNode) => {
    setSelectedPartner(partner);
  }, []);

  const closePartnerDetails = useCallback(() => {
    setSelectedPartner(null);
  }, []);

  const openPlacement = useCallback(async (target: TreePlacementTarget) => {
    setPlacementTarget(target);

    try {
      const partners = await getAvailableTreePartners();

      setAvailablePartners(partners);
    } catch {
      setAvailablePartners([]);
    }
  }, []);

  const closePlacement = useCallback(() => {
    if (isPlacingPartner) {
      return;
    }

    setPlacementTarget(null);
  }, [isPlacingPartner]);

  const placePartner = useCallback(
    async (target: TreePlacementTarget, partnerPublicId: string) => {
      const partner = availablePartners.find(
        (item) => item.publicId === partnerPublicId
      );

      if (!partner) {
        return;
      }

      setIsPlacingPartner(true);

      try {
        /*
         * Temporary mock request.
         *
         * Later:
         *
         * const placed =
         *   await placeTreePartner({
         *     parentId:
         *       target.parentId,
         *     side:
         *       target.side,
         *     partnerId,
         *   });
         */

        await new Promise((resolve) => {
          window.setTimeout(resolve, 500);
        });

        const placedPartner = createPlacedPartner(
          partner,
          target.parentPublicId
        );

        setRootNode((current) => {
          if (!current) {
            return current;
          }

          return replaceEmptySlot(current, target, placedPartner);
        });

        setAvailablePartners((current) =>
          current.filter((item) => item.publicId !== partnerPublicId)
        );

        setPlacementTarget(null);
      } finally {
        setIsPlacingPartner(false);
      }
    },
    [availablePartners]
  );
  const isViewingOwnTree = currentRootId === currentUserPublicId;

  return {
    rootNode,

    currentRootId,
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
  };
}
