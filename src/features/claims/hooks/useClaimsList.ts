import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useClaims } from './useClaimsData';
import type { Claim, ClaimStatus } from '../types';

type SortOption =
    | 'newest'
    | 'oldest'
    | 'amountHigh'
    | 'amountLow'
    | 'processingFeeHigh'
    | 'processingFeeLow'
    | 'totalAmountHigh'
    | 'totalAmountLow'
    | 'holderA'
    | 'holderZ'
    | 'status'
    | 'none';

export const useClaimsList = () => {
    const [searchParams] = useSearchParams();
    const { data: claims = [], isLoading, isError, error, refetch } = useClaims();

    // State management
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedClaims, setSelectedClaims] = useState<Claim[]>([]);
    const [statusFilter, setStatusFilter] = useState<ClaimStatus | 'All'>('All');
    const [sortBy, setSortBy] = useState<SortOption>('none');
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);

    // Check for admin parameter
    useEffect(() => {
        if (searchParams.get('admin') === 'true') {
            setShowWelcomeModal(true);
        }
    }, [searchParams]);

    const getFilteredAndSortedClaims = () => {
        if (claims.length === 0) return [];

        const searchLower = searchQuery.toLowerCase();
        const hasSearch = searchLower.length === 0;
        const hasStatusFilter = statusFilter !== 'All';

        const filtered = claims.filter((claim) => {
            if (hasStatusFilter && claim.status !== statusFilter) {
                return false;
            }

            if (hasSearch) {
                const numberLower = claim.number.toLowerCase();
                const holderLower = claim.holder.toLowerCase();
                const policyLower = claim.policyNumber.toLowerCase();

                if (
                    !numberLower.includes(searchLower) &&
                    !holderLower.includes(searchLower) &&
                    !policyLower.includes(searchLower)
                ) {
                    return false;
                }
            }

            return true;
        });

        if (sortBy !== 'none' && filtered.length > 0) {
            const sortFunction = (a: Claim, b: Claim) => {
                switch (sortBy) {
                    case 'newest':
                        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                    case 'oldest':
                        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
                    case 'amountHigh':
                        return Number(b.amount) - Number(a.amount);
                    case 'amountLow':
                        return Number(a.amount) - Number(b.amount);
                    case 'processingFeeHigh':
                        return Number(b.processingFee) - Number(a.processingFee);
                    case 'processingFeeLow':
                        return Number(a.processingFee) - Number(b.processingFee);
                    case 'totalAmountHigh': {
                        const totalA = Number(a.amount) + Number(a.processingFee);
                        const totalB = Number(b.amount) + Number(b.processingFee);
                        return totalB - totalA;
                    }
                    case 'totalAmountLow': {
                        const totalA = Number(a.amount) + Number(a.processingFee);
                        const totalB = Number(b.amount) + Number(b.processingFee);
                        return totalA - totalB;
                    }
                    case 'holderA':
                        return a.holder.localeCompare(b.holder);
                    case 'holderZ':
                        return b.holder.localeCompare(a.holder);
                    case 'status':
                        return a.status.localeCompare(b.status);
                    default:
                        return 0;
                }
            };

            filtered.sort(sortFunction);
        }

        return filtered;
    };



    // Event handlers with useCallback for performance
    const handleRowClick = useCallback((claim: Claim) => {
        console.log('Clicked claim:', claim);
        // TODO: Navigate to claim details or open modal
    }, []);

    const handleSelectionChange = useCallback((newSelection: Claim[]) => {
        setSelectedClaims(newSelection);
    }, []);

    const handleClearFilters = useCallback(() => {
        setSearchQuery('');
        setStatusFilter('All');
        setSortBy('none');
    }, []);

    const handleWelcomeModalClose = useCallback(() => {
        setShowWelcomeModal(false);
        // Remove admin parameter from URL
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.delete('admin');
        window.history.replaceState(
            {},
            '',
            `${window.location.pathname}${newSearchParams.toString() ? `?${newSearchParams.toString()}` : ''}`,
        );
    }, [searchParams]);

    return {
        // Data
        claims: getFilteredAndSortedClaims(),
        isLoading,
        isError,
        error,
        refetch,

        // State
        searchQuery,
        setSearchQuery,
        selectedClaims,
        statusFilter,
        setStatusFilter,
        sortBy,
        setSortBy,
        showWelcomeModal,

        // Handlers
        handleRowClick,
        handleSelectionChange,
        handleClearFilters,
        handleWelcomeModalClose,
    };
};
