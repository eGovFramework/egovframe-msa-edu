import { pageAtom, pageSelector } from '@stores'
import { useState } from 'react'
import { useAtomValue, useSetAtom } from 'jotai'

export default function usePage(conditionKey: string, initPage: number = 0) {
  const pageState = useAtomValue(pageAtom(conditionKey))
  const setValue = useSetAtom(pageSelector(conditionKey))

  const [page, setPage] = useState<number>(pageState || initPage)

  const setPageValue = (num: number) => {
    setValue(num)
    setPage(num)
  }

  return { page, setPageValue }
}
