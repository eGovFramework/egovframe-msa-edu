import { atom, Atom, PrimitiveAtom } from 'jotai'

/**
 * key 별로 동일한 atom 인스턴스를 돌려주는 atom family
 * (Recoil atomFamily/selectorFamily 대체 — jotai 3 에서는 atomFamily 가 jotai/utils 에서 분리되어 직접 구현)
 */
export const atomFamily = <Param, AtomType extends Atom<unknown>>(
  initializeAtom: (param: Param) => AtomType,
) => {
  const atoms = new Map<Param, AtomType>()
  return (param: Param): AtomType => {
    let item = atoms.get(param)
    if (!item) {
      item = initializeAtom(param)
      atoms.set(param, item)
    }
    return item
  }
}

/**
 * 쓰기 가능한 primitive atom 을 생성한다.
 * (tsconfig strict=false 환경에서 초기값이 null/undefined 이면 읽기 전용 atom 오버로드로
 *  추론되는 문제를 피하기 위해 사용한다)
 */
export const primitiveAtom = <Value>(
  initialValue: Value,
): PrimitiveAtom<Value> => atom<Value>(initialValue)
