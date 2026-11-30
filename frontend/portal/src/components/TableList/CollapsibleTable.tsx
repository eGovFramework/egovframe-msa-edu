import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import { GridRowId, GridRowsProp, GridValidRowModel } from '@mui/x-data-grid'
import useWidth from '@hooks/useWidth'
import React from 'react'
import CollapseRow from './CollapseRow'
import CustomPagination from './CustomPagination'

/**
 * 접히는 테이블(DataGrid 미사용)의 컬럼 정의
 * DataGrid GridColDef 와 같은 이름의 속성을 사용한다.
 */
export interface CollapseColDef {
  field: string
  headerName?: string
  headerAlign?: 'left' | 'right' | 'center'
  align?: 'left' | 'right' | 'center'
  width?: number
  flex?: number
  sortable?: boolean
  editable?: boolean
  headerClassName?: string
  cellClassName?: string
  valueFormatter?: (value: any, row: GridValidRowModel) => React.ReactNode
  renderCell?: (params: CollapseCellParams) => React.ReactNode
}

export interface CollapseCellParams {
  id: GridRowId
  field: string
  value: any
  formattedValue: any
  row: GridValidRowModel
}

interface CollapsibleTableProps {
  hideColumns?: boolean
  columns: CollapseColDef[]
  xsColumns: CollapseColDef[]
  rows: GridRowsProp
  rowId?: GridRowId
  renderCollapseRow: (row: GridValidRowModel) => React.ReactNode
  page: number
  first: boolean
  last: boolean
  totalPages: number
  handleChangePage: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    page: number,
  ) => void
}

const CollapsibleTable = (props: CollapsibleTableProps) => {
  const width = useWidth()
  const {
    hideColumns = false,
    columns,
    xsColumns,
    rows,
    rowId = 'id',
    renderCollapseRow,
    page,
    first,
    last,
    totalPages,
    handleChangePage,
  } = props

  return (
    <TableContainer className="collapsible" component={Paper}>
      {rows.length > 0 ? (
        <Table aria-label="collapsible table">
          {!hideColumns && (
            <TableHead>
              <TableRow>
                {width === 'xs'
                  ? xsColumns.map(item => (
                      <TableCell
                        key={`collapse-header-row-${item.field}`}
                        align={item.headerAlign}
                        className={String(item.headerClassName) || ''}
                      >
                        {item.headerName}
                      </TableCell>
                    ))
                  : columns.map(item => (
                      <TableCell
                        key={`collapse-header-row-${item.field}`}
                        align={item.headerAlign}
                        className={String(item.headerClassName) || ''}
                      >
                        {item.headerName}
                      </TableCell>
                    ))}
                <TableCell />
              </TableRow>
            </TableHead>
          )}
          <TableBody>
            {rows.map(row => (
              <CollapseRow
                key={`collapse-body-row-${row[rowId]}`}
                columns={width === 'xs' ? xsColumns : columns}
                row={row}
                rowId={rowId}
                collapseClassName="content"
                collapseColumn={renderCollapseRow(row)}
              />
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="no-rows">No rows</div>
      )}

      <CustomPagination
        page={page}
        first={first}
        last={last}
        onChangePage={handleChangePage}
        totalPages={totalPages}
      />
    </TableContainer>
  )
}

export default CollapsibleTable
