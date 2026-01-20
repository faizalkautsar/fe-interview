import * as yup from 'yup';
import dayjs from 'dayjs';

// Common validation patterns
export const commonValidations = {
  requiredString: (fieldName: string, minLength = 2) =>
    yup.string()
      .required(`${fieldName} is required`)
      .min(minLength, `${fieldName} must be at least ${minLength} characters`),
  
  requiredNumber: (fieldName: string, min = 0.01) =>
    yup.number()
      .required(`${fieldName} is required`)
      .positive(`${fieldName} must be positive`)
      .min(min, `${fieldName} must be at least $${min}`),
  
  optionalString: (fieldName: string, maxLength?: number) => {
    let schema = yup.string();
    if (maxLength) {
      schema = schema.max(maxLength, `${fieldName} must be less than ${maxLength} characters`);
    }
    return schema;
  },
  
  requiredText: (fieldName: string, minLength = 10, maxLength = 500) =>
    yup.string()
      .required(`${fieldName} is required`)
      .min(minLength, `${fieldName} must be at least ${minLength} characters`)
      .max(maxLength, `${fieldName} must be less than ${maxLength} characters`),
  
  incidentDate: () =>
    yup.mixed<dayjs.Dayjs>()
      .required('Incident date is required')
      .test('is-dayjs', 'Invalid date', function(value) {
        return dayjs.isDayjs(value);
      })
      .test('not-future', 'Incident date cannot be in the future', function(value) {
        if (!dayjs.isDayjs(value)) return false;
        return value.isBefore(dayjs()) || value.isSame(dayjs(), 'day');
      })
      .test('within-6-months', 'Incident date must be within the last 6 months', function(value) {
        if (!dayjs.isDayjs(value)) return false;
        const sixMonthsAgo = dayjs().subtract(6, 'months');
        return value.isAfter(sixMonthsAgo);
      }),
  
  processingFee: () =>
    yup.number()
      .required('Processing fee is required')
      .min(0, 'Processing fee cannot be negative')
      .max(1000, 'Processing fee cannot exceed $1,000'),
};

// Pre-built validation schemas
export const validationSchemas = {
  createClaim: yup.object({
    policyNumber: commonValidations.requiredString('Policy number', 3),
    holder: commonValidations.requiredString('Holder name'),
    insuredItem: commonValidations.requiredString('Insured item'),
    amount: commonValidations.requiredNumber('Claim amount'),
    description: commonValidations.requiredText('Description'),
    incidentDate: commonValidations.incidentDate(),
    processingFee: commonValidations.processingFee(),
  }),
};
