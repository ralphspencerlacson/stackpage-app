import { defineEntries } from '../../content'

export const entries = defineEntries('Arrays', [
  {
    id: 'php-arrays-ordered-map',
    title: 'Use arrays as lists and ordered maps',
    explanation: 'A PHP array is an ordered map with integer or string keys, supporting both lists and dictionary-style records.',
    syntax: `$list = [value, value];
$map = [key => value];
$list[] = value;`,
    code: `<?php
declare(strict_types=1);
$colors = ['red', 'blue'];
$colors[] = 'green';
$stock = ['pear' => 2, 'apple' => 4];
echo $colors[0], "\\n";
echo count($colors), "\\n";
echo $stock['apple'], "\\n";
echo implode(', ', array_keys($stock)), "\\n";`,
    output: 'red\n3\n4\npear, apple',
    pitfall: 'count reports the number of elements, not the highest integer key plus one. Reading an absent key directly raises a warning.',
    details: 'The list starts with automatic keys zero and one, and appending creates key two. The stock map uses meaningful string keys and preserves insertion order. Use ?? for a missing-or-null default, or array_key_exists when explicit null must be distinguished from absence.',
    source: 'https://www.php.net/manual/en/language.types.array.php',
    keywords: ['array', 'list', 'ordered map', 'append', 'key'],
    exercise: 'Append yellow and print the list using implode.',
  },
  {
    id: 'php-arrays-key-conversion',
    title: 'Account for automatic key conversion',
    explanation: 'Some key types are converted, so apparently different keys can address and overwrite the same array element.',
    syntax: '$array = ["1" => value, 1 => replacement];',
    code: `<?php
declare(strict_types=1);
$labels = ['1' => 'text', 1 => 'integer', '01' => 'leading'];
echo count($labels), "\\n";
foreach ($labels as $key => $value) {
    echo get_debug_type($key), ':', $key, '=', $value, "\\n";
}`, 
    output: '2\nint:1=integer\nstring:01=leading',
    pitfall: 'The string key "1" becomes integer 1, but "01" stays a string. Boolean keys become 0 or 1, and null becomes an empty-string key.',
    details: 'The second entry overwrites the value at the converted first key without adding an element or moving its position. Numeric-looking keys are not all treated alike: valid decimal integer strings without a leading plus are converted when representable, while leading-zero forms such as "01" are retained.',
    source: 'https://www.php.net/manual/en/language.types.array.php#language.types.array.syntax',
    keywords: ['key coercion', 'numeric string', 'overwrite', 'ordered map'],
    exercise: 'Add true => "boolean" and verify it overwrites key 1 again.',
  },
  {
    id: 'php-arrays-remove-reindex',
    title: 'Remove an element and rebuild list keys',
    explanation: 'unset removes a key without renumbering the remaining keys; array_values creates a fresh zero-based list.',
    syntax: `unset($array[$key]);
$list = array_values($array);`,
    code: `<?php
declare(strict_types=1);
$letters = ['a', 'b', 'c'];
unset($letters[1]);
$letters[] = 'd';
echo implode(',', array_keys($letters)), "\\n";
echo (array_is_list($letters) ? 'true' : 'false'), "\\n";
$letters = array_values($letters);
echo implode(',', array_keys($letters)), "\\n";
echo implode(',', $letters), "\\n";`,
    output: '0,2,3\nfalse\n0,1,2\na,c,d',
    pitfall: 'Appending does not fill a removed gap. A sparse numeric array is not a list even if all its keys are integers.',
    details: 'Deleting b leaves keys zero and two. The next append uses three, not one. array_values discards all existing keys while preserving value order, making indexes contiguous again. Reindex only when keys are positions rather than meaningful identifiers.',
    source: 'https://www.php.net/manual/en/function.array-values.php',
    keywords: ['unset', 'array_values', 'array_is_list', 'sparse array', 'reindex'],
    exercise: 'Print array_is_list after reindexing and verify true.',
  },
  {
    id: 'php-arrays-transform',
    title: 'Map values and filter with a predicate',
    explanation: 'array_map transforms values; array_filter keeps values whose callback returns true.',
    syntax: `array_map($callback, $array);
array_filter($array, $predicate);`,
    code: `<?php
declare(strict_types=1);
$numbers = [1, 2, 3, 4];
$doubled = array_map(fn(int $n): int => $n * 2, $numbers);
$large = array_filter($doubled, fn(int $n): bool => $n > 4);
echo implode(',', $doubled), "\\n";
echo implode(',', array_keys($large)), "\\n";
echo implode(',', array_values($large)), "\\n";`,
    output: '2,4,6,8\n2,3\n6,8',
    pitfall: 'Filtering preserves keys and can create gaps. Omitting the callback removes all falsy values, including 0 and "0", which may be valid data.',
    details: 'Mapping a single array preserves its keys and produces a new array. The predicate retains six and eight at their original keys two and three. array_values then creates a list for consumers that require consecutive indexes. The original numbers array is not changed.',
    source: 'https://www.php.net/manual/en/function.array-filter.php',
    keywords: ['array_map', 'array_filter', 'callback', 'predicate', 'keys'],
    exercise: 'Filter for values >= 4 and predict the retained keys and values.',
  },
  {
    id: 'php-arrays-merge-union',
    title: 'Choose merge or key-preserving union',
    explanation: 'array_merge appends and renumbers numeric keys and replaces duplicate string keys; + keeps the left value for every duplicate key.',
    syntax: `array_merge($left, $right);
$left + $right;`,
    code: `<?php
declare(strict_types=1);
$left = [10 => 'a', 'color' => 'red'];
$right = [10 => 'b', 'color' => 'blue'];
$merged = array_merge($left, $right);
$union = $left + $right;
echo implode(',', array_keys($merged)), "\\n";
echo implode(',', $merged), "\\n";
echo implode(',', array_keys($union)), "\\n";
echo implode(',', $union), "\\n";`,
    output: '0,color,1\na,blue,b\n10,color\na,red',
    pitfall: 'Array + is a key union, not list concatenation. Two zero-based lists often share keys, so right-side elements can be discarded.',
    details: 'Merge appends both numeric-keyed values at new numeric keys, while the later color replaces red in its existing position. Union retains both left-side entries because the right uses the same keys. Neither operation recursively combines nested arrays.',
    source: 'https://www.php.net/manual/en/function.array-merge.php',
    keywords: ['array_merge', 'union', '+', 'numeric keys', 'string keys'],
    exercise: 'Add a new size key on the right and observe it in both results.',
  },
])
