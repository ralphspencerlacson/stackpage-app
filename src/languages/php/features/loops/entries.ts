import { defineEntries } from '../../content'

export const entries = defineEntries('Loops', [
  {
    id: 'php-loops-for',
    title: 'Repeat a known number of times',
    explanation: 'A for loop groups initialization, the continuation test, and the update in one header.',
    syntax: `for ($i = 0; $i < $limit; $i++) {
    ...
}`,
    code: `<?php
declare(strict_types=1);
for ($i = 0; $i < 3; $i++) {
    echo $i, "\\n";
}`, 
    output: '0\n1\n2',
    pitfall: 'Using <= 3 here would run four times. The loop variable remains in the surrounding scope after the loop.',
    details: 'Initialization runs once. The condition is checked before each iteration, and the increment runs after the body. Starting at zero and using an exclusive upper bound is convenient for counts, but foreach is safer for arrays whose numeric keys may have gaps.',
    source: 'https://www.php.net/manual/en/control-structures.for.php',
    keywords: ['for', 'counter', 'increment', 'off-by-one'],
    exercise: 'Start at 1 and print the numbers 1 through 3.',
  },
  {
    id: 'php-loops-while',
    title: 'Repeat while a condition holds',
    explanation: 'while checks before the body, so it may execute zero times.',
    syntax: `while ($condition) {
    ...
}`,
    code: `<?php
declare(strict_types=1);
$remaining = 3;
while ($remaining > 0) {
    echo $remaining, "\\n";
    $remaining--;
}
echo "done\\n";`,
    output: '3\n2\n1\ndone',
    pitfall: 'If the body never changes the state used by the condition, the loop may run forever.',
    details: 'Each iteration prints the current count and then decrements it. Once remaining reaches zero, the next condition check fails. A pre-test loop suits work that might already be finished before the first iteration.',
    source: 'https://www.php.net/manual/en/control-structures.while.php',
    keywords: ['while', 'condition', 'decrement', 'termination'],
    exercise: 'Start remaining at zero and predict only done.',
  },
  {
    id: 'php-loops-do-while',
    title: 'Execute once before testing',
    explanation: 'A do-while loop evaluates its condition after the body and therefore always runs at least once.',
    syntax: `do {
    ...
} while ($condition);`,
    code: `<?php
declare(strict_types=1);
$attempt = 0;
do {
    $attempt++;
    echo 'attempt ', $attempt, "\\n";
} while ($attempt < 1);`,
    output: 'attempt 1',
    pitfall: 'The trailing semicolon after while is required. Do not use this loop if even the first action needs a precondition check.',
    details: 'The body increments zero to one before the first test. The condition then fails, ending the loop. This form models an action followed by a decision about repetition, without duplicating the first action outside the loop.',
    source: 'https://www.php.net/manual/en/control-structures.do.while.php',
    keywords: ['do', 'while', 'post-test', 'iteration'],
    exercise: 'Change the limit to 3 and predict all three lines.',
  },
  {
    id: 'php-loops-foreach',
    title: 'Iterate array keys and values',
    explanation: 'foreach visits array entries in insertion order and can expose both the key and value.',
    syntax: `foreach ($array as $key => $value) {
    ...
}`,
    code: `<?php
declare(strict_types=1);
$stock = ['pear' => 2, 'apple' => 4];
foreach ($stock as $fruit => $quantity) {
    echo $fruit, ': ', $quantity, "\\n";
}`, 
    output: 'pear: 2\napple: 4',
    pitfall: 'A by-value loop variable does not write scalar changes back into the array. If using foreach by reference with &$value, unset($value) afterward to break the lingering alias.',
    details: 'PHP arrays are ordered maps rather than only contiguous lists. foreach handles string keys and sparse integer keys without assuming zero-based indexing. The key variable is optional when only values are needed; avoid modifying the iterated collection unless the behavior is deliberate.',
    source: 'https://www.php.net/manual/en/control-structures.foreach.php',
    keywords: ['foreach', 'key', 'value', 'insertion order', 'reference'],
    exercise: 'Add banana => 1 to stock and predict its position in the output.',
  },
  {
    id: 'php-loops-break-continue',
    title: 'Skip an item or stop the loop',
    explanation: 'continue skips the rest of the current iteration; break exits the loop entirely.',
    syntax: `if ($skip) {
    continue;
}
if ($stop) {
    break;
}`,
    code: `<?php
declare(strict_types=1);
foreach ([1, 2, 3, 4, 5] as $number) {
    if ($number === 2) {
        continue;
    }
    if ($number === 4) {
        break;
    }
    echo $number, "\\n";
}`, 
    output: '1\n3',
    pitfall: 'In nested loops, plain break exits only the innermost loop. continue in a switch has special behavior, so keep targets explicit.',
    details: 'Two is skipped before printing. Four ends iteration before its print, so five is never visited. Guard-style checks near the start of a body can keep the main action readable without deeply nested conditions.',
    source: 'https://www.php.net/manual/en/control-structures.continue.php',
    keywords: ['break', 'continue', 'skip', 'early exit'],
    exercise: 'Move the break threshold to 5 and predict 1, 3, and 4.',
  },
])
