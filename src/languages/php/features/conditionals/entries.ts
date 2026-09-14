import { defineEntries } from '../../content'

export const entries = defineEntries('Conditionals', [
  {
    id: 'php-conditionals-if',
    title: 'Choose a branch with if and elseif',
    explanation: 'An if chain runs the first branch whose condition is truthy, or the final else when no test succeeds.',
    syntax: `if ($test) {
    ...
} elseif ($other) {
    ...
} else {
    ...
}`,
    code: `<?php
declare(strict_types=1);
$score = 75;
if ($score >= 90) {
    echo "excellent\\n";
} elseif ($score >= 60) {
    echo "pass\\n";
} else {
    echo "retry\\n";
}`, 
    output: 'pass',
    pitfall: 'Order overlapping tests from the most specific to the broadest. A >= 60 test placed first would also catch a score of 95.',
    details: 'Seventy-five fails the first threshold but meets the second. Once pass is printed, the remaining branch is skipped. Braces make the controlled statements explicit and remain safe when additional statements are added.',
    source: 'https://www.php.net/manual/en/control-structures.elseif.php',
    keywords: ['if', 'elseif', 'else', 'branch', 'threshold'],
    exercise: 'Try scores of 95 and 40 to exercise the other branches.',
  },
  {
    id: 'php-conditionals-truthiness',
    title: 'Test text presence without losing zero',
    explanation: 'Use an explicit comparison when an empty string, rather than general falsiness, means missing text.',
    syntax: `if ($text !== "") {
    ...
}`,
    code: `<?php
declare(strict_types=1);
$text = '0';
if ($text) {
    echo "truthy\\n";
} else {
    echo "falsy\\n";
}
if ($text !== '') {
    echo "text present\\n";
}`, 
    output: 'falsy\ntext present',
    pitfall: 'empty($text) also treats "0" as empty. Neither a truthiness check nor empty is a universal input-validation rule.',
    details: 'The first branch asks PHP to convert the string to bool, where "0" has a special false result. The second checks a precise requirement: the string is not empty. For nullable input, handle null separately or normalize the value before this check.',
    source: 'https://www.php.net/manual/en/function.empty.php',
    keywords: ['truthiness', 'empty', 'string', '0', 'validation'],
    exercise: 'Change text to an empty string and predict which lines remain.',
  },
  {
    id: 'php-conditionals-ternary',
    title: 'Select a value with a ternary',
    explanation: 'The full ternary expression chooses one of two values based on a condition.',
    syntax: '$condition ? $whenTrue : $whenFalse;',
    code: `<?php
declare(strict_types=1);
$age = 16;
$ticket = $age < 18 ? 'junior' : 'adult';
echo $ticket, "\\n";`,
    output: 'junior',
    pitfall: 'Unparenthesized nested full ternaries are not supported in PHP 8. Use if/elseif or match for multiple choices.',
    details: 'The comparison is true, so the first text value is assigned to ticket. Only the selected arm is evaluated. A ternary works well for a short value selection, while an if statement is clearer for several side effects or lengthy branches.',
    source: 'https://www.php.net/manual/en/language.operators.comparison.php#language.operators.comparison.ternary',
    keywords: ['ternary', '? :', 'expression', 'selection'],
    exercise: 'Change age to 18 and predict adult.',
  },
  {
    id: 'php-conditionals-match',
    title: 'Map a value with strict match arms',
    explanation: 'match is an expression that compares its subject strictly and returns the value of the selected arm.',
    syntax: `match ($value) {
    value1, value2 => result,
    default => fallback
};`,
    code: `<?php
declare(strict_types=1);
$status = '200';
$label = match ($status) {
    200 => 'integer success',
    '200', '201' => 'text success',
    default => 'unknown',
};
echo $label, "\\n";`,
    output: 'text success',
    pitfall: 'A match without a matching arm or default throws UnhandledMatchError. The string "200" does not match the integer 200.',
    details: 'Several comma-separated conditions may share an arm. No break is needed because match never falls through, and only the selected result expression runs. A default is useful when the subject can contain values outside the listed cases.',
    source: 'https://www.php.net/manual/en/control-structures.match.php',
    keywords: ['match', 'strict comparison', 'default', 'expression'],
    exercise: 'Set status to integer 200 and predict integer success.',
  },
  {
    id: 'php-conditionals-switch',
    title: 'Prevent switch fall-through with break',
    explanation: 'switch chooses a case using loose comparison and continues through following statements until break or the end.',
    syntax: `switch ($value) {
    case value:
        ...;
        break;
    default:
        ...;
}`,
    code: `<?php
declare(strict_types=1);
$day = 'Saturday';
switch ($day) {
    case 'Saturday':
    case 'Sunday':
        echo "weekend\\n";
        break;
    default:
        echo "weekday\\n";
}`, 
    output: 'weekend',
    pitfall: 'Forgetting break can execute a later case or default. Unlike match, switch does not use strict equality.',
    details: 'The empty Saturday case intentionally shares the Sunday body. After printing weekend, break exits the switch so weekday is not printed. Prefer match for strict value mapping; switch remains useful when reading existing statement-based branching code.',
    source: 'https://www.php.net/manual/en/control-structures.switch.php',
    keywords: ['switch', 'case', 'break', 'fall-through', 'default'],
    exercise: 'Change day to Monday and verify the default branch.',
  },
])
