import { defineEntries } from '../../content'

export const entries = defineEntries('Operators', [
  {
    id: 'php-operators-arithmetic',
    title: 'Group arithmetic and update a total',
    explanation: 'Arithmetic follows precedence rules; parentheses make intended grouping explicit and += updates an existing variable.',
    syntax: `($a + $b) * $c;
$total += $amount;
$base ** $power;`,
    code: `<?php
declare(strict_types=1);
$total = (2 + 3) * 4;
$total += 2;
echo $total, "\\n";
echo 2 ** 3, "\\n";`,
    output: '22\n8',
    pitfall: 'Without parentheses, 2 + 3 * 4 is 14, not 20. Avoid modifying the same variable multiple times in one expression.',
    details: 'The sum is evaluated first, then multiplied, giving twenty. Compound assignment adds two to the stored total. The double asterisk means exponentiation, not multiplication; a single asterisk multiplies two operands.',
    source: 'https://www.php.net/manual/en/language.operators.arithmetic.php',
    keywords: ['arithmetic', 'precedence', '+=', '**', 'parentheses'],
    exercise: 'Subtract 5 with -= and print the new total of 17.',
  },
  {
    id: 'php-operators-concat',
    title: 'Join strings with a dot',
    explanation: 'The . operator concatenates strings; .= appends text to an existing string variable.',
    syntax: `$left . $right;
$text .= $suffix;`,
    code: `<?php
declare(strict_types=1);
$message = 'Total: ' . (2 + 3);
$message .= ' items';
echo $message, "\\n";`,
    output: 'Total: 5 items',
    pitfall: 'The + operator is not string concatenation. Adding nonnumeric text can throw TypeError; parenthesize arithmetic within concatenation.',
    details: 'The arithmetic result is converted to text when joined to the prefix. Appending the suffix replaces message with the combined string. In PHP 8, concatenation has lower precedence than addition and subtraction, but explicit parentheses make mixed expressions easier to read.',
    source: 'https://www.php.net/manual/en/language.operators.string.php',
    keywords: ['concatenation', '.', '.=', 'string', 'precedence'],
    exercise: 'Append an exclamation mark using .=.',
  },
  {
    id: 'php-operators-equality',
    title: 'Compare both type and value',
    explanation: 'Strict equality === requires matching types and values; loose equality == can convert operands before comparing.',
    syntax: `$a === $b;
$a !== $b;
$a == $b;`,
    code: `<?php
declare(strict_types=1);
echo (5 == '5' ? 'true' : 'false'), "\\n";
echo (5 === '5' ? 'true' : 'false'), "\\n";
echo (5 !== '5' ? 'true' : 'false'), "\\n";`,
    output: 'true\nfalse\ntrue',
    pitfall: 'strict_types does not turn == into ===. Normalize input deliberately, then prefer strict comparisons to avoid surprising coercion.',
    details: 'Loose equality treats the numeric string as equal to the number. Strict equality rejects the different types, and strict inequality therefore succeeds. An assignment uses a single =, which changes a variable instead of testing equality.',
    source: 'https://www.php.net/manual/en/language.operators.comparison.php',
    keywords: ['===', '!==', '==', 'strict equality', 'coercion'],
    exercise: 'Cast the string to int before strict comparison and predict true.',
  },
  {
    id: 'php-operators-logical',
    title: 'Combine checks with short-circuit logic',
    explanation: '&& requires both conditions; || requires either. Both skip the right operand when the result is already known.',
    syntax: `$a && $b;
$a || $b;
!$condition;`,
    code: `<?php
declare(strict_types=1);
$divisor = 0;
$safe = $divisor !== 0 && 10 / $divisor > 1;
$allowed = false || true;
echo ($safe ? 'true' : 'false'), "\\n";
echo ($allowed ? 'true' : 'false'), "\\n";
echo (!$allowed ? 'true' : 'false'), "\\n";`,
    output: 'false\ntrue\nfalse',
    pitfall: 'The words and/or have different precedence from &&/||, especially with assignment. Prefer the symbolic forms and clear grouping.',
    details: 'The zero check is false, so division never executes and no division-by-zero error occurs. The second expression succeeds because its right operand is true. Logical negation flips that boolean; logical operators produce booleans, not selected operand values.',
    source: 'https://www.php.net/manual/en/language.operators.logical.php',
    keywords: ['&&', '||', '!', 'short-circuit', 'precedence'],
    exercise: 'Change divisor to 2 and predict safe becomes true.',
  },
  {
    id: 'php-operators-coalescing',
    title: 'Default only missing or null values',
    explanation: '?? uses a fallback for a missing or null value, whereas ?: uses a fallback for any falsy value.',
    syntax: `$value ?? $fallback;
$value ?: $fallback;
$value ??= $default;`,
    code: `<?php
declare(strict_types=1);
$options = ['label' => '0', 'color' => null];
echo $options['label'] ?? 'fallback', "\\n";
echo ($options['label'] ?: 'fallback'), "\\n";
$options['color'] ??= 'blue';
echo $options['color'], "\\n";
echo $options['size'] ?? 'medium', "\\n";`,
    output: '0\nfallback\nblue\nmedium',
    pitfall: 'Using ?: can discard valid zero or empty-string values. ?? cannot distinguish explicit null from an absent key.',
    details: 'The string "0" is present and non-null, so coalescing preserves it even though it is falsy. The coalescing assignment stores blue because color is null. Reading the missing size through ?? safely returns medium without an undefined-key warning.',
    source: 'https://www.php.net/manual/en/language.operators.comparison.php#language.operators.comparison.coalesce',
    keywords: ['??', '??=', '?:', 'default', 'null coalescing'],
    exercise: 'Set color to an empty string and verify ??= leaves it unchanged.',
  },
])
