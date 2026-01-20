import { commonValidations, validationSchemas } from '../formValidation';
import dayjs from 'dayjs';

describe('formValidation', () => {
  describe('commonValidations', () => {
    describe('requiredString', () => {
      it('should validate required string with default min length', async () => {
        const schema = commonValidations.requiredString('Test Field');
        
        await expect(schema.validate('')).rejects.toThrow('Test Field is required');
        await expect(schema.validate('a')).rejects.toThrow('Test Field must be at least 2 characters');
        await expect(schema.validate('ab')).resolves.toBe('ab');
      });

      it('should validate required string with custom min length', async () => {
        const schema = commonValidations.requiredString('Test Field', 5);
        
        await expect(schema.validate('')).rejects.toThrow('Test Field is required');
        await expect(schema.validate('abcd')).rejects.toThrow('Test Field must be at least 5 characters');
        await expect(schema.validate('abcde')).resolves.toBe('abcde');
      });
    });

    describe('requiredNumber', () => {
      it('should validate required number with default min', async () => {
        const schema = commonValidations.requiredNumber('Test Amount');
        
        await expect(schema.validate('')).rejects.toThrow();
        await expect(schema.validate(0)).rejects.toThrow('Test Amount must be at least $0.01');
        await expect(schema.validate(-1)).rejects.toThrow('Test Amount must be at least $0.01');
        await expect(schema.validate(0.01)).resolves.toBe(0.01);
      });

      it('should validate required number with custom min', async () => {
        const schema = commonValidations.requiredNumber('Test Amount', 10);
        
        await expect(schema.validate(5)).rejects.toThrow('Test Amount must be at least $10');
        await expect(schema.validate(10)).resolves.toBe(10);
      });
    });

    describe('optionalString', () => {
      it('should validate optional string without max length', async () => {
        const schema = commonValidations.optionalString('Test Field');
        
        await expect(schema.validate('')).resolves.toBe('');
        await expect(schema.validate('any string')).resolves.toBe('any string');
      });

      it('should validate optional string with max length', async () => {
        const schema = commonValidations.optionalString('Test Field', 10);
        
        await expect(schema.validate('')).resolves.toBe('');
        await expect(schema.validate('short')).resolves.toBe('short');
        await expect(schema.validate('this is too long')).rejects.toThrow('Test Field must be less than 10 characters');
      });
    });

    describe('requiredText', () => {
      it('should validate required text with default constraints', async () => {
        const schema = commonValidations.requiredText('Description');
        
        await expect(schema.validate('')).rejects.toThrow('Description is required');
        await expect(schema.validate('short')).rejects.toThrow('Description must be at least 10 characters');
        await expect(schema.validate('a'.repeat(501))).rejects.toThrow('Description must be less than 500 characters');
        await expect(schema.validate('This is a valid description')).resolves.toBe('This is a valid description');
      });

      it('should validate required text with custom constraints', async () => {
        const schema = commonValidations.requiredText('Description', 5, 20);
        
        await expect(schema.validate('')).rejects.toThrow('Description is required');
        await expect(schema.validate('short')).resolves.toBe('short');
        await expect(schema.validate('a'.repeat(21))).rejects.toThrow('Description must be less than 20 characters');
        await expect(schema.validate('Valid description')).resolves.toBe('Valid description');
      });
    });

    describe('incidentDate', () => {
      it('should validate incident date', async () => {
        const schema = commonValidations.incidentDate();
        
        await expect(schema.validate('')).rejects.toThrow();
        await expect(schema.validate('invalid')).rejects.toThrow('Invalid date');
        
        // Test future date
        const futureDate = dayjs().add(1, 'day');
        await expect(schema.validate(futureDate)).rejects.toThrow('Incident date cannot be in the future');
        
        // Test date older than 6 months
        const oldDate = dayjs().subtract(7, 'months');
        await expect(schema.validate(oldDate)).rejects.toThrow('Incident date must be within the last 6 months');
        
        // Test valid date
        const validDate = dayjs().subtract(1, 'month');
        await expect(schema.validate(validDate)).resolves.toBe(validDate);
      });
    });

    describe('processingFee', () => {
      it('should validate processing fee', async () => {
        const schema = commonValidations.processingFee();
        
        await expect(schema.validate('')).rejects.toThrow();
        await expect(schema.validate(-1)).rejects.toThrow('Processing fee cannot be negative');
        await expect(schema.validate(1001)).rejects.toThrow('Processing fee cannot exceed $1,000');
        await expect(schema.validate(100)).resolves.toBe(100);
      });
    });
  });

  describe('validationSchemas', () => {
    describe('createClaim', () => {
      it('should validate complete valid claim data', async () => {
        const validData = {
          policyNumber: 'POL123',
          holder: 'John Doe',
          insuredItem: 'Car',
          amount: 1000,
          description: 'This is a valid description for the claim',
          incidentDate: dayjs().subtract(1, 'month'),
          processingFee: 50,
        };

        await expect(validationSchemas.createClaim.validate(validData)).resolves.toEqual(validData);
      });

      it('should reject invalid claim data', async () => {
        const invalidData = {
          policyNumber: 'PO', // Too short
          holder: 'J', // Too short
          insuredItem: 'C', // Too short
          amount: -100, // Negative
          description: 'Short', // Too short
          incidentDate: dayjs().add(1, 'day'), // Future date
          processingFee: 2000, // Too high
        };

        await expect(validationSchemas.createClaim.validate(invalidData)).rejects.toThrow();
      });

      it('should reject missing required fields', async () => {
        const incompleteData = {
          policyNumber: 'POL123',
          // Missing other required fields
        };

        await expect(validationSchemas.createClaim.validate(incompleteData)).rejects.toThrow();
      });
    });
  });
});
