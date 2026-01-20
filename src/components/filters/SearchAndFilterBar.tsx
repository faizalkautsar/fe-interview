import React, { useCallback } from 'react';
import {
  Paper,
  Stack,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  Button,
} from '@mui/material';
import {
  Search as SearchIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Sort as SortIcon,
} from '@mui/icons-material';
import { responsiveStyles } from '../../lib/utils/responsiveStyles';
import type { ClaimStatus } from '../../features/claims/types';

type SortOption =
  | "newest"
  | "oldest"
  | "amountHigh"
  | "amountLow"
  | "processingFeeHigh"
  | "processingFeeLow"
  | "totalAmountHigh"
  | "totalAmountLow"
  | "holderA"
  | "holderZ"
  | "status"
  | "none";

interface SearchAndFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: ClaimStatus | "All";
  onStatusFilterChange: (status: ClaimStatus | "All") => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onRefresh: () => void;
  onClearFilters: () => void;
  isLoading?: boolean;
}

// Memoize static options to prevent re-creation on every render
const sortOptions = [
  { value: "none", label: "No Sorting" },
  { value: "newest", label: "Newest Created" },
  { value: "oldest", label: "Oldest Created" },
  { value: "amountHigh", label: "Largest Claim Amount" },
  { value: "amountLow", label: "Smallest Claim Amount" },
  { value: "processingFeeHigh", label: "Largest Processing Fee" },
  { value: "processingFeeLow", label: "Smallest Processing Fee" },
  { value: "totalAmountHigh", label: "Largest Total Amount" },
  { value: "totalAmountLow", label: "Smallest Total Amount" },
  { value: "holderA", label: "Holder A-Z" },
  { value: "holderZ", label: "Holder Z-A" },
  { value: "status", label: "By Status" },
] as const;

const statusOptions: (ClaimStatus | "All")[] = ["All", "Submitted", "Approved", "Processed", "Completed", "Rejected"] as const;

export const SearchAndFilterBar: React.FC<SearchAndFilterBarProps> = React.memo(({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortChange,
  onRefresh,
  onClearFilters,
  isLoading = false,
}) => {
  // Memoize event handlers to prevent unnecessary re-renders
  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  }, [onSearchChange]);

  const handleStatusFilterChange = useCallback((event: { target: { value: unknown } }) => {
    onStatusFilterChange(event.target.value as ClaimStatus | "All");
  }, [onStatusFilterChange]);

  const handleSortChange = useCallback((event: { target: { value: unknown } }) => {
    onSortChange(event.target.value as SortOption);
  }, [onSortChange]);

  const handleClearSearch = useCallback(() => {
    onSearchChange("");
  }, [onSearchChange]);

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Stack
        {...responsiveStyles.columnToRow}
        spacing={2}
        {...responsiveStyles.stretchToCenter}
        sx={{ flexWrap: "wrap" }}
      >
        {/* Search Field */}
        <TextField
          placeholder="Search claims by ID, holder name, or policy number..."
          value={searchQuery}
          onChange={handleSearchChange}
          // fullWidth
          sx={{ minWidth: { xs: "100%", md: "35%" } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                <Tooltip title="Clear search">
                  <IconButton
                    size="small"
                    onClick={handleClearSearch}
                    edge="end"
                  >
                    <CloseIcon />
                  </IconButton>
                </Tooltip>
              </InputAdornment>
            ),
          }}
        />

        {/* Status Filter */}
        <FormControl sx={{ minWidth: { xs: "100%", md: "150px" } }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            onChange={handleStatusFilterChange}
            input={<OutlinedInput label="Status" />}
          >
            {statusOptions.map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Sort Options */}
        <FormControl sx={{ minWidth: { xs: "100%", md: "200px" } }}>
          <InputLabel>Sort</InputLabel>
          <Select
            value={sortBy}
            onChange={handleSortChange}
            input={<OutlinedInput label="Sort" />}
            startAdornment={
              <InputAdornment position="start">
                <SortIcon />
              </InputAdornment>
            }
          >
            {sortOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Action Buttons */}
        <Stack direction="row" spacing={1}>
          <Tooltip title="Refresh data">
            <IconButton onClick={onRefresh} disabled={isLoading}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>

          <Button
            variant="outlined"
            onClick={onClearFilters}
            size="small"
          >
            Clear Filters
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
});
