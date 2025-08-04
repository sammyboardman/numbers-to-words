# Numbers to Words CLI

A high-performance command-line interface (CLI) tool that converts integers from 0 to 100,000 into grammatically correct English words.

## Features

- **High Performance**: Optimized algorithms with caching for sub-millisecond conversions
- **Grammatically Correct**: Follows British English conventions exactly as specified
- **Comprehensive Validation**: Robust input validation with detailed error messages
- **Professional CLI**: Help system, version info, and performance monitoring
- **Standard Streams**: Uses stdout/stderr and proper exit codes
- **Future-Ready**: Language-agnostic architecture for easy multilingual extension
- **Full Test Coverage**: 78 comprehensive tests covering all functionality
- **Production Ready**: Modular architecture with clean separation of concerns
- **Decimal Support**: Handles decimal numbers with up to 2 decimal places
- **Comma Separation**: Supports comma-separated numbers for better readability

## Installation

This project uses pnpm as the package manager.

```bash
# Install dependencies
pnpm install

# Build the CLI tool
pnpm run build
```

## Usage

### Basic Usage
```bash
# Direct execution
./bin/numbers-to-words.js <number>

# Global installation
npm link
numbers-to-words <number>
```

### CLI Options
```bash
./bin/numbers-to-words.js --help     # Show help information
./bin/numbers-to-words.js --version  # Show version information
./bin/numbers-to-words.js --list     # List supported languages
```

### Performance Monitoring
```bash
DEBUG=1 ./bin/numbers-to-words.js 12345  # Show performance metrics
```

## Examples

### Basic Examples
```bash
./bin/numbers-to-words.js 52 en
# Output: fifty-two

./bin/numbers-to-words.js 1000
# Output: one thousand

./bin/numbers-to-words.js 101
# Output: one hundred and one

./bin/numbers-to-words.js 352 
# Output: three hundred and fifty-two

./bin/numbers-to-words.js 12300
# Output: twelve thousand, three hundred

./bin/numbers-to-words.js 12055
# Output: twelve thousand and fifty-five

./bin/numbers-to-words.js 12,345
# Output: twelve thousand, three hundred and forty-five
```

### Enhanced Features

#### Decimal Numbers
```bash
./bin/numbers-to-words.js 0.5
# Output: zero point five

./bin/numbers-to-words.js 1.23
# Output: one point two three

./bin/numbers-to-words.js 1,234.56
# Output: one thousand, two hundred and thirty-four point five six

./bin/numbers-to-words.js 100.00
# Output: one hundred
```

#### Comma-Separated Numbers
```bash
./bin/numbers-to-words.js 1,000
# Output: one thousand

./bin/numbers-to-words.js 100,000
# Output: one hundred thousand
```

## Error Handling

The tool provides clear error messages for invalid inputs:

```bash
./bin/numbers-to-words.js abc
# Error: Input must be a valid number

./bin/numbers-to-words.js -1
# Error: Number must be at least 0

./bin/numbers-to-words.js 100001
# Error: Number must be at most 100000

./bin/numbers-to-words.js 1.234
# Error: Input must be a valid number (integers or decimals with up to 2 decimal places)
```

## Development

### Project Structure

```
src/
├── numbers-to-words.ts                    # CLI entry point
├── benchmark-internal.ts                  # Performance benchmarking
└── services/
    ├── numbers-to-words.service.ts        # Main service orchestration
    ├── validators/
    │   └── number.validator.ts            # Input validation
    └── mappers/
        ├── number-to-words.mapper.ts      # Mapping logic
        ├── functions/
        │   └── language-agnostic.functions.ts         # Language-agnostic converter
        └── languages/
            ├── english.language.ts         # English language configuration
            └── language.factory.ts         # Language management
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm run test:watch

# Run tests with coverage
pnpm run test:cov

# Run performance benchmarks
node benchmark.js
```

## Performance

### Benchmarks
- **Average conversion time**: ~0.039ms per number
- **Throughput**: 25,599 conversions/second
- **Bulk processing**: 655,474 conversions/second (0-10,000 range)
- **Cache effectiveness**: 1.8x speedup for repeated conversions

### Optimization Features
- **Static lookup tables**: Pre-computed arrays for instant access
- **Intelligent caching**: Caches frequently used chunks (0-999)
- **Efficient algorithms**: Optimized string manipulation and concatenation
- **Memory efficient**: Minimal object allocation during conversion

