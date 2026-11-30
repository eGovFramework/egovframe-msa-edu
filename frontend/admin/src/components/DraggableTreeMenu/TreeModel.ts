/**
 * 드래그 가능한 트리 메뉴의 평면(flat) 트리 모델
 *
 * 기존 @atlaskit/tree (React 19 미지원, 유지보수 중단) 의 TreeData 구조와
 * mutateTree / moveItemOnTree 동작을 동일하게 제공하여 TreeJson, TreeBuilder 를 그대로 사용한다.
 */

export type ItemId = string | number

export interface TreeItem {
  id: ItemId
  children: ItemId[]
  hasChildren?: boolean
  isExpanded?: boolean
  isChildrenLoading?: boolean
  data?: any
}

export interface TreeData {
  rootId: ItemId
  items: Record<ItemId, TreeItem>
}

export interface TreeSourcePosition {
  parentId: ItemId
  index: number
}

export interface TreeDestinationPosition {
  parentId: ItemId
  index?: number
}

export interface FlattenedItem {
  item: TreeItem
  parentId: ItemId
  /** 부모 children 내 위치 */
  index: number
  /** 0 부터 시작하는 깊이 */
  depth: number
}

/**
 * 특정 item 의 속성을 변경한 새 트리를 반환한다.
 */
export const mutateTree = (
  tree: TreeData,
  itemId: ItemId,
  mutation: Partial<TreeItem>,
): TreeData => {
  const item = tree.items[itemId]
  if (!item) {
    return tree
  }
  return {
    rootId: tree.rootId,
    items: {
      ...tree.items,
      [itemId]: { ...item, ...mutation },
    },
  }
}

/**
 * 화면에 보이는(펼쳐진) 항목만 순서대로 평면화한다.
 */
export const flattenTree = (tree: TreeData): FlattenedItem[] => {
  const result: FlattenedItem[] = []
  const walk = (parentId: ItemId, depth: number) => {
    const parent = tree.items[parentId]
    parent?.children.forEach((childId, index) => {
      const item = tree.items[childId]
      if (!item) {
        return
      }
      result.push({ item, parentId, index, depth })
      if (item.isExpanded && item.children.length > 0) {
        walk(childId, depth + 1)
      }
    })
  }
  walk(tree.rootId, 0)
  return result
}

/**
 * source 위치의 항목을 destination 위치로 이동한 새 트리를 반환한다.
 * destination.index 는 source 항목을 제거한 뒤의 위치이며, 없으면 마지막 자식으로 추가한다.
 */
export const moveItemOnTree = (
  tree: TreeData,
  source: TreeSourcePosition,
  destination: TreeDestinationPosition,
): TreeData => {
  const sourceParent = tree.items[source.parentId]
  const itemId = sourceParent.children[source.index]

  const sourceChildren = [...sourceParent.children]
  sourceChildren.splice(source.index, 1)

  const items: Record<ItemId, TreeItem> = {
    ...tree.items,
    [source.parentId]: {
      ...sourceParent,
      children: sourceChildren,
      hasChildren: sourceChildren.length > 0,
    },
  }

  const destinationParent = items[destination.parentId]
  const destinationChildren = [...destinationParent.children]
  const index =
    destination.index === undefined
      ? destinationChildren.length
      : destination.index
  destinationChildren.splice(index, 0, itemId)

  items[destination.parentId] = {
    ...destinationParent,
    children: destinationChildren,
    hasChildren: true,
    isExpanded: true,
  }

  return { rootId: tree.rootId, items }
}
