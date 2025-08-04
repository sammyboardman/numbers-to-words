/**
 * Enhanced number validator with comprehensive input validation
 * Supports range checking, type validation, comma separation, and decimal places
 */
export class NumberValidator {
  private readonly MIN_VALUE = 0;
  private readonly MAX_VALUE = 100000;

  /**
   * Validates and converts input string to number
   * @param input - String input to validate
   * @returns Validated number
   * @throws Error with descriptive message for invalid input
   */
  validate(input: string): number {
    const trimmedInput = input.trim();

    if (!trimmedInput) {
      throw new Error('Input cannot be empty');
    }

    // Remove commas from input for validation
    const normalizedInput = trimmedInput.replace(/,/g, '');

    // Check for valid decimal format (optional decimal part with up to 2 places)
    if (!/^-?\d+(\.\d{1,2})?$/.test(normalizedInput)) {
      throw new Error(
        'Input must be a valid number (integers or decimals with up to 2 decimal places)',
      );
    }

    const number = parseFloat(normalizedInput);

    if (isNaN(number)) {
      throw new Error('Input must be a valid number');
    }

    if (number < this.MIN_VALUE) {
      throw new Error(`Number must be at least ${this.MIN_VALUE}`);
    }

    if (number > this.MAX_VALUE) {
      throw new Error(`Number must be at most ${this.MAX_VALUE}`);
    }

    return number;
  }

  /**
   * Gets the valid range for this validator
   * @returns Object with min and max values
   */
  getRange(): { min: number; max: number } {
    return { min: this.MIN_VALUE, max: this.MAX_VALUE };
  }

  /**
   * Checks if a number is within the valid range
   * @param num - Number to check
   * @returns True if number is valid
   */
  isValidRange(num: number): boolean {
    return num >= this.MIN_VALUE && num <= this.MAX_VALUE;
  }
}
