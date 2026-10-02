import { getTreePlacement } from '@/features/tree/api/tree';

import { BinaryTree } from '@/features/tree/components/BinaryTree';

import { TreeNotPlaced } from '@/features/tree/components/TreeNotPlaced';

export default async function TreePage() {
  const { placed } = await getTreePlacement();

  if (!placed) {
    return <TreeNotPlaced />;
  }

  return <BinaryTree currentUserPublicId="RN10AB01" />;
}
