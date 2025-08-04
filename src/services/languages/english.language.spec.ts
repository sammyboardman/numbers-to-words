import { EnglishLanguage } from './english.language';

describe('EnglishLanguage', () => {
  let englishLanguage: EnglishLanguage;

  beforeEach(() => {
    englishLanguage = new EnglishLanguage();
  });

  describe('Basic properties', () => {
    it('should have correct name and locale', () => {
      expect(englishLanguage.name).toBe('English');
      expect(englishLanguage.locale).toBe('en');
    });

    it('should have correct grammar terms', () => {
      expect(englishLanguage.conjunction).toBe('and');
      expect(englishLanguage.decimalSeparator).toBe('point');
      expect(englishLanguage.zero).toBe('zero');
    });
  });

  describe('Word arrays', () => {
    it('should have correct ones array', () => {
      expect(englishLanguage.ones[0]).toBe('');
      expect(englishLanguage.ones[1]).toBe('one');
      expect(englishLanguage.ones[10]).toBe('ten');
      expect(englishLanguage.ones[19]).toBe('nineteen');
    });

    it('should have correct tens array', () => {
      expect(englishLanguage.tens[0]).toBe('');
      expect(englishLanguage.tens[1]).toBe('');
      expect(englishLanguage.tens[2]).toBe('twenty');
      expect(englishLanguage.tens[5]).toBe('fifty');
      expect(englishLanguage.tens[9]).toBe('ninety');
    });

    it('should have correct scales array', () => {
      expect(englishLanguage.scales[0]).toBe('');
      expect(englishLanguage.scales[1]).toBe('thousand');
    });
  });

  describe('shouldUseConjunction', () => {
    it('should use conjunction when hundreds and remainder are both present', () => {
      expect(englishLanguage.shouldUseConjunction(1, 1)).toBe(true);
      expect(englishLanguage.shouldUseConjunction(5, 23)).toBe(true);
      expect(englishLanguage.shouldUseConjunction(9, 99)).toBe(true);
    });

    it('should not use conjunction when only hundreds are present', () => {
      expect(englishLanguage.shouldUseConjunction(1, 0)).toBe(false);
      expect(englishLanguage.shouldUseConjunction(5, 0)).toBe(false);
    });

    it('should not use conjunction when only remainder is present', () => {
      expect(englishLanguage.shouldUseConjunction(0, 1)).toBe(false);
      expect(englishLanguage.shouldUseConjunction(0, 23)).toBe(false);
    });

    it('should not use conjunction when neither hundreds nor remainder are present', () => {
      expect(englishLanguage.shouldUseConjunction(0, 0)).toBe(false);
    });
  });

  describe('formatDecimalPart', () => {
    it('should format decimal part correctly', () => {
      expect(englishLanguage.formatDecimalPart(['five'])).toBe('point five');
      expect(englishLanguage.formatDecimalPart(['zero', 'one'])).toBe(
        'point zero one',
      );
      expect(englishLanguage.formatDecimalPart(['five', 'zero'])).toBe(
        'point five zero',
      );
    });

    it('should handle single digit decimals', () => {
      expect(englishLanguage.formatDecimalPart(['five'])).toBe('point five');
      expect(englishLanguage.formatDecimalPart(['zero'])).toBe('point zero');
    });

    it('should handle multiple digit decimals', () => {
      expect(englishLanguage.formatDecimalPart(['one', 'two', 'three'])).toBe(
        'point one two three',
      );
    });
  });

  describe('joinParts', () => {
    it('should join single part correctly', () => {
      expect(englishLanguage.joinParts(['one hundred'])).toBe('one hundred');
      expect(englishLanguage.joinParts(['one thousand'])).toBe('one thousand');
    });

    it('should join two parts with comma', () => {
      expect(englishLanguage.joinParts(['one thousand', 'two hundred'])).toBe(
        'one thousand, two hundred',
      );
      expect(
        englishLanguage.joinParts(['twelve thousand', 'three hundred']),
      ).toBe('twelve thousand, three hundred');
    });

    it('should handle conjunction placement correctly', () => {
      expect(
        englishLanguage.joinParts(['one thousand', 'and', 'fifty-five']),
      ).toBe('one thousand and, fifty-five');
      expect(
        englishLanguage.joinParts(['twelve thousand', 'and', 'fifty-five']),
      ).toBe('twelve thousand and, fifty-five');
    });

    it('should handle special case: thousand + number without hundreds', () => {
      // This tests the special case where we have "thousand and fifty-five"
      expect(englishLanguage.joinParts(['twelve thousand', 'fifty-five'])).toBe(
        'twelve thousand and fifty-five',
      );
    });

    it('should handle complex parts correctly', () => {
      expect(
        englishLanguage.joinParts([
          'twelve thousand',
          'three hundred',
          'and',
          'forty-five',
        ]),
      ).toBe('twelve thousand, three hundred and, forty-five');
    });
  });

  describe('Edge cases', () => {
    it('should handle empty parts array', () => {
      expect(englishLanguage.joinParts([])).toBe('');
    });

    it('should handle parts with empty strings', () => {
      expect(englishLanguage.joinParts(['', 'one hundred'])).toBe(
        ', one hundred',
      );
    });
  });
});
