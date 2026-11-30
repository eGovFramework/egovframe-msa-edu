import React from 'react'
import { Breakpoint, useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

type HiddenKey = `${Breakpoint}Up` | `${Breakpoint}Down`

export type HiddenProps = Partial<Record<HiddenKey, boolean>> & {
  children?: React.ReactNode
}

/**
 * 화면 크기(breakpoint)에 따라 자식 요소를 숨긴다.
 * MUI v9 에서 제거된 Hidden 컴포넌트를 대체하며, MUI v5 Hidden(js) 과 같은 의미로 동작한다.
 *  - xxUp   : theme.breakpoints.up(xx)   (xx 이상) 에서 숨김
 *  - xxDown : theme.breakpoints.down(xx) (xx 미만) 에서 숨김
 */
const Hidden = ({ children, ...props }: HiddenProps) => {
  const theme = useTheme()
  const queries = (Object.keys(props) as HiddenKey[])
    .filter(key => props[key])
    .map(key =>
      key.endsWith('Up')
        ? theme.breakpoints.up(key.replace('Up', '') as Breakpoint)
        : theme.breakpoints.down(key.replace('Down', '') as Breakpoint),
    )
  // 조건이 없으면 일치하지 않는 미디어쿼리로 처리한다.
  const query =
    queries.length > 0 ? queries.join(', ').replace(/@media /g, '') : 'not all'
  const hidden = useMediaQuery(`@media ${query}`)

  return hidden ? null : <>{children}</>
}

export default Hidden
