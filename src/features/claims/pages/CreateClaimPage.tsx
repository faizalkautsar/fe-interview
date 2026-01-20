import React from 'react';
import {
  Box,
  Paper,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Save as SaveIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/layout/PageHeader';
import { FormSection, FormRow, FormFieldWrapper } from '../../../components/layout/FormSection';
import { FormField } from '../../../components/forms/FormField';
import { DateField } from '../../../components/forms/DateField';
import { useCreateClaimForm, type CreateClaimFormData } from '../hooks/useCreateClaimForm';
import { ERROR_MESSAGES, formatErrorMessage } from '../../../lib/constants/errorMessages';
import { responsiveStyles } from '../../../lib/utils/responsiveStyles';

const CreateClaimPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    form,
    onSubmit,
    handleReset,
    createClaimMutation,
    policyData,
    isPolicyLoading,
  } = useCreateClaimForm();

  const { control, handleSubmit, formState: { isSubmitting } } = form;

  const handleFormSubmit = async (data: CreateClaimFormData) => {
    const success = await onSubmit(data);
    if (success) {
      navigate('/');
    }
  };


  const headerActions = (
    <>
      <Button
        variant="outlined"
        startIcon={<RefreshIcon />}
        onClick={handleReset}
        disabled={isSubmitting}
      >
        Reset
      </Button>
    </>
  );

  return (
    <Box p={3}>
      {/* Header */}
      <PageHeader
        title="Create New Claim"
        showBackButton
        actions={headerActions}
      />

      {/* Form */}
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <FormSection>
            {/* Row 1: Policy Number and Holder Name */}
            <FormRow>
              <FormFieldWrapper>
                <FormField
                  name="policyNumber"
                  control={control}
                  label="Policy Number"
                  helperText="Enter the policy number to auto-fill holder name"
                  InputProps={{
                    endAdornment: isPolicyLoading ? <CircularProgress size={20} /> : null,
                  }}
                />
                {policyData && (
                  <Alert severity="success" sx={{ mt: 1 }}>
                    Policy found: {policyData.holder} (Status: {policyData.status})
                  </Alert>
                )}
              </FormFieldWrapper>
              
              <FormFieldWrapper>
                <FormField
                  name="holder"
                  control={control}
                  label="Holder Name"
                />
              </FormFieldWrapper>
            </FormRow>

            {/* Row 2: Insured Item and Claim Amount */}
            <FormRow>
              <FormFieldWrapper>
                <FormField
                  name="insuredItem"
                  control={control}
                  label="Insured Item"
                />
              </FormFieldWrapper>
              
              <FormFieldWrapper>
                <FormField
                  name="amount"
                  control={control}
                  label="Claim Amount"
                  type="number"
                  inputProps={{ step: "0.01", min: "0" }}
                />
              </FormFieldWrapper>
            </FormRow>

            {/* Row 3: Description */}
            <FormRow>
              <FormFieldWrapper>
                <FormField
                  name="description"
                  control={control}
                  label="Description"
                  multiline
                  rows={3}
                  helperText="Describe the incident in detail"
                />
              </FormFieldWrapper>
            </FormRow>

            {/* Row 4: Incident Date and Processing Fee */}
            <FormRow>
              <FormFieldWrapper>
                <DateField
                  name="incidentDate"
                  control={control}
                  label="Incident Date"
                  helperText="Date when the incident occurred"
                />
              </FormFieldWrapper>
              
              <FormFieldWrapper>
                <FormField
                  name="processingFee"
                  control={control}
                  label="Processing Fee"
                  type="number"
                  inputProps={{ step: "0.01", min: "0" }}
                />
              </FormFieldWrapper>
            </FormRow>

            {/* Action Buttons */}
            <Box 
              display="flex" 
              {...responsiveStyles.stretchToFlexEnd}
              {...responsiveStyles.columnReverseToRow}
              gap={2}
            >
              <Button
                variant="outlined"
                onClick={handleReset}
                disabled={isSubmitting}
                sx={responsiveStyles.fullWidthMobileMd}
              >
                Reset
              </Button>
              
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={isSubmitting}
                sx={responsiveStyles.fullWidthMobileMd}
              >
                {isSubmitting ? <CircularProgress size={20} /> : 'Create Claim'}
              </Button>
            </Box>
          </FormSection>
        </form>
      </Paper>

      {/* Error Display */}
      {createClaimMutation.isError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {formatErrorMessage(ERROR_MESSAGES.CREATE_CLAIM, createClaimMutation.error?.message || ERROR_MESSAGES.UNKNOWN_ERROR)}
        </Alert>
      )}

      {/* Success Message */}
      {createClaimMutation.isSuccess && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Claim created successfully! Redirecting to claims list...
        </Alert>
      )}
    </Box>
  );
};

export default CreateClaimPage;