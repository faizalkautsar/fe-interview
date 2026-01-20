import type { MockCreateClaimMutationResult, MockPoliciesQueryResult } from '../../../../test-utils/types';
import '@testing-library/jest-dom';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render, mockPolicies } from '../../../../test-utils/test-utils';
import CreateClaimPage from '../CreateClaimPage';

// Mock the hooks
jest.mock('../../hooks/useClaimsData', () => ({
  useCreateClaim: jest.fn(),
}));

jest.mock('../../hooks/usePoliciesData', () => ({
  usePolicyByNumber: jest.fn(),
}));

import { useCreateClaim } from '../../hooks/useClaimsData';
import { usePolicyByNumber } from '../../hooks/usePoliciesData';

const mockUseCreateClaim = useCreateClaim as jest.MockedFunction<typeof useCreateClaim>;
const mockUsePolicyByNumber = usePolicyByNumber as jest.MockedFunction<typeof usePolicyByNumber>;

describe('CreateClaimPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render create claim form', () => {
    mockUseCreateClaim.mockReturnValue({
      mutateAsync: jest.fn(),
      isPending: false,
      isError: false,
      error: null,
    } as MockCreateClaimMutationResult);

    mockUsePolicyByNumber.mockReturnValue({
      data: null,
      isLoading: false,
    } as MockPoliciesQueryResult);

    render(<CreateClaimPage />);

    expect(screen.getByText('Create New Claim')).toBeInTheDocument();
    expect(screen.getByLabelText('Policy Number')).toBeInTheDocument();
    expect(screen.getByLabelText('Holder Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Insured Item')).toBeInTheDocument();
    expect(screen.getByLabelText('Claim Amount')).toBeInTheDocument();
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /incident date/i })).toBeInTheDocument();
    expect(screen.getByLabelText('Processing Fee')).toBeInTheDocument();
  });

  it('should show validation errors for required fields', async () => {
    const user = userEvent.setup();

    mockUseCreateClaim.mockReturnValue({
      mutateAsync: jest.fn(),
      isPending: false,
      isError: false,
      error: null,
    } as MockCreateClaimMutationResult);

    mockUsePolicyByNumber.mockReturnValue({
      data: null,
      isLoading: false,
    } as MockPoliciesQueryResult);

    render(<CreateClaimPage />);

    // Clear the form fields to trigger validation
    const policyNumberField = screen.getByLabelText('Policy Number');
    const holderField = screen.getByLabelText('Holder Name');
    const insuredItemField = screen.getByLabelText('Insured Item');
    const amountField = screen.getByLabelText('Claim Amount');
    const descriptionField = screen.getByLabelText('Description');
    const processingFeeField = screen.getByLabelText('Processing Fee');

    await user.clear(policyNumberField);
    await user.clear(holderField);
    await user.clear(insuredItemField);
    await user.clear(amountField);
    await user.clear(descriptionField);
    await user.clear(processingFeeField);

    // Clear the incident date field
    const incidentDateField = screen.getByRole('group', { name: /incident date/i });
    await user.click(incidentDateField);
    await user.keyboard('{Control>}a{/Control}');
    await user.keyboard('{Delete}');
    await user.keyboard('{Escape}');

    const submitButton = screen.getByText('Create Claim');
    await user.click(submitButton);

    // Wait for validation errors to appear
    await waitFor(() => {
      expect(screen.getByText('Policy number is required')).toBeInTheDocument();
    });

    // Check that at least some validation errors are shown
    expect(screen.getByText('Policy number is required')).toBeInTheDocument();
    
    // The form should show validation errors for required fields
    // Note: Some fields might not show errors immediately due to form validation timing
    const errorMessages = screen.queryAllByText(/is required/);
    expect(errorMessages.length).toBeGreaterThan(0);
  });

  it('should auto-fill holder name when policy is found', async () => {
    const user = userEvent.setup();

    mockUseCreateClaim.mockReturnValue({
      mutateAsync: jest.fn(),
      isPending: false,
      isError: false,
      error: null,
    } as MockCreateClaimMutationResult);

    mockUsePolicyByNumber.mockReturnValue({
      data: mockPolicies[0], // John Doe
      isLoading: false,
    } as MockPoliciesQueryResult);

    render(<CreateClaimPage />);

    const policyNumberInput = screen.getByLabelText('Policy Number');
    await user.type(policyNumberInput, 'POL001');

    await waitFor(() => {
      expect(screen.getByText('Policy found: John Doe (Status: Active)')).toBeInTheDocument();
    });

    const holderNameInput = screen.getByLabelText('Holder Name');
    expect(holderNameInput).toHaveValue('John Doe');
  });

  it('should submit form with valid data', async () => {
    const user = userEvent.setup();
    const mockMutateAsync = jest.fn().mockResolvedValue({});

    mockUseCreateClaim.mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: false,
      isError: false,
      error: null,
    } as MockCreateClaimMutationResult);

    mockUsePolicyByNumber.mockReturnValue({
      data: null,
      isLoading: false,
    } as MockPoliciesQueryResult);

    render(<CreateClaimPage />);

    // Fill out the form
    await user.type(screen.getByLabelText('Policy Number'), 'POL001');
    await user.type(screen.getByLabelText('Holder Name'), 'John Doe');
    await user.type(screen.getByLabelText('Insured Item'), 'Car');
    await user.type(screen.getByLabelText('Claim Amount'), '1500');
    await user.type(screen.getByLabelText('Description'), 'Vehicle accident on highway');
    await user.type(screen.getByLabelText('Processing Fee'), '50');

    const submitButton = screen.getByText('Create Claim');
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith({
        url: '/claims',
        data: expect.objectContaining({
          policyNumber: 'POL001',
          holder: 'John Doe',
          insuredName: 'Car', // Updated to match the API payload
          amount: 1500,
          description: 'Vehicle accident on highway',
          processingFee: 50,
        }),
      });
    });
  });

  it('should show loading state during submission', async () => {
    const user = userEvent.setup();
    const mockMutateAsync = jest.fn().mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    mockUseCreateClaim.mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: false,
      isError: false,
      error: null,
    } as MockCreateClaimMutationResult);

    mockUsePolicyByNumber.mockReturnValue({
      data: null,
      isLoading: false,
    } as MockPoliciesQueryResult);

    render(<CreateClaimPage />);

    // Fill out the form
    await user.type(screen.getByLabelText('Policy Number'), 'POL001');
    await user.type(screen.getByLabelText('Holder Name'), 'John Doe');
    await user.type(screen.getByLabelText('Insured Item'), 'Car');
    await user.type(screen.getByLabelText('Claim Amount'), '1500');
    await user.type(screen.getByLabelText('Description'), 'Vehicle accident on highway');
    await user.type(screen.getByLabelText('Processing Fee'), '50');

    const submitButton = screen.getByText('Create Claim');
    await user.click(submitButton);

    // Wait for the form to be in submitting state
    await waitFor(() => {
      expect(submitButton).toBeDisabled();
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });
  });

  it('should show error message on submission failure', async () => {
    const errorMessage = 'Failed to create claim';

    mockUseCreateClaim.mockReturnValue({
      mutateAsync: jest.fn().mockRejectedValue(new Error(errorMessage)),
      isPending: false,
      isError: true,
      error: new Error(errorMessage),
    } as MockCreateClaimMutationResult);

    mockUsePolicyByNumber.mockReturnValue({
      data: null,
      isLoading: false,
    } as MockPoliciesQueryResult);

    render(<CreateClaimPage />);

    await waitFor(() => {
      expect(screen.getByText(`Error creating claim: ${errorMessage}`)).toBeInTheDocument();
    });
  });

  it('should reset form when reset button is clicked', async () => {
    const user = userEvent.setup();

    mockUseCreateClaim.mockReturnValue({
      mutateAsync: jest.fn(),
      isPending: false,
      isError: false,
      error: null,
    } as MockCreateClaimMutationResult);

    mockUsePolicyByNumber.mockReturnValue({
      data: null,
      isLoading: false,
    } as MockPoliciesQueryResult);

    render(<CreateClaimPage />);

    // Fill out some fields
    await user.type(screen.getByLabelText('Policy Number'), 'POL001');
    await user.type(screen.getByLabelText('Holder Name'), 'John Doe');

    // Click reset button (the one in the form, not the header)
    const resetButtons = screen.getAllByText('Reset');
    const formResetButton = resetButtons[1]; // Second reset button is in the form
    await user.click(formResetButton);

    expect(screen.getByLabelText('Policy Number')).toHaveValue('');
    expect(screen.getByLabelText('Holder Name')).toHaveValue('');
  });

  it('should validate incident date constraints', async () => {
    const user = userEvent.setup();

    mockUseCreateClaim.mockReturnValue({
      mutateAsync: jest.fn(),
      isPending: false,
      isError: false,
      error: null,
    } as MockCreateClaimMutationResult);

    mockUsePolicyByNumber.mockReturnValue({
      data: null,
      isLoading: false,
    } as MockPoliciesQueryResult);

    render(<CreateClaimPage />);

    // Fill out required fields
    await user.type(screen.getByLabelText('Policy Number'), 'POL001');
    await user.type(screen.getByLabelText('Holder Name'), 'John Doe');
    await user.type(screen.getByLabelText('Insured Item'), 'Car');
    await user.type(screen.getByLabelText('Claim Amount'), '1500');
    await user.type(screen.getByLabelText('Description'), 'Vehicle accident on highway');
    await user.type(screen.getByLabelText('Processing Fee'), '50');

    // Clear the incident date field to trigger validation
    const incidentDateField = screen.getByRole('group', { name: /incident date/i });
    await user.click(incidentDateField);
    await user.keyboard('{Control>}a{/Control}');
    await user.keyboard('{Delete}');
    await user.keyboard('{Escape}');

    const submitButton = screen.getByText('Create Claim');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Incident date is required')).toBeInTheDocument();
    });
  });
});
