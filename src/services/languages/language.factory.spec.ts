import { LanguageFactory } from './language.factory';
import { LanguageConfig } from './english.language';

describe('LanguageFactory', () => {
  describe('getLanguage', () => {
    it('should get English language by locale', () => {
      const language = LanguageFactory.getLanguage('en');
      expect(language.name).toBe('English');
      expect(language.locale).toBe('en');
    });

    it('should get English language by uppercase locale', () => {
      const language = LanguageFactory.getLanguage('EN');
      expect(language.name).toBe('English');
      expect(language.locale).toBe('en');
    });

    it('should throw error for unsupported language', () => {
      expect(() => LanguageFactory.getLanguage('es')).toThrow(
        "Language 'es' is not supported. Supported languages: en",
      );
    });

    it('should throw error for invalid locale', () => {
      expect(() => LanguageFactory.getLanguage('invalid')).toThrow(
        "Language 'invalid' is not supported. Supported languages: en",
      );
    });
  });

  describe('getSupportedLanguages', () => {
    it('should return array of supported language locales', () => {
      const supportedLanguages = LanguageFactory.getSupportedLanguages();
      expect(supportedLanguages).toEqual(['en']);
      expect(supportedLanguages).toHaveLength(1);
    });
  });

  describe('getAllLanguages', () => {
    it('should return array of all language configurations', () => {
      const allLanguages = LanguageFactory.getAllLanguages();
      expect(allLanguages).toHaveLength(1);
      expect(allLanguages[0].name).toBe('English');
      expect(allLanguages[0].locale).toBe('en');
    });
  });

  describe('isLanguageSupported', () => {
    it('should return true for supported language', () => {
      expect(LanguageFactory.isLanguageSupported('en')).toBe(true);
      expect(LanguageFactory.isLanguageSupported('EN')).toBe(true);
    });

    it('should return false for unsupported language', () => {
      expect(LanguageFactory.isLanguageSupported('es')).toBe(false);
      expect(LanguageFactory.isLanguageSupported('fr')).toBe(false);
      expect(LanguageFactory.isLanguageSupported('invalid')).toBe(false);
    });
  });

  describe('registerLanguage', () => {
    it('should register a new language', () => {
      // Create a mock language for testing
      const mockLanguage: LanguageConfig = {
        name: 'Test Language',
        locale: 'test',
        ones: ['', 'one', 'two', 'three'],
        tens: ['', '', 'twenty', 'thirty'],
        scales: ['', 'thousand'],
        conjunction: 'and',
        decimalSeparator: 'point',
        zero: 'zero',
        shouldUseConjunction: () => true,
        formatDecimalPart: () => 'point test',
        joinParts: () => 'test parts',
      };

      // Register the language
      LanguageFactory.registerLanguage('test', mockLanguage);

      // Verify it's now supported
      expect(LanguageFactory.isLanguageSupported('test')).toBe(true);
      expect(LanguageFactory.getSupportedLanguages()).toContain('test');

      // Verify we can get it
      const retrievedLanguage = LanguageFactory.getLanguage('test');
      expect(retrievedLanguage.name).toBe('Test Language');
      expect(retrievedLanguage.locale).toBe('test');
    });

    it('should register language with uppercase locale', () => {
      const mockLanguage: LanguageConfig = {
        name: 'Uppercase Test',
        locale: 'UPPER',
        ones: ['', 'one'],
        tens: ['', '', 'twenty'],
        scales: ['', 'thousand'],
        conjunction: 'and',
        decimalSeparator: 'point',
        zero: 'zero',
        shouldUseConjunction: () => true,
        formatDecimalPart: () => 'point test',
        joinParts: () => 'test parts',
      };

      LanguageFactory.registerLanguage('UPPER', mockLanguage);

      // Should be accessible with lowercase
      expect(LanguageFactory.isLanguageSupported('upper')).toBe(true);
      expect(LanguageFactory.getLanguage('upper').name).toBe('Uppercase Test');
    });
  });

  describe('Integration tests', () => {
    it('should maintain English as default language', () => {
      // Even after registering other languages, English should still work
      const mockLanguage: LanguageConfig = {
        name: 'Another Language',
        locale: 'another',
        ones: ['', 'one'],
        tens: ['', '', 'twenty'],
        scales: ['', 'thousand'],
        conjunction: 'and',
        decimalSeparator: 'point',
        zero: 'zero',
        shouldUseConjunction: () => true,
        formatDecimalPart: () => 'point test',
        joinParts: () => 'test parts',
      };

      LanguageFactory.registerLanguage('another', mockLanguage);

      // English should still be available
      expect(LanguageFactory.isLanguageSupported('en')).toBe(true);
      expect(LanguageFactory.getLanguage('en').name).toBe('English');

      // Both languages should be in supported list
      const supportedLanguages = LanguageFactory.getSupportedLanguages();
      expect(supportedLanguages).toContain('en');
      expect(supportedLanguages).toContain('another');
    });
  });
});
