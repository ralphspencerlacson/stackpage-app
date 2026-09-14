import { defineEntries } from '../../content'

export const entries = defineEntries('Functions', [
  {
    id: 'php-functions-types',
    title: 'Declare parameter and return types',
    explanation: 'A function packages reusable work. Parameter and return declarations document and enforce its value contract.',
    syntax: `function name(int $value): int {
    return expression;
}`,
    code: `<?php
declare(strict_types=1);
function double(int $number): int {
    return $number * 2;
}
echo double(4), "\\n";`,
    output: '8',
    pitfall: 'A call double("4") from this strict file throws TypeError. Scalar argument strictness is chosen by the calling file, not just the file defining the function.',
    details: 'The argument initializes the local number parameter. return ends the call and supplies eight to echo; returning does not itself print anything. Return-type checking follows the function file. Even strict typing allows an int where a float is declared, and does not change operator coercion.',
    source: 'https://www.php.net/manual/en/language.types.declarations.php#language.types.declarations.strict',
    keywords: ['function', 'parameter', 'return', 'strict_types', 'TypeError'],
    exercise: 'Add a typed square function and print square(5) as 25.',
  },
  {
    id: 'php-functions-defaults',
    title: 'Use defaults and named arguments',
    explanation: 'Optional parameters provide defaults, and named arguments select parameters by name rather than position.',
    syntax: `function name(string $value = "default"): string {
    ...
}
name(value: "text");`,
    code: `<?php
declare(strict_types=1);
function greet(string $name = 'world', string $prefix = 'Hello'): string {
    return $prefix . ', ' . $name;
}
echo greet(), "\\n";
echo greet(prefix: 'Hi', name: 'Ada'), "\\n";`,
    output: 'Hello, world\nHi, Ada',
    pitfall: 'Positional arguments must come before named arguments. Renaming a parameter can break callers that use its name.',
    details: 'The first call omits both arguments and uses both defaults. The second supplies values in a different order by naming their destinations. Put required parameters before optional ones, and remember that an explicit null does not mean use the default.',
    source: 'https://www.php.net/manual/en/functions.arguments.php#functions.named-arguments',
    keywords: ['default parameter', 'named argument', 'optional', 'call'],
    exercise: 'Call greet with only name: "Lin" and predict Hello, Lin.',
  },
  {
    id: 'php-functions-variadic',
    title: 'Collect and unpack arguments',
    explanation: 'A variadic parameter collects extra arguments into an array; argument unpacking expands an array into a call.',
    syntax: `function name(int ...$values): int {
    ...
}
name(...$values);`,
    code: `<?php
declare(strict_types=1);
function sum(int ...$numbers): int {
    $total = 0;
    foreach ($numbers as $number) {
        $total += $number;
    }
    return $total;
}
echo sum(1, 2, 3), "\\n";
echo sum(...[4, 5]), "\\n";
echo sum(), "\\n";`,
    output: '6\n9\n0',
    pitfall: 'The variadic parameter must be last. Unpacking string-keyed arrays uses named-argument semantics, not just a list of positional values.',
    details: 'The int declaration applies to each collected argument, not to the array itself. An empty call produces an empty array, and the initialized total gives a defined result of zero. A numeric list is the simplest input for positional unpacking.',
    source: 'https://www.php.net/manual/en/functions.arguments.php#functions.variable-arg-list',
    keywords: ['variadic', '...', 'unpacking', 'arguments', 'array'],
    exercise: 'Unpack [2, 4, 6] and verify a total of 12.',
  },
  {
    id: 'php-functions-closures',
    title: 'Capture outer variables in a closure',
    explanation: 'An anonymous function imports local outer variables with use, either by value or explicitly by reference.',
    syntax: `function () use ($value, &$shared): type {
    ...
};`,
    code: `<?php
declare(strict_types=1);
$name = 'Ada';
$calls = 0;
$greet = function () use ($name, &$calls): string {
    $calls++;
    return 'Hello, ' . $name;
};
$name = 'Lin';
echo $greet(), "\\n";
echo $calls, "\\n";`,
    output: 'Hello, Ada\n1',
    pitfall: 'A by-value capture uses the value at closure creation, not the later assignment. Capturing an object by value still shares that object instance.',
    details: 'name is captured while it contains Ada, so changing the outer binding does not affect this greeting. calls is captured with &, so incrementing it updates the outer variable. Use references sparingly because the closure can now change state outside its own local scope.',
    source: 'https://www.php.net/manual/en/functions.anonymous.php',
    keywords: ['closure', 'anonymous function', 'use', 'capture', 'reference'],
    exercise: 'Call greet twice and verify calls becomes 2.',
  },
  {
    id: 'php-functions-arrows',
    title: 'Use an arrow function for one expression',
    explanation: 'fn creates a short closure that automatically captures used outer variables by value and returns its expression.',
    syntax: 'fn(int $value): int => $value * $factor;',
    code: `<?php
declare(strict_types=1);
$factor = 3;
$scale = fn(int $number): int => $number * $factor;
$factor = 10;
echo $scale(4), "\\n";
echo $factor, "\\n";`,
    output: '12\n10',
    pitfall: 'An arrow cannot use a statement block or a use (&$variable) capture list. By-value capture does not clone captured objects.',
    details: 'The arrow remembers factor as three when created and returns multiplication without an explicit return keyword. Updating the outer factor to ten does not change the captured scalar. Choose a normal closure when you need multiple statements or explicit by-reference capture.',
    source: 'https://www.php.net/manual/en/functions.arrow.php',
    keywords: ['fn', 'arrow function', 'closure', 'capture', 'scope'],
    exercise: 'Create a second arrow after changing factor and compare its result for 4.',
  },
])
