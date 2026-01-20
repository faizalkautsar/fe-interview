import { createQueryKeys, CLAIMS_QUERY_KEYS, POLICIES_QUERY_KEYS } from '../queryKeys';

describe('queryKeys', () => {
  describe('createQueryKeys', () => {
    it('should create query keys for a given entity', () => {
      const userKeys = createQueryKeys('users');

      expect(userKeys.all).toEqual(['users']);
      expect(userKeys.lists()).toEqual(['users', 'list']);
      expect(userKeys.list({ status: 'active' })).toEqual(['users', 'list', { filters: { status: 'active' } }]);
      expect(userKeys.details()).toEqual(['users', 'detail']);
      expect(userKeys.detail('123')).toEqual(['users', 'detail', '123']);
      expect(userKeys.search('john')).toEqual(['users', 'search', 'john']);
    });

    it('should create different query keys for different entities', () => {
      const userKeys = createQueryKeys('users');
      const productKeys = createQueryKeys('products');

      expect(userKeys.all).not.toEqual(productKeys.all);
      expect(userKeys.lists()).not.toEqual(productKeys.lists());
    });
  });

  describe('CLAIMS_QUERY_KEYS', () => {
    it('should have correct structure', () => {
      expect(CLAIMS_QUERY_KEYS.all).toEqual(['claims']);
      expect(CLAIMS_QUERY_KEYS.lists()).toEqual(['claims', 'list']);
      expect(CLAIMS_QUERY_KEYS.details()).toEqual(['claims', 'detail']);
      expect(CLAIMS_QUERY_KEYS.search('test')).toEqual(['claims', 'search', 'test']);
    });

    it('should create list query with filters', () => {
      const filters = { status: 'active', type: 'urgent' };
      const result = CLAIMS_QUERY_KEYS.list(filters);
      
      expect(result).toEqual(['claims', 'list', { filters }]);
    });

    it('should create detail query with id', () => {
      const result = CLAIMS_QUERY_KEYS.detail('claim-123');
      
      expect(result).toEqual(['claims', 'detail', 'claim-123']);
    });
  });

  describe('POLICIES_QUERY_KEYS', () => {
    it('should have correct structure', () => {
      expect(POLICIES_QUERY_KEYS.all).toEqual(['policies']);
      expect(POLICIES_QUERY_KEYS.lists()).toEqual(['policies', 'list']);
      expect(POLICIES_QUERY_KEYS.details()).toEqual(['policies', 'detail']);
      expect(POLICIES_QUERY_KEYS.search('policy-123')).toEqual(['policies', 'search', 'policy-123']);
    });

    it('should create list query with filters', () => {
      const filters = { status: 'active' };
      const result = POLICIES_QUERY_KEYS.list(filters);
      
      expect(result).toEqual(['policies', 'list', { filters }]);
    });

    it('should create detail query with id', () => {
      const result = POLICIES_QUERY_KEYS.detail('policy-456');
      
      expect(result).toEqual(['policies', 'detail', 'policy-456']);
    });
  });

  describe('query key immutability', () => {
    it('should not mutate original arrays', () => {
      const originalAll = CLAIMS_QUERY_KEYS.all;
      const lists = CLAIMS_QUERY_KEYS.lists();
      
      expect(originalAll).toEqual(['claims']);
      expect(lists).toEqual(['claims', 'list']);
      
      // Modifying the returned array should not affect the original
      const modifiedLists = [...lists, 'extra'];
      expect(CLAIMS_QUERY_KEYS.all).toEqual(['claims']);
    });
  });
});
