import { atom } from 'jotai'
import { atomFamily, primitiveAtom } from './utils'

/**
 * 조회조건 상태관리
 * key를 기준으로 메뉴별로 사용
 */

export type conditionValue = { [key: string]: string }

export const conditionAtom = atomFamily((_id: string) =>
  primitiveAtom<conditionValue>(undefined),
)

export const fieldIdsAtom = atom<string[]>([])

export const conditionSelector = atomFamily((id: string) =>
  atom(
    get => get(conditionAtom(id)),
    (get, set, newValue: conditionValue) => {
      set(conditionAtom(id), newValue)
      const ids = get(fieldIdsAtom)
      if (!ids.includes(id)) {
        set(fieldIdsAtom, prev => [...prev, id])
      }
    },
  ),
)
