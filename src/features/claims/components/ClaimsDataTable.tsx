import React, { useMemo, useCallback } from 'react';
import { Box, Typography } from '@mui/material';
import {
    type GridColDef,
    type GridRenderCellParams,
    type GridRowParams,
    type GridRowSelectionModel,
} from '@mui/x-data-grid';
import { DataTable } from '../../../components';
import type { Claim } from '../types';
import { formatCurrency, safeToNumber, safeToDate, formatDate } from '../utils/dataTransform';

interface ClaimsDataTableProps {
    claims: Claim[];
    loading?: boolean;
    onRowClick?: (claim: Claim) => void;
    onSelectionChange?: (selectedClaims: Claim[]) => void;
    searchKeyword?: string;
}

const ClaimsDataTable: React.FC<ClaimsDataTableProps> = ({
    claims,
    loading = false,
    onRowClick,
    onSelectionChange,
}) => {
    const columns: GridColDef<Claim>[] = useMemo(
        () => [
            {
                field: 'number',
                headerName: 'Claim ID',
                width: 120,
                sortable: true,
            },
            {
                field: 'status',
                headerName: 'Status',
                width: 130,
                sortable: true,
                renderCell: (params: GridRenderCellParams<Claim, string>) => (
                    <span
                        style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            backgroundColor: getStatusColor(params.value || ''),
                            color: 'white',
                        }}
                    >
                        {params.value || ''}
                    </span>
                ),
            },
            {
                field: 'amount',
                headerName: 'Claim Amount',
                width: 140,
                type: 'number',
                sortable: true,
                renderCell: (params: GridRenderCellParams<Claim, number>) => formatCurrency(params.value),
            },
            {
                field: 'holder',
                headerName: 'Holder Name',
                width: 180,
                sortable: true,
            },
            {
                field: 'policyNumber',
                headerName: 'Policy Number',
                width: 140,
                sortable: true,
            },
            {
                field: 'insuredItem',
                headerName: 'Insured Item',
                width: 160,
                sortable: true,
            },
            {
                field: 'description',
                headerName: 'Description',
                width: 200,
                sortable: true,
                renderCell: (params: GridRenderCellParams<Claim, string>) => (
                    <div
                        style={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            maxWidth: '200px',
                        }}
                        title={params.value || ''}
                    >
                        {params.value || ''}
                    </div>
                ),
            },
            {
                field: 'incidentDate',
                headerName: 'Incident Date',
                width: 130,
                sortable: true,
                type: 'date',
                valueGetter: (_value: unknown, row: Claim) => safeToDate(row.incidentDate),
                renderCell: (params: GridRenderCellParams<Claim, Date>) => formatDate(params.value),
            },
            {
                field: 'processingFee',
                headerName: 'Processing Fee',
                width: 130,
                type: 'number',
                sortable: true,
                renderCell: (params: GridRenderCellParams<Claim, number>) => formatCurrency(params.value),
            },
            {
                field: 'totalAmount',
                headerName: 'Total Amount',
                width: 130,
                type: 'number',
                sortable: true,
                renderCell: (params: GridRenderCellParams<Claim, number>) => formatCurrency(params.value),
                valueGetter: (_value: unknown, row: Claim) =>
                    safeToNumber(row.amount) + safeToNumber(row.processingFee),
            },
            {
                field: 'createdAt',
                headerName: 'Created At',
                width: 130,
                sortable: true,
                type: 'date',
                valueGetter: (_value: unknown, row: Claim) => safeToDate(row.createdAt),
                renderCell: (params: GridRenderCellParams<Claim, Date>) => formatDate(params.value),
            },
        ],
        [],
    );

    const handleRowClick = useCallback(
        (params: GridRowParams<Claim>) => {
            if (onRowClick) {
                onRowClick(params.row);
            }
        },
        [onRowClick],
    );

    const handleSelectionChange = useCallback(
        (newSelectionModel: GridRowSelectionModel) => {
            if (onSelectionChange) {
                const selectedIndices = newSelectionModel as unknown as (string | number)[];
                const selectedClaims = claims.filter((_, index) => selectedIndices.indexOf(index) !== -1);
                onSelectionChange(selectedClaims);
            }
        },
        [onSelectionChange, claims],
    );

    // Add empty state handling
    if (!loading && claims.length === 0) {
        return (
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                p={4}
                minHeight={200}
            >
                <Typography variant="h6" color="text.secondary" gutterBottom>
                    No claims found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Try adjusting your search criteria or create a new claim.
                </Typography>
            </Box>
        );
    }

    return (
        <DataTable<Claim>
            rows={claims}
            columns={columns}
            loading={loading}
            height={600}
            pageSize={100}
            pageSizeOptions={[5, 10, 25, 50, 100]}
            checkboxSelection
            disableRowSelectionOnClick={false}
            disableColumnMenu
            disableColumnSort
            onRowClick={handleRowClick}
            onRowSelectionModelChange={handleSelectionChange}
            getRowId={(row) => row.id}
            sx={{
                '& .MuiDataGrid-row:hover': {
                    backgroundColor: 'action.hover',
                    cursor: 'pointer',
                },
                '& .MuiDataGrid-cell:focus': {
                    outline: 'none',
                },
            }}
        />
    );
};

// Helper function to get status color
const getStatusColor = (status: string): string => {
    switch (status) {
        case 'Submitted':
            return '#ff9800'; // Orange
        case 'Approved':
            return '#4caf50'; // Green
        case 'Processed':
            return '#2196f3'; // Blue
        case 'Completed':
            return '#8bc34a'; // Light Green
        case 'Rejected':
            return '#f44336'; // Red
        default:
            return '#9e9e9e'; // Grey
    }
};

export default ClaimsDataTable;
