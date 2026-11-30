import { atom } from 'jotai'
import { atomFamily, primitiveAtom } from './utils'
import { fieldIdsAtom } from './condition'

/**
 * page 상태관리
 * key를 기준으로 메뉴별로 사용
 */

export const pageAtom = atomFamily((_id: string) =>
  primitiveAtom<number>(undefined),
)

export const pageSelector = atomFamily((id: string) =>
  atom(
    get => get(pageAtom(id)),
    (get, set, newValue: number) => {
      set(pageAtom(id), newValue)
      const ids = get(fieldIdsAtom)
      if (!ids.includes(id)) {
        set(fieldIdsAtom, prev => [...prev, id])
      }
    },
  ),
)
