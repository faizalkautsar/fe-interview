import React from 'react';
import Box from '@mui/material/Box';
import { DataGrid, type GridColDef, type GridRowsProp, type GridPaginationModel, type GridValidRowModel, type GridRowParams, type GridRowSelectionModel, type GridCallbackDetails } from '@mui/x-data-grid';

export interface DataTableProps<T extends GridValidRowModel = GridValidRowModel> {
  rows: GridRowsProp<T>;
  columns: GridColDef<T>[];
  loading?: boolean;
  height?: number | string;
  width?: number | string;
  pageSize?: number;
  pageSizeOptions?: number[];
  checkboxSelection?: boolean;
  disableRowSelectionOnClick?: boolean;
  disableColumnMenu?: boolean;
  disableColumnFilter?: boolean;
  disableColumnSort?: boolean;
  disableColumnResize?: boolean;
  hideFooter?: boolean;
  hideFooterPagination?: boolean;
  hideFooterSelectedRowCount?: boolean;
  onRowClick?: (params: GridRowParams<T>) => void;
  onRowSelectionModelChange?: (newSelectionModel: GridRowSelectionModel, details: GridCallbackDetails) => void;
  onPaginationModelChange?: (model: GridPaginationModel) => void;
  getRowId?: (row: T) => string | number;
  sx?: Record<string, unknown>;
  className?: string;
  // Additional DataGrid props
  initialState?: Record<string, unknown>;
  slots?: Record<string, unknown>;
  slotProps?: Record<string, unknown>;
}

const DataTable = React.memo(<T extends GridValidRowModel>({
  rows,
  columns,
  loading = false,
  height = 400,
  width = '100%',
  pageSize = 10,
  pageSizeOptions = [5, 10, 25, 50, 100],
  checkboxSelection = false,
  disableRowSelectionOnClick = true,
  disableColumnMenu = false,
  disableColumnFilter = false,
  disableColumnSort = false,
  disableColumnResize = false,
  hideFooter = false,
  hideFooterPagination = false,
  hideFooterSelectedRowCount = false,
  onRowClick,
  onRowSelectionModelChange,
  onPaginationModelChange,
  getRowId,
  sx,
  className,
  initialState,
  slots,
  slotProps,
  ...otherProps
}: DataTableProps<T>) => {
  const defaultInitialState = React.useMemo(() => ({
    pagination: {
      paginationModel: {
        pageSize: pageSize,
      },
    },
    ...initialState,
  }), [pageSize, initialState]);

  return (
    <Box
      sx={{
        height: height,
        width: width,
        ...sx
      }}
      className={className}
    >
      <DataGrid<T>
        rows={rows}
        columns={columns}
        loading={loading}
        initialState={defaultInitialState}
        pageSizeOptions={pageSizeOptions}
        checkboxSelection={checkboxSelection}
        disableRowSelectionOnClick={disableRowSelectionOnClick}
        disableColumnMenu={disableColumnMenu}
        disableColumnFilter={disableColumnFilter}
        disableColumnSorting={disableColumnSort}
        disableColumnResize={disableColumnResize}
        hideFooter={hideFooter}
        hideFooterPagination={hideFooterPagination}
        hideFooterSelectedRowCount={hideFooterSelectedRowCount}
        onRowClick={onRowClick}
        onRowSelectionModelChange={onRowSelectionModelChange}
        onPaginationModelChange={onPaginationModelChange}
        getRowId={getRowId}
        slots={slots}
        slotProps={slotProps}

        // Performance optimizations
        rowHeight={52}
        columnHeaderHeight={56}
        disableVirtualization={rows.length < 50} // Enable virtualization for smaller datasets
        // Reduce re-renders
        getRowClassName={() => 'data-grid-row'}
        // Enable row grouping for better performance
        experimentalFeatures={{}}
        {...otherProps}
      />
    </Box>
  );
}) as <T extends GridValidRowModel>(props: DataTableProps<T>) => React.JSX.Element;

export default DataTable;
