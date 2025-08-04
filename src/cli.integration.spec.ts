import { execSync } from 'child_process';
import { LanguageFactory } from './services/languages/language.factory';
import { LanguageAgnosticNumberToWords } from './services/functions/language-agnostic.functions';
import { NumberValidator } from './services/validators/number.validator';

describe('CLI Integration Tests', () => {
  const cliCommand = './bin/numbers-to-words.js';

  describe('Basic functionality', () => {
    it('should convert basic numbers correctly', () => {
      const result = execSync(`${cliCommand} 52`, { encoding: 'utf8' }).trim();
      expect(result).toBe('fifty-two');
    });

    it('should convert zero correctly', () => {
      const result = execSync(`${cliCommand} 0`, { encoding: 'utf8' }).trim();
      expect(result).toBe('zero');
    });

    it('should convert maximum value correctly', () => {
      const result = execSync(`${cliCommand} 100000`, {
        encoding: 'utf8',
      }).trim();
      expect(result).toBe('one hundred thousand');
    });
  });

  describe('Decimal numbers', () => {
    it('should convert decimal numbers correctly', () => {
      const result = execSync(`${cliCommand} 0.5`, { encoding: 'utf8' }).trim();
      expect(result).toBe('zero point five');
    });

    it('should convert decimal numbers with two digits', () => {
      const result = execSync(`${cliCommand} 1.23`, {
        encoding: 'utf8',
      }).trim();
      expect(result).toBe('one point two three');
    });

    it('should handle decimal numbers with trailing zeros', () => {
      const result = execSync(`${cliCommand} 1.0`, { encoding: 'utf8' }).trim();
      expect(result).toBe('one');
    });
  });

  describe('Comma-separated numbers', () => {
    it('should handle comma-separated numbers', () => {
      const result = execSync(`${cliCommand} 1,000`, {
        encoding: 'utf8',
      }).trim();
      expect(result).toBe('one thousand');
    });

    it('should handle complex comma-separated numbers', () => {
      const result = execSync(`${cliCommand} 12,345`, {
        encoding: 'utf8',
      }).trim();
      expect(result).toBe('twelve thousand, three hundred and forty-five');
    });
  });

  describe('Combined features', () => {
    it('should handle comma-separated decimal numbers', () => {
      const result = execSync(`${cliCommand} 1,234.56`, {
        encoding: 'utf8',
      }).trim();
      expect(result).toBe(
        'one thousand, two hundred and thirty-four point five six',
      );
    });
  });

  describe('CLI options', () => {
    it('should show help when no arguments provided', () => {
      try {
        execSync(`${cliCommand}`, { encoding: 'utf8' });
        fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.status).toBe(1);
        expect(error.stderr).toContain('Numbers to Words Converter');
      }
    });
  });

  describe('Error handling', () => {
    it('should handle invalid input gracefully', () => {
      try {
        execSync(`${cliCommand} abc`, { encoding: 'utf8' });
        fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.status).toBe(1);
        expect(error.stderr).toContain('Error: Input must be a valid number');
      }
    });

    it('should handle negative numbers', () => {
      try {
        execSync(`${cliCommand} -1`, { encoding: 'utf8' });
        fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.status).toBe(1);
        expect(error.stderr).toContain('Error: Number must be at least 0');
      }
    });

    it('should handle numbers above maximum', () => {
      try {
        execSync(`${cliCommand} 100001`, { encoding: 'utf8' });
        fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.status).toBe(1);
        expect(error.stderr).toContain('Error: Number must be at most 100000');
      }
    });

    it('should handle invalid decimal format', () => {
      try {
        execSync(`${cliCommand} 1.234`, { encoding: 'utf8' });
        fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.status).toBe(1);
        expect(error.stderr).toContain('Error: Input must be a valid number');
      }
    });
  });

  describe('Language support', () => {
    it('should use English as default language', () => {
      const result = execSync(`${cliCommand} 52`, { encoding: 'utf8' }).trim();
      expect(result).toBe('fifty-two');
    });

    it('should use English when explicitly specified', () => {
      const result = execSync(`${cliCommand} 52 en`, {
        encoding: 'utf8',
      }).trim();
      expect(result).toBe('fifty-two');
    });

    it('should handle unsupported language gracefully', () => {
      try {
        execSync(`${cliCommand} 52 es`, { encoding: 'utf8' });
        fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.status).toBe(1);
        expect(error.stderr).toContain('Error: Language');
      }
    });
  });
});

describe('Core Integration Tests', () => {
  let validator: NumberValidator;
  let converter: LanguageAgnosticNumberToWords;

  beforeEach(() => {
    validator = new NumberValidator();
    const language = LanguageFactory.getLanguage('en');
    converter = new LanguageAgnosticNumberToWords(language);
  });

  describe('Validator and Converter Integration', () => {
    it('should work together correctly for valid inputs', () => {
      const testCases = [
        { input: '52', expected: 'fifty-two' },
        { input: '1000', expected: 'one thousand' },
        {
          input: '1,234',
          expected: 'one thousand, two hundred and thirty-four',
        },
        { input: '0.5', expected: 'zero point five' },
        {
          input: '1,234.56',
          expected: 'one thousand, two hundred and thirty-four point five six',
        },
      ];

      testCases.forEach(({ input, expected }) => {
        const number = validator.validate(input);
        const result = converter.convertNumberToWords(number);
        expect(result).toBe(expected);
      });
    });

    it('should handle validation errors correctly', () => {
      const invalidInputs = ['abc', '-1', '100001', '1.234'];

      invalidInputs.forEach((input) => {
        expect(() => validator.validate(input)).toThrow();
      });
    });
  });
});
