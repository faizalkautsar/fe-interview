import { responsiveStyles, combineResponsiveStyles } from '../responsiveStyles';

describe('responsiveStyles', () => {
  describe('responsiveStyles', () => {
    it('should have correct structure for columnToRow', () => {
      expect(responsiveStyles.columnToRow).toEqual({
        direction: { xs: 'column', md: 'row' }
      });
    });

    it('should have correct structure for columnToRowSm', () => {
      expect(responsiveStyles.columnToRowSm).toEqual({
        direction: { xs: 'column', sm: 'row' }
      });
    });

    it('should have correct structure for columnReverseToRow', () => {
      expect(responsiveStyles.columnReverseToRow).toEqual({
        flexDirection: { xs: 'column-reverse', md: 'row' }
      });
    });

    it('should have correct structure for stretchToCenter', () => {
      expect(responsiveStyles.stretchToCenter).toEqual({
        alignItems: { xs: 'stretch', md: 'center' }
      });
    });

    it('should have correct structure for flexStartToCenter', () => {
      expect(responsiveStyles.flexStartToCenter).toEqual({
        alignItems: { xs: 'flex-start', md: 'center' }
      });
    });

    it('should have correct structure for stretchToFlexEnd', () => {
      expect(responsiveStyles.stretchToFlexEnd).toEqual({
        justifyContent: { xs: 'stretch', md: 'flex-end' }
      });
    });

    it('should have correct structure for fullWidthMobile', () => {
      expect(responsiveStyles.fullWidthMobile).toEqual({
        width: { xs: '100%', sm: 'auto' }
      });
    });

    it('should have correct structure for fullWidthMobileMd', () => {
      expect(responsiveStyles.fullWidthMobileMd).toEqual({
        width: { xs: '100%', md: 'auto' }
      });
    });
  });

  describe('combineResponsiveStyles', () => {
    it('should combine multiple style objects', () => {
      const style1 = { color: 'red' };
      const style2 = { backgroundColor: 'blue' };
      const style3 = { padding: 10 };

      const result = combineResponsiveStyles(style1, style2, style3);

      expect(result).toEqual({
        color: 'red',
        backgroundColor: 'blue',
        padding: 10
      });
    });

    it('should handle undefined styles', () => {
      const style1 = { color: 'red' };
      const style2 = undefined;
      const style3 = { padding: 10 };

      const result = combineResponsiveStyles(style1, style2, style3);

      expect(result).toEqual({
        color: 'red',
        padding: 10
      });
    });

    it('should handle empty array', () => {
      const result = combineResponsiveStyles();

      expect(result).toEqual({});
    });

    it('should handle single style', () => {
      const style = { color: 'red' };
      const result = combineResponsiveStyles(style);

      expect(result).toEqual({ color: 'red' });
    });

    it('should override properties with later styles', () => {
      const style1 = { color: 'red', padding: 10 };
      const style2 = { color: 'blue' };

      const result = combineResponsiveStyles(style1, style2);

      expect(result).toEqual({
        color: 'blue',
        padding: 10
      });
    });

    it('should work with responsive style objects', () => {
      const style1 = responsiveStyles.columnToRow;
      const style2 = responsiveStyles.stretchToCenter;

      const result = combineResponsiveStyles(style1, style2);

      expect(result).toEqual({
        direction: { xs: 'column', md: 'row' },
        alignItems: { xs: 'stretch', md: 'center' }
      });
    });
  });
});
