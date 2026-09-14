import { defineEntries } from '../../content'

export const entries = defineEntries('Data Types', [
  {
    id: 'php-data-types-inspect',
    title: 'Inspect values with get_debug_type',
    explanation: 'PHP values carry runtime types. get_debug_type returns concise type names suitable for understanding a value.',
    syntax: 'get_debug_type($value);',
    code: `<?php
declare(strict_types=1);
foreach ([42, 2.5, '42', true, null, []] as $value) {
    echo get_debug_type($value), "\\n";
}`, 
    output: 'int\nfloat\nstring\nbool\nnull\narray',
    pitfall: 'A numeric string is still a string. strict_types does not prevent a variable from being reassigned to another type.',
    details: 'The list contains an integer, a floating-point number, text, a boolean, the absence value null, and an empty array. Inspecting type names avoids ambiguous output: echo alone displays true as 1 and false or null as empty text.',
    source: 'https://www.php.net/manual/en/function.get-debug-type.php',
    keywords: ['type', 'get_debug_type', 'int', 'float', 'bool', 'null'],
    exercise: 'Add a new stdClass() to the list and observe its class name.',
  },
  {
    id: 'php-data-types-numbers',
    title: 'Distinguish division from integer division',
    explanation: 'Use / for division and intdiv for an integer quotient truncated toward zero.',
    syntax: `$a / $b;
intdiv($a, $b);
$a % $b;`,
    code: `<?php
declare(strict_types=1);
echo 7 / 2, "\\n";
echo intdiv(7, 2), "\\n";
echo 7 % 2, "\\n";
echo intdiv(-7, 2), "\\n";`,
    output: '3.5\n3\n1\n-3',
    pitfall: 'Floating-point arithmetic is approximate, not suitable for exact decimal money calculations without a deliberate representation. Division by zero throws.',
    details: 'Seven divided by two leaves a quotient of three and remainder one. intdiv truncates rather than flooring, so negative seven divided by two becomes negative three. Integer size depends on the platform; these small values are safe on both 32-bit and 64-bit systems.',
    source: 'https://www.php.net/manual/en/function.intdiv.php',
    keywords: ['int', 'float', 'division', 'intdiv', 'remainder'],
    exercise: 'Replace 7 with 9 and predict the quotient and remainder.',
  },
  {
    id: 'php-data-types-booleans',
    title: 'Make boolean conversion visible',
    explanation: 'Casting with (bool) exposes PHP truthiness, including the special false value of the string "0".',
    syntax: `(bool) $value;
$condition ? "true" : "false";`,
    code: `<?php
declare(strict_types=1);
foreach (['', '0', 'false', [], [0], null] as $value) {
    echo ((bool) $value ? 'true' : 'false'), "\\n";
}`, 
    output: 'false\nfalse\ntrue\nfalse\ntrue\nfalse',
    pitfall: 'The text "false" is truthy, while "0" is falsy. Do not treat arbitrary user text as a parsed boolean.',
    details: 'False, integer zero, floating zero, an empty string, the string "0", an empty array, and null convert to false. Most other values convert to true, including nonempty arrays. The ternary prints explicit words instead of echo silently hiding false.',
    source: 'https://www.php.net/manual/en/language.types.boolean.php#language.types.boolean.casting',
    keywords: ['bool', 'truthiness', 'cast', 'false', '0'],
    exercise: 'Add the string "00" and predict true before running it.',
  },
  {
    id: 'php-data-types-null',
    title: 'Distinguish null from a missing key',
    explanation: 'isset requires an existing non-null value; array_key_exists checks whether a key exists even when its value is null.',
    syntax: `isset($array[$key]);
array_key_exists($key, $array);`,
    code: `<?php
declare(strict_types=1);
$profile = ['nickname' => null];
echo (isset($profile['nickname']) ? 'true' : 'false'), "\\n";
echo (array_key_exists('nickname', $profile) ? 'true' : 'false'), "\\n";
echo (array_key_exists('email', $profile) ? 'true' : 'false'), "\\n";`,
    output: 'false\ntrue\nfalse',
    pitfall: 'isset and ?? deliberately group missing and null together. Use array_key_exists when explicit null has meaning.',
    details: 'nickname is present but has no value, whereas email was never added. Neither existence check needs an unsafe direct read of email. This distinction matters for partial updates: null might mean clear a field, while a missing key might mean leave it unchanged.',
    source: 'https://www.php.net/manual/en/function.array-key-exists.php',
    keywords: ['null', 'isset', 'array_key_exists', 'missing key'],
    exercise: 'Set nickname to an empty string and predict that isset becomes true.',
  },
  {
    id: 'php-data-types-casts',
    title: 'Convert a known numeric string explicitly',
    explanation: 'A cast creates a value of another type; it does not validate whether the original input was acceptable.',
    syntax: `(int) $value;
(string) $value;
is_int($value);`,
    code: `<?php
declare(strict_types=1);
$text = '12';
$count = (int) $text;
echo $count + 3, "\\n";
echo (is_int($text) ? 'true' : 'false'), "\\n";
echo (is_int($count) ? 'true' : 'false'), "\\n";`,
    output: '15\nfalse\ntrue',
    pitfall: 'Casting malformed text to int may yield zero or a leading numeric value rather than rejecting it. Validate external input before conversion.',
    details: 'The original text remains a string because casting does not mutate the operand. count holds an integer and can be checked with is_int. strict_types does not disable explicit casts or the coercion rules used by arithmetic operators.',
    source: 'https://www.php.net/manual/en/language.types.type-juggling.php#language.types.typecasting',
    keywords: ['cast', 'conversion', 'is_int', 'numeric string', 'validation'],
    exercise: 'Print get_debug_type for text and count to confirm both types.',
  },
])
