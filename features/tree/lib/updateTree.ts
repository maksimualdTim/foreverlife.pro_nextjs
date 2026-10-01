import type {
  BinaryTreeSlot,
  PartnerTreeNode,
  TreePlacementTarget,
} from '../types';

type TreeNodeUpdater = (
  node: PartnerTreeNode,
) => PartnerTreeNode;

export function updateTreeNode(
  node: PartnerTreeNode,
  publicId: string,
  updater: TreeNodeUpdater,
): PartnerTreeNode {
  if (node.publicId === publicId) {
    return updater(node);
  }

  return {
    ...node,

    children: node.children.map(
      (slot): BinaryTreeSlot => {
        if (slot.type === 'empty') {
          return slot;
        }

        return {
          ...slot,

          node: updateTreeNode(
            slot.node,
            publicId,
            updater,
          ),
        };
      },
    ),
  };
}

export function toggleTreeNode(
  root: PartnerTreeNode,
  publicId: string,
): PartnerTreeNode {
  return updateTreeNode(
    root,
    publicId,
    (node) => ({
      ...node,
      isExpanded: !node.isExpanded,
    }),
  );
}

export function replaceTreeSlot(
  node: PartnerTreeNode,
  target: TreePlacementTarget,
  partner: PartnerTreeNode,
): PartnerTreeNode {
  if (
    node.publicId ===
    target.parentPublicId
  ) {
    const children =
      node.children.map(
        (slot): BinaryTreeSlot => {
          if (
            slot.type !== 'empty' ||
            slot.side !== target.side
          ) {
            return slot;
          }

          return {
            type: 'partner',
            side: target.side,
            node: partner,
          };
        },
      );

    return {
      ...node,

      leftBranchPublicId:
        target.side === 'left'
          ? partner.publicId
          : node.leftBranchPublicId,

      rightBranchPublicId:
        target.side === 'right'
          ? partner.publicId
          : node.rightBranchPublicId,

      children,
    };
  }

  return {
    ...node,

    children: node.children.map(
      (slot): BinaryTreeSlot => {
        if (slot.type === 'empty') {
          return slot;
        }

        return {
          ...slot,

          node: replaceTreeSlot(
            slot.node,
            target,
            partner,
          ),
        };
      },
    ),
  };
}