import { CollapseColDef } from '@components/TableList'
import { GridColDef } from '@mui/x-data-grid'
import { Page } from '@service'
import { TFunction } from 'i18next'

export * from './NormalBoardList'
export * from './FAQBoardList'
export * from './QnABoardList'

/**
 * 목록 컬럼 생성 함수 (DataGrid 는 GridColDef, 접히는 테이블은 CollapseColDef 사용)
 */
export type ColumnsType<C extends GridColDef | CollapseColDef = GridColDef> = (
  data: Page,
  t?: TFunction,
) => C[]
