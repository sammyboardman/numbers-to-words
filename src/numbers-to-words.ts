#!/usr/bin/env node

import { LanguageFactory } from './services/languages/language.factory';
import { LanguageAgnosticNumberToWords } from './services/functions/language-agnostic.functions';
import { NumberValidator } from './services/validators/number.validator';

function showHelp(): void {
  console.error(`
 Numbers to Words Converter

Usage: numbers-to-words <number> [language]

Converts integers from 0 to 100,000 into grammatically correct words in English.

Arguments:
  number    - Number to convert (supports decimals and comma separation)
  language  - Language code (optional, defaults to 'en')
              Currently supported: en (English)

Examples:
  numbers-to-words 52
  # Output: fifty-two

  numbers-to-words 52 en
  # Output: fifty-two

  numbers-to-words 1,234.56
  # Output: one thousand, two hundred and thirty-four point five six

  numbers-to-words 1000.00
  # Output: one thousand

Options:
  --help, -h    Show this help message
  --version, -v Show version information
  --list, -l    List all supported languages

Exit codes:
  0 - Success
  1 - Error (invalid input, usage error, etc.)
`);
}

function showVersion(): void {
  console.error(' Numbers to Words Converter v2.0.0');
}

function listLanguages(): void {
  const languages = LanguageFactory.getAllLanguages();
  console.error('Supported languages:');
  languages.forEach((lang) => {
    console.error(`  ${lang.locale} - ${lang.name}`);
  });
}

function main(): void {
  const args = process.argv.slice(2);

  // Handle help and version flags
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    showHelp();
    process.exit(args.length === 0 ? 1 : 0);
  }

  if (args.includes('--version') || args.includes('-v')) {
    showVersion();
    process.exit(0);
  }

  if (args.includes('--list') || args.includes('-l')) {
    listLanguages();
    process.exit(0);
  }

  if (args.length < 1 || args.length > 2) {
    console.error('Error: Invalid number of arguments');
    console.error('Use --help for usage information');
    process.exit(1);
  }

  const input = args[0];
  const languageCode = args[1] || 'en'; // Default to English

  try {
    // Validate input
    const validator = new NumberValidator();
    const number = validator.validate(input);

    // Get language configuration
    const language = LanguageFactory.getLanguage(languageCode);

    // Convert to words
    const converter = new LanguageAgnosticNumberToWords(language);
    const result = converter.convertNumberToWords(number);

    // Output the result to stdout
    console.log(result);

    process.exit(0);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';
    console.error(`Error: ${errorMessage}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
