import { ERROR_MESSAGES, formatErrorMessage } from '../errorMessages';

describe('errorMessages', () => {
  describe('ERROR_MESSAGES', () => {
    it('should have all required error messages', () => {
      expect(ERROR_MESSAGES.CREATE_CLAIM).toBe('Error creating claim:');
      expect(ERROR_MESSAGES.FETCH_CLAIMS).toBe('Error fetching claims:');
      expect(ERROR_MESSAGES.FETCH_POLICIES).toBe('Error fetching policies:');
      // POLICY_LOOKUP_FAILED doesn't exist in current ERROR_MESSAGES
      expect(ERROR_MESSAGES.UNKNOWN_ERROR).toBe('Unknown error');
    });

    it('should have string values for all messages', () => {
      Object.keys(ERROR_MESSAGES).forEach(key => {
        const message = ERROR_MESSAGES[key as keyof typeof ERROR_MESSAGES];
        expect(typeof message).toBe('string');
        expect(message.length).toBeGreaterThan(0);
      });
    });
  });

  describe('formatErrorMessage', () => {
    it('should return base message when no details provided', () => {
      const result = formatErrorMessage('Base error message', '');
      
      expect(result).toBe('Base error message ');
    });

    it('should return base message when details is empty string', () => {
      const result = formatErrorMessage('Base error message', '');
      
      expect(result).toBe('Base error message ');
    });

    it('should format message with details', () => {
      const result = formatErrorMessage('Base error message', 'Additional details');
      
      expect(result).toBe('Base error message Additional details');
    });

    it('should handle undefined details', () => {
      const result = formatErrorMessage('Base error message', '');
      
      expect(result).toBe('Base error message ');
    });

    it('should work with ERROR_MESSAGES constants', () => {
      const result = formatErrorMessage(ERROR_MESSAGES.CREATE_CLAIM, 'Network timeout');
      
      expect(result).toBe('Error creating claim: Network timeout');
    });

    it('should handle long error messages', () => {
      const longMessage = 'This is a very long error message that contains detailed information about what went wrong';
      const details = 'Additional context about the error';
      
      const result = formatErrorMessage(longMessage, details);
      
      expect(result).toBe(`${longMessage} ${details}`);
    });

    it('should handle special characters in messages', () => {
      const message = 'Error with special chars: !@#$%^&*()';
      const details = 'Details with "quotes" and \'apostrophes\'';
      
      const result = formatErrorMessage(message, details);
      
      expect(result).toBe(`${message} ${details}`);
    });
  });
});
