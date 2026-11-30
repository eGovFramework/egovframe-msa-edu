import {
  BeforeCapture,
  DragDropContext,
  Draggable,
  Droppable,
  DropResult,
} from '@hello-pangea/dnd'
import { flushSync } from 'react-dom'
import { Theme } from '@mui/material/styles'
import { makeStyles } from 'tss-react/mui'
import { IMenuTree } from '@service'
import { draggableTreeExpandedAtom, draggableTreeSelectedAtom } from '@stores'
import React, { useEffect, useMemo, useState } from 'react'
import { useAtom, useAtomValue } from 'jotai'
import DraaggableTreeMenuItem from './DraaggableTreeMenuItem'
import { TreeJson } from './TreeJson'
import {
  flattenTree,
  ItemId,
  moveItemOnTree,
  mutateTree,
  TreeData,
  TreeDestinationPosition,
  TreeSourcePosition,
} from './TreeModel'
import { convertJsonToTreeData } from './TreeUtils'

const useStyles = makeStyles()((theme: Theme) => ({
  root: {
    marginBottom: theme.spacing(1),
  },
  item: {
    color: theme.palette.text.secondary,
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  },
  selected: {
    backgroundColor: `#e8f0fe`,
    color: '#1a73e8',
  },
  combineTarget: {
    outline: `1px dashed ${theme.palette.primary.main}`,
  },
}))

const PADDING_PER_LEVEL = 40

export interface DraggableTreeMenuProps {
  data: IMenuTree[]
  handleTreeDnD: (tree: IMenuTree[]) => void
}

/**
 * 드래그 앤 드롭으로 메뉴 순서/계층을 변경하는 트리
 * - 항목 사이로 끌어 놓으면 위치(순서)를 변경하고
 * - 다른 항목 위에 겹쳐 놓으면 해당 항목의 마지막 하위 메뉴로 이동한다.
 * (기존 @atlaskit/tree → @hello-pangea/dnd 기반으로 교체)
 */
function DraggableTreeMenu(props: DraggableTreeMenuProps) {
  const { classes } = useStyles()
  const { data, handleTreeDnD } = props

  const treeSelected = useAtomValue(draggableTreeSelectedAtom)
  const [treeExpanded, setTreeExpanded] = useAtom(draggableTreeExpandedAtom)

  const [tree, setTree] = useState<TreeData>(null)

  useEffect(() => {
    setTreeExpanded('collapse')
  }, [])

  useEffect(() => {
    if (data) {
      setTree(convertJsonToTreeData(data))
    }
  }, [data])

  useEffect(() => {
    if (treeExpanded === 'none') {
      return
    }

    if (!tree) {
      return
    }

    const expanded = treeExpanded === 'expand'

    let treeData = tree
    for (const key in tree.items) {
      if (Object.prototype.hasOwnProperty.call(tree.items, key)) {
        treeData = mutateTree(treeData, key, { isExpanded: expanded })
      }
    }
    setTree(treeData)
  }, [treeExpanded])

  const flatItems = useMemo(() => (tree ? flattenTree(tree) : []), [tree])

  const onExpand = (itemId: ItemId) => {
    setTreeExpanded('none')
    setTree(mutateTree(tree, itemId, { isExpanded: true }))
  }

  const onCollapse = (itemId: ItemId) => {
    setTreeExpanded('none')
    setTree(mutateTree(tree, itemId, { isExpanded: false }))
  }

  // 끌기 시작한 항목의 하위 메뉴는 (치수 계산 전에) 접어서 자기 자신의 하위로 이동하는 것을 막는다.
  const onBeforeCapture = (before: BeforeCapture) => {
    const item = tree.items[before.draggableId]
    if (item?.isExpanded && item.children.length > 0) {
      flushSync(() => {
        setTreeExpanded('none')
        setTree(mutateTree(tree, item.id, { isExpanded: false }))
      })
    }
  }

  const getDestination = (
    result: DropResult,
    source: TreeSourcePosition,
  ): TreeDestinationPosition | undefined => {
    if (result.combine) {
      // 다른 항목 위에 놓은 경우 : 해당 항목의 마지막 자식으로 이동
      return { parentId: result.combine.draggableId }
    }

    if (!result.destination) {
      return undefined
    }

    const list = flatItems.filter(
      flat => `${flat.item.id}` !== result.draggableId,
    )
    const upper = list[result.destination.index - 1]
    const lower = list[result.destination.index]

    if (!upper) {
      return { parentId: tree.rootId, index: 0 }
    }

    // 펼쳐진 부모 바로 아래에 놓은 경우 : 첫번째 자식으로 이동
    if (lower && lower.depth > upper.depth) {
      return { parentId: upper.item.id, index: 0 }
    }

    // upper 와 같은 부모의 바로 다음 위치 (source 제거 후 기준 index)
    const sameParent = `${upper.parentId}` === `${source.parentId}`
    const index =
      upper.index + 1 - (sameParent && source.index < upper.index ? 1 : 0)
    return { parentId: upper.parentId, index }
  }

  const onDragEnd = (result: DropResult) => {
    const sourceFlat = flatItems.find(
      flat => `${flat.item.id}` === result.draggableId,
    )
    if (!sourceFlat) {
      return
    }

    const source: TreeSourcePosition = {
      parentId: sourceFlat.parentId,
      index: sourceFlat.index,
    }
    const destination = getDestination(result, source)

    if (
      !destination ||
      (`${destination.parentId}` === `${source.parentId}` &&
        destination.index === source.index)
    ) {
      return
    }

    const newTree = moveItemOnTree(tree, source, destination)

    const treeJson = new TreeJson(newTree, source, destination)
    const convertTree = treeJson.convert()
    handleTreeDnD(convertTree)

    setTree(newTree)
  }

  return (
    <div className={classes.root}>
      {tree && (
        <DragDropContext
          onBeforeCapture={onBeforeCapture}
          onDragEnd={onDragEnd}
        >
          <Droppable droppableId="draggable-tree-menu" isCombineEnabled>
            {droppableProvided => (
              <div
                ref={droppableProvided.innerRef}
                {...droppableProvided.droppableProps}
              >
                {flatItems.map((flat, index) => {
                  const { item, depth } = flat
                  const selected: boolean =
                    item.data?.menuId === treeSelected?.menuId

                  return (
                    <Draggable
                      key={`${item.id}`}
                      draggableId={`${item.id}`}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <div
                          className={`${classes.item} ${
                            selected ? classes.selected : ''
                          } ${snapshot.combineTargetFor ? classes.combineTarget : ''}`}
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            ...provided.draggableProps.style,
                            paddingLeft: depth * PADDING_PER_LEVEL,
                          }}
                        >
                          <DraaggableTreeMenuItem
                            item={item}
                            onExpand={onExpand}
                            onCollapse={onCollapse}
                            selected={selected}
                          />
                        </div>
                      )}
                    </Draggable>
                  )
                })}
                {droppableProvided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  )
}

export default DraggableTreeMenu
