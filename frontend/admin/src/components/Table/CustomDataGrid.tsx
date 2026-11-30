import {
  GRID_PAGE_SIZE,
  GRID_ROWS_PER_PAGE_OPTION,
  GRID_ROW_HEIGHT,
} from '@constants'
import { makeStyles } from 'tss-react/mui'
import {
  DataGrid,
  DataGridProps,
  GridPaginationModel,
  GridValidRowModel,
} from '@mui/x-data-grid'
import * as React from 'react'
import DataGridPagination from './DataGridPagination'

/**
 * 기존(@material-ui/data-grid 4.x) 페이징 속성을 유지하면서 MUI X DataGrid 의
 * paginationModel / onPaginationModelChange / pageSizeOptions 로 변환하여 전달한다.
 */
export interface IDataGridProps<R extends GridValidRowModel = any> extends Omit<
  DataGridProps<R>,
  'classes'
> {
  /** 0 부터 시작하는 현재 페이지 */
  page?: number
  /** 페이지 당 행 수 */
  pageSize?: number
  /** 페이지 당 행 수 선택 목록 */
  rowsPerPageOptions?: number[]
  /** 페이지 변경 시 호출 (0 부터 시작하는 page) */
  onPageChange?: (page: number, details?: any) => void
  /** 페이지 당 행 수 변경 시 호출 */
  onPageSizeChange?: (pageSize: number, details?: any) => void
  /** 화면 스타일 클래스 (root 만 DataGrid 에 적용) */
  classes?: Partial<Record<string, string>>
}

const useStyles = makeStyles()({
  root: {
    '& .hover': {
      cursor: 'pointer',
      color: '#1a3e72',
    },
  },
})

export default function CustomDataGrid(props: IDataGridProps) {
  const {
    columns,
    rows,
    page,
    pageSize,
    rowsPerPageOptions,
    onPageChange,
    onPageSizeChange,
    rowHeight,
    getRowId,
    classes: customClasses,
    ...rest
  } = props
  const { classes, cx } = useStyles()

  const [innerModel, setInnerModel] = React.useState<GridPaginationModel>({
    page: page || 0,
    pageSize: pageSize || GRID_PAGE_SIZE,
  })

  // 외부(page, pageSize) 값이 바뀌면 내부 상태도 맞춘다.
  React.useEffect(() => {
    setInnerModel(prev => ({
      page: page ?? prev.page,
      pageSize: pageSize ?? prev.pageSize,
    }))
  }, [page, pageSize])

  const handlePaginationModelChange = (
    model: GridPaginationModel,
    details: any,
  ) => {
    if (model.page !== innerModel.page) {
      onPageChange?.(model.page, details)
    }
    if (model.pageSize !== innerModel.pageSize) {
      onPageSizeChange?.(model.pageSize, details)
    }
    setInnerModel(model)
  }

  return (
    <div className={classes.root}>
      <DataGrid
        {...rest}
        className={cx(customClasses?.root, rest.className)}
        rows={rows || []}
        columns={columns}
        rowHeight={rowHeight || GRID_ROW_HEIGHT}
        paginationModel={innerModel}
        onPaginationModelChange={handlePaginationModelChange}
        pageSizeOptions={rowsPerPageOptions || GRID_ROWS_PER_PAGE_OPTION}
        autoHeight
        pagination
        slots={{ pagination: DataGridPagination, ...rest.slots }}
        getRowId={getRowId || (r => r.id)}
      />
    </div>
  )
}
