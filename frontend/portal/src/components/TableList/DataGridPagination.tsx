import React from 'react'
import Pagination, { PaginationProps } from '@mui/material/Pagination'
import {
  gridPageCountSelector,
  gridPageSelector,
  useGridApiContext,
  useGridSelector,
} from '@mui/x-data-grid'
import PaginationItem from '@mui/material/PaginationItem'

interface DataGridPaginationProps extends PaginationProps {}

/**
 * DataGrid pagination slot
 * (useGridSlotComponentProps → useGridApiContext + selector 로 변경)
 */
const DataGridPagination = (props: DataGridPaginationProps) => {
  const apiRef = useGridApiContext()
  const page = useGridSelector(apiRef, gridPageSelector)
  const pageCount = useGridSelector(apiRef, gridPageCountSelector)

  return (
    <div className="paging">
      <Pagination
        color="primary"
        page={page + 1}
        count={pageCount}
        showFirstButton={true}
        showLastButton={true}
        renderItem={item => <PaginationItem {...item} />}
        onChange={(event, value) => apiRef.current.setPage(value - 1)}
        {...props}
      />
    </div>
  )
}

export default DataGridPagination
