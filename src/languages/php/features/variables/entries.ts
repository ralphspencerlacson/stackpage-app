import { defineEntries } from '../../content'

export const entries = defineEntries('Variables', [
  {
    id: 'php-variables-assignment',
    title: 'Name and update a variable',
    explanation: 'Start variable names with $ and assign values with =. A later assignment replaces the stored value.',
    syntax: `$name = value;
$name = nextValue;`,
    code: `<?php
declare(strict_types=1);
$total = 12;
$total = $total + 3;
echo $total, "\\n";`,
    output: '15',
    pitfall: 'Variable names are case-sensitive: $total and $Total are different. Reading an undefined variable raises a warning.',
    details: 'The right side is evaluated before assignment. Here the old total is read, three is added, and fifteen is stored. Ordinary variables have no declared type and may later hold another kind of value; strict_types does not change that.',
    source: 'https://www.php.net/manual/en/language.variables.basics.php',
    keywords: ['variable', '$', 'assignment', 'case-sensitive'],
    exercise: 'Add another purchase of 4 and print 19.',
  },
  {
    id: 'php-variables-value-copy',
    title: 'Copy an array value on assignment',
    explanation: 'Assigning an array copies its value semantically, so ordinary changes to the copy do not change the original.',
    syntax: `$copy = $original;
$copy[key] = value;`,
    code: `<?php
declare(strict_types=1);
$original = ['apples' => 2];
$copy = $original;
$copy['apples'] = 5;
echo $original['apples'], "\\n";
echo $copy['apples'], "\\n";`,
    output: '2\n5',
    pitfall: 'This is not a deep clone of objects stored inside an array. Such objects still refer to the same instances.',
    details: 'PHP generally uses copy-on-write internally to avoid eagerly duplicating array storage. Observe value semantics rather than relying on the implementation: updating a plain scalar element in copy leaves original untouched. Explicit references inside arrays are another exception to independent copying.',
    source: 'https://www.php.net/manual/en/language.operators.assignment.php',
    keywords: ['assignment', 'array', 'copy-on-write', 'value semantics'],
    exercise: 'Append a pears element to copy and compare the two array counts.',
  },
  {
    id: 'php-variables-references',
    title: 'Recognize an explicit reference alias',
    explanation: 'Assignment with =& makes two variable names refer to the same value rather than making an independent copy.',
    syntax: `$alias =& $original;
unset($alias);`,
    code: `<?php
declare(strict_types=1);
$count = 2;
$alias =& $count;
$alias = 7;
echo $count, "\\n";
unset($alias);
echo $count, "\\n";`,
    output: '7\n7',
    pitfall: 'A reference is an alias, not a pointer you can perform arithmetic on. Unsetting the alias does not unset the other name.',
    details: 'Both names initially share the same value container, so assigning through alias changes what count reads. unset removes only the alias binding. Prefer ordinary assignment unless shared mutation is intentional, because references can make distant updates surprising.',
    source: 'https://www.php.net/manual/en/language.references.whatdo.php',
    keywords: ['reference', 'alias', '=&', 'unset'],
    exercise: 'After unset, assign 9 to alias and verify count remains 7.',
  },
  {
    id: 'php-variables-scope',
    title: 'Separate function scope from block scope',
    explanation: 'Functions have local variables, but an if block does not introduce a separate variable scope in PHP.',
    syntax: `function name(type $parameter): type {
    ...
}`,
    code: `<?php
declare(strict_types=1);
$label = 'outside';
function labelInside(): string {
    $label = 'local';
    return $label;
}
if (true) {
    $count = 2;
}
echo labelInside(), "\\n";
echo $label, "\\n";
echo $count, "\\n";`,
    output: 'local\noutside\n2',
    pitfall: 'A named function cannot automatically read a top-level variable. Braces alone do not hide variables as JavaScript let blocks do.',
    details: 'The local label exists only within the function call and does not overwrite the top-level label. The count assignment runs in the surrounding scope because if does not create a scope. Pass values as parameters and return results rather than depending on global state.',
    source: 'https://www.php.net/manual/en/language.variables.scope.php',
    keywords: ['scope', 'local', 'global', 'block', 'function'],
    exercise: 'Give labelInside a string parameter and return that parameter instead.',
  },
  {
    id: 'php-variables-constants',
    title: 'Declare a named constant',
    explanation: 'Use const for a named value that cannot be reassigned, without a $ prefix when declaring or reading it.',
    syntax: 'const NAME = constantExpression;',
    code: `<?php
declare(strict_types=1);
const TAX_PERCENT = 20;
$price = 50;
echo TAX_PERCENT, "\\n";
echo $price * TAX_PERCENT / 100, "\\n";`,
    output: '20\n10',
    pitfall: 'Constants are case-sensitive and cannot be redefined. A top-level const declaration cannot be placed inside a function or conditional block.',
    details: 'Uppercase names are a convention that distinguishes constants from variables. TAX_PERCENT supplies a fixed setting while price can vary. Use a valid constant expression for const; define() is a separate runtime mechanism for conditional definitions.',
    source: 'https://www.php.net/manual/en/language.constants.syntax.php',
    keywords: ['const', 'constant', 'define', 'configuration'],
    exercise: 'Change price to 80 and predict the tax amount of 16.',
  },
])
