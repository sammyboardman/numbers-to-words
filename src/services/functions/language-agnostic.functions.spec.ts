import { LanguageAgnosticNumberToWords } from './language-agnostic.functions';
import { EnglishLanguage } from '../languages/english.language';

describe('LanguageAgnosticNumberToWords', () => {
  let converter: LanguageAgnosticNumberToWords;

  describe('English language', () => {
    let englishLanguage: EnglishLanguage;

    beforeEach(() => {
      englishLanguage = new EnglishLanguage();
      converter = new LanguageAgnosticNumberToWords(englishLanguage);
    });

    afterEach(() => {
      converter.clearCache();
    });

    describe('convertNumberToWords', () => {
      describe('Integer numbers', () => {
        it('should convert zero correctly', () => {
          expect(converter.convertNumberToWords(0)).toBe('zero');
        });

        it('should convert single digits correctly', () => {
          expect(converter.convertNumberToWords(1)).toBe('one');
          expect(converter.convertNumberToWords(5)).toBe('five');
          expect(converter.convertNumberToWords(9)).toBe('nine');
        });

        it('should convert teens correctly', () => {
          expect(converter.convertNumberToWords(10)).toBe('ten');
          expect(converter.convertNumberToWords(11)).toBe('eleven');
          expect(converter.convertNumberToWords(15)).toBe('fifteen');
          expect(converter.convertNumberToWords(19)).toBe('nineteen');
        });

        it('should convert tens correctly', () => {
          expect(converter.convertNumberToWords(20)).toBe('twenty');
          expect(converter.convertNumberToWords(30)).toBe('thirty');
          expect(converter.convertNumberToWords(50)).toBe('fifty');
          expect(converter.convertNumberToWords(90)).toBe('ninety');
        });

        it('should convert tens with ones correctly', () => {
          expect(converter.convertNumberToWords(21)).toBe('twenty-one');
          expect(converter.convertNumberToWords(35)).toBe('thirty-five');
          expect(converter.convertNumberToWords(52)).toBe('fifty-two');
          expect(converter.convertNumberToWords(99)).toBe('ninety-nine');
        });

        it('should convert hundreds correctly', () => {
          expect(converter.convertNumberToWords(100)).toBe('one hundred');
          expect(converter.convertNumberToWords(200)).toBe('two hundred');
          expect(converter.convertNumberToWords(500)).toBe('five hundred');
        });

        it('should convert hundreds with remainder correctly', () => {
          expect(converter.convertNumberToWords(101)).toBe(
            'one hundred and one',
          );
          expect(converter.convertNumberToWords(352)).toBe(
            'three hundred and fifty-two',
          );
          expect(converter.convertNumberToWords(999)).toBe(
            'nine hundred and ninety-nine',
          );
        });

        it('should convert thousands correctly', () => {
          expect(converter.convertNumberToWords(1000)).toBe('one thousand');
          expect(converter.convertNumberToWords(2000)).toBe('two thousand');
          expect(converter.convertNumberToWords(5000)).toBe('five thousand');
        });

        it('should convert complex thousands correctly', () => {
          expect(converter.convertNumberToWords(12300)).toBe(
            'twelve thousand, three hundred',
          );
          expect(converter.convertNumberToWords(12055)).toBe(
            'twelve thousand and fifty-five',
          );
          expect(converter.convertNumberToWords(12345)).toBe(
            'twelve thousand, three hundred and forty-five',
          );
        });

        it('should convert maximum value correctly', () => {
          expect(converter.convertNumberToWords(100000)).toBe(
            'one hundred thousand',
          );
        });
      });

      describe('Decimal numbers', () => {
        it('should convert decimal numbers correctly', () => {
          expect(converter.convertNumberToWords(0.5)).toBe('zero point five');
          expect(converter.convertNumberToWords(0.01)).toBe(
            'zero point zero one',
          );
          expect(converter.convertNumberToWords(1.5)).toBe('one point five');
          expect(converter.convertNumberToWords(52.5)).toBe(
            'fifty-two point five',
          );
          expect(converter.convertNumberToWords(100.01)).toBe(
            'one hundred point zero one',
          );
        });

        it('should handle decimal numbers with trailing zeros correctly', () => {
          expect(converter.convertNumberToWords(1.0)).toBe('one');
          expect(converter.convertNumberToWords(52.0)).toBe('fifty-two');
          expect(converter.convertNumberToWords(100.0)).toBe('one hundred');
        });

        it('should handle complex decimal numbers correctly', () => {
          expect(converter.convertNumberToWords(1234.56)).toBe(
            'one thousand, two hundred and thirty-four point five six',
          );
          expect(converter.convertNumberToWords(1000.5)).toBe(
            'one thousand point five',
          );
        });
      });

      describe('Edge cases', () => {
        it('should throw error for negative numbers', () => {
          expect(() => converter.convertNumberToWords(-1)).toThrow(
            'Negative numbers are not supported',
          );
          expect(() => converter.convertNumberToWords(-100)).toThrow(
            'Negative numbers are not supported',
          );
        });

        it('should handle numbers at boundary values', () => {
          expect(converter.convertNumberToWords(0)).toBe('zero');
          expect(converter.convertNumberToWords(1)).toBe('one');
          expect(converter.convertNumberToWords(99999)).toBe(
            'ninety-nine thousand, nine hundred and ninety-nine',
          );
          expect(converter.convertNumberToWords(100000)).toBe(
            'one hundred thousand',
          );
        });
      });
    });

    describe('Caching functionality', () => {
      it('should cache results for repeated conversions', () => {
        const number = 12345;

        // First conversion
        const firstResult = converter.convertNumberToWords(number);
        const firstCacheStats = converter.getCacheStats();

        // Second conversion (should use cache)
        const secondResult = converter.convertNumberToWords(number);
        const secondCacheStats = converter.getCacheStats();

        expect(firstResult).toBe(secondResult);
        expect(firstCacheStats.size).toBeGreaterThan(0);
        expect(secondCacheStats.size).toBe(firstCacheStats.size); // Same cache entries
      });

      it('should clear cache correctly', () => {
        converter.convertNumberToWords(123);
        expect(converter.getCacheStats().size).toBeGreaterThan(0);

        converter.clearCache();
        expect(converter.getCacheStats().size).toBe(0);
      });

      it('should provide cache statistics', () => {
        expect(converter.getCacheStats()).toEqual({ size: 0 });

        converter.convertNumberToWords(123);
        expect(converter.getCacheStats().size).toBeGreaterThan(0);
      });
    });

    describe('Performance optimization', () => {
      it('should handle multiple conversions efficiently', () => {
        const numbers = [1, 10, 100, 1000, 12345];

        // First pass - populate cache
        numbers.forEach((num) => converter.convertNumberToWords(num));
        const firstCacheSize = converter.getCacheStats().size;

        // Second pass - should use cache
        numbers.forEach((num) => converter.convertNumberToWords(num));
        const secondCacheSize = converter.getCacheStats().size;

        expect(secondCacheSize).toBe(firstCacheSize); // No new cache entries
      });
    });
  });
});
