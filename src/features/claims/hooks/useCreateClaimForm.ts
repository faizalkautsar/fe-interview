import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import dayjs from 'dayjs';
import { useCreateClaim } from './useClaimsData';
import { usePolicyByNumber } from './usePoliciesData';
import { validationSchemas } from '../../../lib/utils/formValidation';

// Type for the API payload (what we send to the backend)
type CreateClaimApiPayload = {
  policyNumber: string;
  holder: string;
  insuredName: string; // Backend expects this field name
  amount: number;
  description: string;
  incidentDate: string;
  processingFee: number;
};

export type CreateClaimFormData = {
  policyNumber: string;
  holder: string;
  insuredItem: string;
  amount: number;
  description: string;
  incidentDate: dayjs.Dayjs;
  processingFee: number;
};

export const useCreateClaimForm = () => {
  const [policyLookupQuery, setPolicyLookupQuery] = useState('');
  
  // Form setup
  const form = useForm<CreateClaimFormData>({
    resolver: yupResolver(validationSchemas.createClaim),
    defaultValues: {
      policyNumber: '',
      holder: '',
      insuredItem: '',
      amount: 0,
      description: '',
      incidentDate: dayjs().subtract(1, 'day'),
      processingFee: 0,
    },
  });

  const { watch, setValue } = form;

  // API hooks
  const createClaimMutation = useCreateClaim();
  const { data: policyData, isLoading: isPolicyLoading } = usePolicyByNumber(policyLookupQuery);

  // Watch policy number for lookup
  const watchedPolicyNumber = watch('policyNumber');

  // Handle policy lookup
  useEffect(() => {
    if (watchedPolicyNumber && watchedPolicyNumber.length >= 3) {
      setPolicyLookupQuery(watchedPolicyNumber);
    }
  }, [watchedPolicyNumber]);

  // Auto-fill holder name when policy is found
  useEffect(() => {
    if (policyData && policyData.holder) {
      setValue('holder', policyData.holder);
    }
  }, [policyData, setValue]);

  const onSubmit = async (data: CreateClaimFormData) => {
    try {
      const claimData: CreateClaimApiPayload = {
        policyNumber: data.policyNumber,
        holder: data.holder,
        insuredName: data.insuredItem, // Map frontend field to backend expected field
        amount: data.amount,
        description: data.description,
        incidentDate: data.incidentDate.toISOString(),
        processingFee: data.processingFee,
      };

      await createClaimMutation.mutateAsync({ url: '/claims', data: claimData as unknown as Parameters<typeof createClaimMutation.mutateAsync>[0]['data'] });
      return true; // Success
    } catch (error) {
      console.error('Error creating claim:', error);
      return false; // Failure
    }
  };

  const handleReset = () => {
    form.reset();
  };

  return {
    form,
    onSubmit,
    handleReset,
    createClaimMutation,
    policyData,
    isPolicyLoading,
  };
};
