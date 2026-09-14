import { defineEntries } from '../../content'

export const entries = defineEntries('Strings', [
  {
    id: 'php-strings-quotes',
    title: 'Choose literal text or interpolation',
    explanation: 'Single quotes preserve variable names as text; double quotes interpolate variables and recognize escapes such as newline.',
    syntax: `'literal $name';
"Hello, {$name}\\n";`,
    code: `<?php
declare(strict_types=1);
$name = 'Ada';
echo 'Hello, $name', "\\n";
echo "Hello, {$name}\\n";`,
    output: 'Hello, $name\nHello, Ada',
    pitfall: 'Single-quoted \\n is literal backslash-n, not a line break. Use {$name}, not the deprecated dollar-brace interpolation form.',
    details: 'The first greeting prints the dollar sign and variable name exactly. The second substitutes Ada and ends with a newline. Curly braces delimit interpolated variable names when adjacent text could otherwise be interpreted as part of the name; concatenation with . is another clear option.',
    source: 'https://www.php.net/manual/en/language.types.string.php#language.types.string.parsing',
    keywords: ['quotes', 'interpolation', 'escape', 'newline', 'string'],
    exercise: 'Print "Ada has 3 tasks" using a name and a count variable.',
  },
  {
    id: 'php-strings-bytes',
    title: 'Measure and slice byte strings',
    explanation: 'strlen counts bytes, and substr extracts a byte range using a zero-based offset.',
    syntax: `strlen($text);
substr($text, $offset, $length);`,
    code: `<?php
declare(strict_types=1);
$text = 'Hello PHP';
echo strlen($text), "\\n";
echo substr($text, 6, 3), "\\n";
echo substr($text, -3), "\\n";`,
    output: '9\nPHP\nPHP',
    pitfall: 'Bytes are not Unicode characters. Slicing arbitrary UTF-8 text by byte offset can split an encoded character.',
    details: 'ASCII characters occupy one byte, so this example has nine bytes including the space. Offset six starts at P, and a negative offset counts backward from the end. Unicode-aware text processing needs a suitable strategy, often optional mbstring or intl facilities not used in these samples.',
    source: 'https://www.php.net/manual/en/function.substr.php',
    keywords: ['strlen', 'substr', 'byte', 'offset', 'UTF-8'],
    exercise: 'Extract Hello using offset 0 and length 5.',
  },
  {
    id: 'php-strings-search',
    title: 'Distinguish position zero from not found',
    explanation: 'strpos returns an integer byte position or false; str_contains returns a boolean when the position is unnecessary.',
    syntax: `strpos($text, $needle) !== false;
str_contains($text, $needle);`,
    code: `<?php
declare(strict_types=1);
$text = 'PHP guide';
$position = strpos($text, 'PHP');
echo ($position !== false ? 'found' : 'missing'), "\\n";
echo $position, "\\n";
echo (str_contains($text, 'guide') ? 'true' : 'false'), "\\n";`,
    output: 'found\n0\ntrue',
    pitfall: 'if (strpos(...)) misses a match at position 0 because zero is falsy. Use !== false. These searches are case-sensitive.',
    details: 'PHP starts at the very first byte, giving position zero rather than false. Strict comparison separates this successful result from failure. str_contains expresses a yes/no question directly; its empty needle always matches, so validate a search term if empty input should be rejected.',
    source: 'https://www.php.net/manual/en/function.strpos.php',
    keywords: ['strpos', 'str_contains', 'search', 'false', 'zero'],
    exercise: 'Search for php in lowercase and predict a missing result.',
  },
  {
    id: 'php-strings-replace',
    title: 'Trim and replace literal text',
    explanation: 'trim removes boundary characters and str_replace replaces literal matches, returning new strings.',
    syntax: `trim($text);
str_replace($search, $replacement, $text);`,
    code: `<?php
declare(strict_types=1);
$raw = '  red apple  ';
$clean = trim($raw);
$updated = str_replace('red', 'green', $clean);
echo $clean, "\\n";
echo $updated, "\\n";`,
    output: 'red apple\ngreen apple',
    pitfall: 'trim is not HTML escaping or input validation, and its default character set is not all Unicode whitespace. str_replace is case-sensitive and not a regex.',
    details: 'Boundary spaces disappear, while the internal space remains. Replacement changes the returned text without modifying clean or raw. If supplying a second argument to trim, it is a set of individual characters to strip, not a whole prefix or suffix string.',
    source: 'https://www.php.net/manual/en/function.str-replace.php',
    keywords: ['trim', 'str_replace', 'literal replacement', 'whitespace'],
    exercise: 'Replace apple with pear and print green pear.',
  },
  {
    id: 'php-strings-split-join',
    title: 'Split text and join a list',
    explanation: 'explode splits on a literal delimiter; implode joins array values using a separator.',
    syntax: `explode($separator, $text);
implode($separator, $parts);`,
    code: `<?php
declare(strict_types=1);
$parts = explode(',', 'red,green,blue');
echo count($parts), "\\n";
echo $parts[1], "\\n";
echo implode(' | ', $parts), "\\n";`,
    output: '3\ngreen\nred | green | blue',
    pitfall: 'explode is not a CSV parser: it does not understand quoted delimiters. An empty separator throws ValueError.',
    details: 'Splitting returns a zero-based list of strings, so index one is the second color. Joining inserts the separator only between values. Adjacent or boundary delimiters produce empty pieces; explode does not automatically trim or discard them.',
    source: 'https://www.php.net/manual/en/function.explode.php',
    keywords: ['explode', 'implode', 'split', 'join', 'delimiter'],
    exercise: 'Split "red,,blue" and inspect the empty middle value by joining with pipes.',
  },
])
