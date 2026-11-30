import { IMenuTree } from '@service'
import { atom } from 'jotai'
import { primitiveAtom } from './utils'

type ExpandedType = 'expand' | 'collapse' | 'none'

export const draggableTreeExpandedAtom = atom<ExpandedType>('none')

export const draggableTreeSelectedAtom = primitiveAtom<IMenuTree | undefined>(
  undefined,
)

export const treeChangeNameAtom = atom<{
  state: 'change' | 'complete' | 'none'
  id?: number
  name?: string
}>({
  state: 'none',
})
