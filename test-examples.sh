#!/bin/bash

echo "Testing Numbers to Words CLI - Challenge Examples"
echo "=================================================="

# Test all challenge examples
test_cases=(
    "52:fifty-two"
    "1000:one thousand"
    "101:one hundred and one"
    "352:three hundred and fifty-two"
    "12300:twelve thousand, three hundred"
    "12055:twelve thousand and fifty-five"
    "12345:twelve thousand, three hundred and forty-five"
     "12,345:twelve thousand, three hundred and forty-five"
)

all_passed=true

for test_case in "${test_cases[@]}"; do
    input=$(echo $test_case | cut -d: -f1)
    expected=$(echo $test_case | cut -d: -f2)
    
    echo -n "Testing $input... "
    output=$(./bin/numbers-to-words.js $input 2>/dev/null)
    
    if [ "$output" = "$expected" ]; then
        echo "✓ PASS"
    else
        echo "✗ FAIL"
        echo "  Expected: $expected"
        echo "  Got:      $output"
        all_passed=false
    fi
done

echo ""
if [ "$all_passed" = true ]; then
    echo "🎉 All challenge examples passed!"
else
    echo "❌ Some tests failed"
    exit 1
fi 