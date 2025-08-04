import { NumberValidator } from './number.validator';

describe('NumberValidator', () => {
  let validator: NumberValidator;

  beforeEach(() => {
    validator = new NumberValidator();
  });

  describe('validate', () => {
    it('should validate a valid number within range', () => {
      expect(validator.validate('52')).toBe(52);
      expect(validator.validate('1000')).toBe(1000);
      expect(validator.validate('0')).toBe(0);
      expect(validator.validate('100000')).toBe(100000);
    });

    it('should handle whitespace', () => {
      expect(validator.validate('  52  ')).toBe(52);
    });

    it('should handle comma-separated numbers', () => {
      expect(validator.validate('1,000')).toBe(1000);
      expect(validator.validate('12,345')).toBe(12345);
      expect(validator.validate('100,000')).toBe(100000);
    });

    it('should handle decimal numbers', () => {
      expect(validator.validate('1.5')).toBe(1.5);
      expect(validator.validate('52.50')).toBe(52.5);
      expect(validator.validate('1,234.56')).toBe(1234.56);
      expect(validator.validate('100.00')).toBe(100);
    });

    it('should reject comma-separated numbers outside range', () => {
      expect(() => validator.validate('1,234,567')).toThrow(
        'Number must be at most 100000',
      );
    });

    it('should throw error for empty input', () => {
      expect(() => validator.validate('')).toThrow('Input cannot be empty');
      expect(() => validator.validate('   ')).toThrow('Input cannot be empty');
    });

    it('should throw error for non-numeric input', () => {
      expect(() => validator.validate('abc')).toThrow(
        'Input must be a valid number',
      );
      expect(() => validator.validate('52abc')).toThrow(
        'Input must be a valid number',
      );
      expect(() => validator.validate('1,abc')).toThrow(
        'Input must be a valid number',
      );
      expect(() => validator.validate('abc,123')).toThrow(
        'Input must be a valid number',
      );
    });

    it('should throw error for invalid decimal formats', () => {
      expect(() => validator.validate('1.234')).toThrow(
        'Input must be a valid number',
      );
      expect(() => validator.validate('1.999')).toThrow(
        'Input must be a valid number',
      );
      expect(() => validator.validate('1.')).toThrow(
        'Input must be a valid number',
      );
      expect(() => validator.validate('.5')).toThrow(
        'Input must be a valid number',
      );
    });

    it('should throw error for numbers below minimum', () => {
      expect(() => validator.validate('-1')).toThrow(
        'Number must be at least 0',
      );
    });

    it('should throw error for numbers above maximum', () => {
      expect(() => validator.validate('100001')).toThrow(
        'Number must be at most 100000',
      );
    });
  });
});
