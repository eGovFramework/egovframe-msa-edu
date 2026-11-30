import { atom } from 'jotai'

export const detailButtonsSnackAtom = atom<'none' | 'success' | 'loading'>(
  'none',
)
