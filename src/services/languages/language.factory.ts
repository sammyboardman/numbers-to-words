import { LanguageConfig, EnglishLanguage } from './english.language';

/**
 * Language factory for creating language configurations
 */
export class LanguageFactory {
  private static readonly languages = new Map<string, LanguageConfig>([
    ['en', new EnglishLanguage()],
  ]);

  /**
   * Gets a language configuration by locale
   * @param locale - Language locale (e.g., 'en', 'es')
   * @returns Language configuration
   * @throws Error if language is not supported
   */
  static getLanguage(locale: string): LanguageConfig {
    const language = this.languages.get(locale.toLowerCase());
    if (!language) {
      throw new Error(
        `Language '${locale}' is not supported. Supported languages: ${this.getSupportedLanguages().join(', ')}`,
      );
    }
    return language;
  }

  /**
   * Gets all supported language locales
   * @returns Array of supported language locales
   */
  static getSupportedLanguages(): string[] {
    return Array.from(this.languages.keys());
  }

  /**
   * Gets all available language configurations
   * @returns Array of language configurations
   */
  static getAllLanguages(): LanguageConfig[] {
    return Array.from(this.languages.values());
  }

  /**
   * Registers a new language configuration
   * @param locale - Language locale
   * @param language - Language configuration
   */
  static registerLanguage(locale: string, language: LanguageConfig): void {
    this.languages.set(locale.toLowerCase(), language);
  }

  /**
   * Checks if a language is supported
   * @param locale - Language locale to check
   * @returns True if language is supported
   */
  static isLanguageSupported(locale: string): boolean {
    return this.languages.has(locale.toLowerCase());
  }
}
