import React from 'react'
import {
  DataGrid,
  DataGridProps,
  GridColDef,
  GridPaginationModel,
} from '@mui/x-data-grid'
import { DEFUALT_GRID_PAGE_SIZE } from '@constants'
import useWidth from '@hooks/useWidth'
import DataGridPagination from './DataGridPagination'

/**
 * 기존(@material-ui/data-grid 4.x) 페이징 속성(page, pageSize, onPageChange)을 유지하면서
 * MUI X DataGrid 의 paginationModel / onPaginationModelChange 로 변환하여 전달한다.
 */
interface DataGridTableProps extends DataGridProps {
  xsColumns: GridColDef[]
  page?: number
  pageSize?: number
  onPageChange?: (page: number, details?: any) => void
}

const DataGridTable = (props: DataGridTableProps) => {
  const {
    columns,
    rows,
    xsColumns,
    getRowId,
    page,
    pageSize,
    onPageChange,
    ...rest
  } = props
  const width = useWidth()

  const [paginationModel, setPaginationModel] =
    React.useState<GridPaginationModel>({
      page: page || 0,
      pageSize: pageSize || DEFUALT_GRID_PAGE_SIZE,
    })

  React.useEffect(() => {
    setPaginationModel(prev => ({
      page: page ?? prev.page,
      pageSize: pageSize ?? prev.pageSize,
    }))
  }, [page, pageSize])

  const handlePaginationModelChange = (
    model: GridPaginationModel,
    details: any,
  ) => {
    if (model.page !== paginationModel.page) {
      onPageChange?.(model.page, details)
    }
    setPaginationModel(model)
  }

  return (
    <div className="list">
      <DataGrid
        rows={rows || []}
        columns={width === 'xs' ? xsColumns : columns}
        paginationModel={paginationModel}
        onPaginationModelChange={handlePaginationModelChange}
        pageSizeOptions={[paginationModel.pageSize]}
        disableRowSelectionOnClick
        disableColumnFilter
        disableColumnMenu
        disableDensitySelector
        columnHeaderHeight={width === 'xs' ? 0 : 70}
        rowHeight={width === 'xs' ? 80 : 70}
        autoHeight
        pagination
        slots={{ pagination: DataGridPagination }}
        getRowId={getRowId || (r => r.id)}
        {...rest}
      />
    </div>
  )
}

export default DataGridTable
