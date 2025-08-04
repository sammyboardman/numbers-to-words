/**
 * Language configuration interface for number-to-words conversion
 */
export interface LanguageConfig {
  readonly name: string;
  readonly locale: string;

  // Word mappings
  readonly ones: readonly string[];
  readonly tens: readonly string[];
  readonly scales: readonly string[];

  // Grammar rules
  readonly conjunction: string; // e.g., "and" in English
  readonly decimalSeparator: string; // e.g., "point" in English
  readonly zero: string;

  // Grammar functions
  shouldUseConjunction(hundreds: number, remainder: number): boolean;
  formatDecimalPart(digits: string[]): string;
  joinParts(parts: string[]): string;
}

/**
 * English language configuration
 */
export class EnglishLanguage implements LanguageConfig {
  readonly name = 'English';
  readonly locale = 'en';

  readonly ones = [
    '',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
    'eleven',
    'twelve',
    'thirteen',
    'fourteen',
    'fifteen',
    'sixteen',
    'seventeen',
    'eighteen',
    'nineteen',
  ] as const;

  readonly tens = [
    '',
    '',
    'twenty',
    'thirty',
    'forty',
    'fifty',
    'sixty',
    'seventy',
    'eighty',
    'ninety',
  ] as const;

  readonly scales = ['', 'thousand'] as const;

  readonly conjunction = 'and';
  readonly decimalSeparator = 'point';
  readonly zero = 'zero';

  shouldUseConjunction(hundreds: number, remainder: number): boolean {
    return hundreds > 0 && remainder > 0;
  }

  formatDecimalPart(digits: string[]): string {
    return `${this.decimalSeparator} ${digits.join(' ')}`;
  }

  joinParts(parts: string[]): string {
    if (parts.length === 1) {
      return parts[0];
    }

    // Handle special case: thousand + number without hundreds
    if (this.isThousandPlusNumberWithoutHundreds(parts)) {
      return `${parts[0]} ${this.conjunction} ${parts[1]}`;
    }

    // Join with commas and handle conjunction placement
    const joined = parts.join(', ');
    return joined.replace(/, and/g, ` ${this.conjunction}`);
  }

  private isThousandPlusNumberWithoutHundreds(parts: string[]): boolean {
    return (
      parts.length === 2 &&
      parts[0].includes('thousand') &&
      !parts[1].includes('hundred')
    );
  }
}
