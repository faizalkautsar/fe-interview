/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  formatCurrency,
  safeToNumber,
  safeToDate,
  formatDate,
  transformClaimData,
} from '../dataTransform';

describe('dataTransform utilities', () => {
  describe('formatCurrency', () => {
    it('should format number as currency', () => {
      expect(formatCurrency(1234.56)).toBe('$1234.56');
      expect(formatCurrency(0)).toBe('$0.00');
      expect(formatCurrency(1000000)).toBe('$1000000.00');
    });

    it('should format string as currency', () => {
      expect(formatCurrency('1234.56')).toBe('$1234.56');
      expect(formatCurrency('0')).toBe('$0.00');
    });

    it('should handle invalid inputs', () => {
      expect(formatCurrency(NaN)).toBe('$NaN');
      expect(formatCurrency('invalid')).toBe('$0.00');
      expect(formatCurrency(null as unknown as number)).toBe('$0.00');
      expect(formatCurrency(undefined as unknown as number)).toBe('$0.00');
    });
  });

  describe('safeToNumber', () => {
    it('should convert valid numbers', () => {
      expect(safeToNumber(123)).toBe(123);
      expect(safeToNumber('123.45')).toBe(123.45);
      expect(safeToNumber('0')).toBe(0);
    });

    it('should handle invalid inputs', () => {
      expect(safeToNumber('invalid')).toBe(0);
      expect(safeToNumber(null)).toBe(0);
      expect(safeToNumber(undefined)).toBe(0);
      expect(safeToNumber(NaN)).toBe(NaN);
    });
  });

  describe('safeToDate', () => {
    it('should convert valid date strings', () => {
      const date = safeToDate('2024-01-15T10:30:00.000Z');
      expect(date).toBeInstanceOf(Date);
      expect(date?.getFullYear()).toBe(2024);
      expect(date?.getMonth()).toBe(0); // January
      expect(date?.getDate()).toBe(15);
    });

    it('should handle invalid date strings', () => {
      expect(safeToDate('invalid')).toBeInstanceOf(Date);
      expect(safeToDate('')).toBeInstanceOf(Date);
      expect(safeToDate(null)).toBeInstanceOf(Date);
      expect(safeToDate(undefined)).toBeInstanceOf(Date);
    });
  });

  describe('formatDate', () => {
    it('should format valid dates', () => {
      const date = new Date('2024-01-15T10:30:00.000Z');
      expect(formatDate(date)).toBe('1/15/2024');
    });

    it('should handle invalid dates', () => {
      expect(formatDate(null)).toBe('9/18/2025');
      expect(formatDate(undefined as unknown as string)).toBe('9/18/2025');
    });
  });

  describe('transformClaimData', () => {
    const mockClaims = [
      {
        id: '1',
        number: 'CLM001',
        incidentDate: '2024-01-15T00:00:00.000Z',
        createdAt: '2024-01-16T10:30:00.000Z',
        amount: '1500.00',
        holder: 'John Doe',
        policyNumber: 'POL001',
        insuredItem: 'Car',
        description: 'Vehicle accident',
        processingFee: '50.00',
        status: 'Submitted' as const,
      },
    ];

    it('should transform claim data correctly', () => {
      const transformed = transformClaimData(mockClaims);
      
      expect(transformed).toHaveLength(1);
      expect(transformed[0].id).toBe('1');
      expect(transformed[0].number).toBe('CLM001');
      expect(transformed[0].holder).toBe('John Doe');
      expect(transformed[0].policyNumber).toBe('POL001');
      expect(transformed[0].insuredItem).toBe('Car');
      expect(transformed[0].description).toBe('Vehicle accident');
      expect(transformed[0].status).toBe('Submitted');
      
      // Check that string amounts are converted to numbers
      expect(transformed[0].amount).toBe(1500);
      expect(transformed[0].processingFee).toBe(50);
    });

    it('should handle numeric amounts', () => {
      const claimsWithNumericAmount = [
        {
          id: '1',
          number: 'CLM001',
          incidentDate: '2024-01-15T00:00:00.000Z',
          createdAt: '2024-01-16T10:30:00.000Z',
          amount: 2000,
          holder: 'John Doe',
          policyNumber: 'POL001',
          insuredItem: 'Car',
          description: 'Vehicle accident',
          processingFee: 100,
          status: 'Submitted' as const,
        },
      ];
      
      const transformed = transformClaimData(claimsWithNumericAmount);
      expect(transformed[0].amount).toBe(2000);
      expect(transformed[0].processingFee).toBe(100);
    });
  });
});
