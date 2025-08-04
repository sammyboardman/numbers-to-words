import { LanguageConfig } from '../languages/english.language';

/**
 * Language-agnostic number to words converter
 * Can work with any language configuration
 */
export class LanguageAgnosticNumberToWords {
  private readonly language: LanguageConfig;
  private readonly chunkCache = new Map<number, string>();

  constructor(language: LanguageConfig) {
    this.language = language;
  }

  /**
   * Converts a number to its word representation in the configured language
   * @param num - Number to convert (0-100,000, can include decimals)
   * @returns Grammatically correct words in the target language
   */
  convertNumberToWords(num: number): string {
    if (num === 0) return this.language.zero;
    if (num < 0) throw new Error('Negative numbers are not supported');

    // Handle decimal numbers
    if (this.hasDecimalPart(num)) {
      return this.convertDecimalNumber(num);
    }

    return this.convertIntegerNumber(num);
  }

  /**
   * Converts an integer number to words
   * @param num - Integer number to convert
   * @returns Word representation
   */
  private convertIntegerNumber(num: number): string {
    const parts: string[] = [];
    let remaining = Math.floor(num);
    let scaleIndex = 0;

    // Process number in chunks of 1000
    while (remaining > 0) {
      const chunk = remaining % 1000;
      if (chunk !== 0) {
        const chunkWords = this.convertChunk(chunk);
        const scaleWord =
          scaleIndex > 0 ? ` ${this.language.scales[scaleIndex]}` : '';
        parts.unshift(chunkWords + scaleWord);
      }
      remaining = Math.floor(remaining / 1000);
      scaleIndex++;
    }

    return this.language.joinParts(parts);
  }

  /**
   * Converts a decimal number to words
   * @param num - Decimal number to convert
   * @returns Word representation with decimal part
   */
  private convertDecimalNumber(num: number): string {
    const integerPart = Math.floor(num);
    const decimalPart = num - integerPart;

    let result = this.convertIntegerNumber(integerPart);

    if (decimalPart > 0) {
      // If integer part is zero, handle specially
      if (integerPart === 0) {
        result = `${this.language.zero} ${this.language.decimalSeparator}`;
      } else {
        result += ` ${this.language.decimalSeparator}`;
      }

      // Convert decimal part to words, handling each digit properly
      const decimalStr = decimalPart
        .toFixed(2)
        .replace(/^0\./, '')
        .replace(/0+$/, '');
      const decimalWords = decimalStr
        .split('')
        .map((digit) => {
          const digitNum = parseInt(digit);
          return digitNum === 0
            ? this.language.zero
            : this.language.ones[digitNum];
        })
        .join(' ');

      result += ` ${decimalWords}`;
    }

    return result;
  }

  /**
   * Checks if a number has a decimal part
   * @param num - Number to check
   * @returns True if number has decimal part
   */
  private hasDecimalPart(num: number): boolean {
    return num % 1 !== 0;
  }

  /**
   * Converts a chunk (0-999) to words with caching for performance
   * @param num - Number chunk to convert
   * @returns Word representation of the chunk
   */
  private convertChunk(num: number): string {
    // Use cache for frequently accessed chunks
    if (this.chunkCache.has(num)) {
      return this.chunkCache.get(num)!;
    }

    if (num === 0) return '';

    const parts: string[] = [];
    const hundreds = Math.floor(num / 100);
    const remainder = num % 100;

    // Handle hundreds
    if (hundreds > 0) {
      parts.push(`${this.language.ones[hundreds]} hundred`);
    }

    // Handle tens and ones
    if (remainder > 0) {
      if (this.language.shouldUseConjunction(hundreds, remainder)) {
        parts.push(this.language.conjunction);
      }
      parts.push(this.convertTensAndOnes(remainder));
    }

    const result = parts.join(' ');

    // Cache the result for future use
    this.chunkCache.set(num, result);

    return result;
  }

  /**
   * Converts tens and ones (0-99) to words
   * @param num - Number to convert
   * @returns Word representation
   */
  private convertTensAndOnes(num: number): string {
    if (num < 20) {
      return this.language.ones[num];
    }

    const tensDigit = Math.floor(num / 10);
    const onesDigit = num % 10;

    if (onesDigit === 0) {
      return this.language.tens[tensDigit];
    }

    return `${this.language.tens[tensDigit]}-${this.language.ones[onesDigit]}`;
  }

  /**
   * Clears the internal cache (useful for testing)
   */
  clearCache(): void {
    this.chunkCache.clear();
  }

  /**
   * Gets cache statistics (useful for performance monitoring)
   */
  getCacheStats(): { size: number } {
    return { size: this.chunkCache.size };
  }
}
