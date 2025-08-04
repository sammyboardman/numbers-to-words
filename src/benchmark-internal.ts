#!/usr/bin/env node

import { LanguageAgnosticNumberToWords } from './services/functions/language-agnostic.functions';
import { LanguageFactory } from './services/languages/language.factory';

const language = LanguageFactory.getLanguage('en');
const converter = new LanguageAgnosticNumberToWords(language);

console.log('🚀 Internal Performance Benchmark');
console.log('================================\n');

// Test cases for benchmarking
const testCases = [
  { name: 'Decimal numbers', numbers: [1.5, 52.5, 1.2, 100.01] },
  { name: 'Single digit', numbers: [1, 5, 9] },
  { name: 'Teens', numbers: [10, 11, 15, 19] },
  { name: 'Tens', numbers: [20, 30, 50, 90] },
  { name: 'Tens with ones', numbers: [21, 35, 52, 99] },
  { name: 'Hundreds', numbers: [100, 200, 500] },
  { name: 'Hundreds with remainder', numbers: [101, 352, 999] },
  { name: 'Thousands', numbers: [1000, 2000, 5000] },
  { name: 'Complex thousands', numbers: [12300, 12055, 12345] },
  { name: 'Complex thousands with commas', numbers: [12345, 12055, 12300] },
  { name: 'Edge cases', numbers: [0, 1, 100000] },
];

let totalTime = 0;
let totalTests = 0;

testCases.forEach(({ name, numbers }) => {
  console.log(`📊 Testing: ${name}`);

  numbers.forEach((num) => {
    const startTime = process.hrtime.bigint();

    try {
      const result = converter.convertNumberToWords(num);
      const endTime = process.hrtime.bigint();
      const duration = Number(endTime - startTime) / 1000000; // Convert to milliseconds

      totalTime += duration;
      totalTests++;

      console.log(
        `  ${num.toString().padStart(6)} → "${result}" (${duration.toFixed(3)}ms)`,
      );
    } catch (error) {
      console.log(`  ${num.toString().padStart(6)} → ERROR: ${error.message}`);
    }
  });

  console.log('');
});

console.log('📈 Performance Summary');
console.log('=====================');
console.log(`Total tests: ${totalTests}`);
console.log(`Total time: ${totalTime.toFixed(3)}ms`);
console.log(
  `Average time: ${(totalTime / totalTests).toFixed(3)}ms per conversion`,
);
console.log(
  `Throughput: ${(totalTests / (totalTime / 1000)).toFixed(0)} conversions/second`,
);

// Test cache effectiveness
console.log('\n🔍 Cache Performance Test');
console.log('========================');
const cacheTestNumber = 12345;
const iterations = 1000;

const firstStart = process.hrtime.bigint();
converter.convertNumberToWords(cacheTestNumber);
const firstEnd = process.hrtime.bigint();
const firstDuration = Number(firstEnd - firstStart) / 1000000;

const cacheStart = process.hrtime.bigint();
for (let i = 0; i < iterations; i++) {
  converter.convertNumberToWords(cacheTestNumber);
}
const cacheEnd = process.hrtime.bigint();
const cacheDuration = Number(cacheEnd - cacheStart) / 1000000;

console.log(`First conversion: ${firstDuration.toFixed(3)}ms`);
console.log(
  `Average of ${iterations} cached conversions: ${(cacheDuration / iterations).toFixed(3)}ms`,
);
console.log(
  `Cache speedup: ${(firstDuration / (cacheDuration / iterations)).toFixed(1)}x`,
);

// Test bulk conversion performance
console.log('\n⚡ Bulk Conversion Test');
console.log('======================');
const bulkStart = process.hrtime.bigint();
for (let i = 0; i <= 10000; i++) {
  converter.convertNumberToWords(i);
}
const bulkEnd = process.hrtime.bigint();
const bulkDuration = Number(bulkEnd - bulkStart) / 1000000;

console.log(`Converted 0-10000 in ${bulkDuration.toFixed(3)}ms`);
console.log(`Average: ${(bulkDuration / 10001).toFixed(3)}ms per number`);
console.log(
  `Bulk throughput: ${(10001 / (bulkDuration / 1000)).toFixed(0)} conversions/second`,
);

console.log('\n✅ Internal benchmark completed!');
