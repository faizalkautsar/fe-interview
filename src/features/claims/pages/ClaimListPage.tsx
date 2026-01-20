import React from "react";
import {
  Box,
  Paper,
  Button,
  Chip,
} from "@mui/material";
import {
  Add as AddIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import ClaimsDataTable from "../components/ClaimsDataTable";
import { WelcomeModal } from "../../../components";
import { PageHeader } from "../../../components/layout/PageHeader";
import { SearchAndFilterBar } from "../../../components/filters/SearchAndFilterBar";
import { LoadingState } from "../../../components/common/LoadingState";
import { ErrorState } from "../../../components/common/ErrorState";
import { useClaimsList } from "../hooks/useClaimsList";

const ClaimListPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    claims,
    isLoading,
    isError,
    error,
    refetch,
    searchQuery,
    setSearchQuery,
    selectedClaims,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    showWelcomeModal,
    handleRowClick,
    handleSelectionChange,
    handleClearFilters,
    handleWelcomeModalClose,
  } = useClaimsList();

  const handleCreateClaim = () => {
    navigate('/claims/new');
  };

  const headerActions = (
    <Button
      variant="contained"
      startIcon={<AddIcon />}
      onClick={handleCreateClaim}
    >
      Create Claim
    </Button>
  );

  if (isLoading) {
    return (
      <Box p={3}>
        <PageHeader title="Claims Management" actions={headerActions} />
        <LoadingState message="Loading claims..." height="400px" />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box p={3}>
        <PageHeader title="Claims Management" actions={headerActions} />
        <ErrorState error={error} onRetry={refetch} />
      </Box>
    );
  }

  return (
    <Box p={3}>
      {/* Header */}
      <PageHeader
        title="Claims Management"
        actions={headerActions}
      />

      {/* Stats */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Box display="flex" gap={2} flexWrap="wrap">
          <Chip
            label={`Total Claims: ${claims.length}`}
            color="primary"
            variant="outlined"
          />
          {selectedClaims.length > 0 && (
            <Chip
              label={`Selected: ${selectedClaims.length}`}
              color="secondary"
              variant="outlined"
            />
          )}
        </Box>
      </Paper>

      {/* Search and Filter Section */}
      <SearchAndFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onRefresh={refetch}
        onClearFilters={handleClearFilters}
        isLoading={isLoading}
      />

      {/* Claims Data Table */}
      <ClaimsDataTable
        claims={claims}
        onRowClick={handleRowClick}
        onSelectionChange={handleSelectionChange}
      />

      {/* Welcome Modal */}
      <WelcomeModal
        open={showWelcomeModal}
        onClose={handleWelcomeModalClose}
      />
    </Box>
  );
};

export default ClaimListPage;