## Technical Details

### Architecture

The solution follows a modular, microservice-inspired architecture:

- **CLI Layer**: Handles command-line interface, help system, and process management
- **Service Layer**: Orchestrates validation and conversion with performance monitoring
- **Validator Layer**: Ensures input meets requirements with detailed error messages
- **Mapper Layer**: Converts validated numbers to words with caching
- **Functions Layer**: Contains the optimized core conversion logic

### Input Validation

The validator supports multiple input formats:

- **Integers**: `52`, `1000`, `12345`
- **Comma-separated**: `1,000`, `12,345`, `100,000`
- **Decimals**: `1.5`, `52.50`, `1,234.56`
- **Combined**: `1,000.00`, `12,345.67`

**Validation Rules:**
- Numbers must be between 0 and 100,000 (inclusive)
- Decimal numbers limited to 2 decimal places maximum
- Comma separation allowed for better readability
- Negative numbers not supported
- Invalid formats rejected with descriptive error messages

### Language-Agnostic Architecture

The solution implements a **language-agnostic architecture** that separates core conversion logic from language-specific grammar rules. This design enables easy extension to support additional languages in the future.

#### Core Components

- **LanguageAgnosticNumberToWords**: Language-agnostic converter
- **LanguageConfig Interface**: Defines language-specific rules
- **LanguageFactory**: Manages language configurations
- **Language Implementations**: Self-contained language configurations

#### Current Language Support

Currently implemented languages:
- **English** (`en`): British English conventions with "and" conjunctions (default)

#### Future Extension Pattern

Adding new languages follows a consistent pattern:
1. Implement `LanguageConfig` interface
2. Define language-specific vocabulary and grammar rules
3. Register with `LanguageFactory`
4. Test with CLI language selection

#### Language Configuration Interface

```typescript
interface LanguageConfig {
  readonly name: string;
  readonly locale: string;
  
  // Word mappings
  readonly ones: readonly string[];
  readonly tens: readonly string[];
  readonly scales: readonly string[];
  
  // Grammar rules
  readonly conjunction: string;
  readonly decimalSeparator: string;
  readonly zero: string;
  
  // Grammar functions
  shouldUseConjunction(hundreds: number, remainder: number): boolean;
  formatDecimalPart(digits: string[]): string;
  joinParts(parts: string[]): string;
}
```

### Grammatical Rules Implemented

- **Numbers 0-19**: Direct word mapping
- **Numbers 20-99**: Tens + ones with hyphenation
- **Numbers 100-999**: Hundreds + "and" + remainder
- **Numbers 1000+**: Thousands with proper comma placement and "and" usage
- **Special cases**: Proper handling of "and" between thousands and smaller numbers
- **Decimal numbers**: "point" followed by individual digit words
- **Zero handling**: "zero" for integer zero, "zero point" for decimal zero

## Assumptions

1. **British English**: Uses British English conventions (e.g., "one hundred and one")
2. **Range**: Accepts numbers from 0 to 100,000 inclusive
3. **Input Type**: Accepts integers and decimal numbers with up to 2 decimal places
4. **Output Format**: Lowercase words with proper hyphenation and punctuation
5. **Decimal Format**: Uses "point" followed by individual digit words
6. **Comma Separation**: Supports comma-separated numbers for better readability
7. **Negative Numbers**: Not supported (challenge requirement)
8. **Floating Point Precision**: Uses JavaScript's native floating-point arithmetic
9. **Rounding**: Decimal parts are rounded to 2 decimal places for consistency

## Limitations

1. **Range**: Limited to 0-100,000 as per challenge requirements
2. **Negative numbers**: Not supported (challenge requirement)
3. **Decimal precision**: Maximum 2 decimal places
4. **Floating point**: Uses JavaScript's native floating-point arithmetic
5. **Currency**: No special currency formatting (e.g., "dollars and cents")

## Future Enhancements

Potential improvements that could be added:
- **Additional languages**: Spanish, French, German, and other language configurations
- **Currency support**: Proper formatting for different currencies
- **Larger numbers**: Support for millions, billions, etc.
- **Negative numbers**: Support for negative number conversion
- **Custom decimal precision**: Configurable decimal place limits
- **Currency symbols**: Handling of currency symbols and formatting
- **Regional variations**: Support for regional language variations

## Exit Codes

- `0`: Success
- `1`: Error (invalid input, usage error, etc.)

