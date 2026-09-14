import { defineEntries } from '../../content'

export const entries = defineEntries('Variables', [
  {
    id: 'javascript-variables-let',
    title: 'Update a running total with let',
    explanation: 'Declare a binding with let when its value will be reassigned.',
    syntax: `let name = value;
name = nextValue;`,
    code: `let total = 12;
total = total + 3;
console.log(total);`,
    output: '15',
    pitfall: 'A declaration introduces a name; an assignment updates it. Repeating let in the same scope is not allowed.',
    details: 'The initializer stores 12 in total. The next statement reads that value, adds 3, then assigns 15 back to the same binding. Prefer const unless reassignment is part of the task; let makes changing state explicit.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let',
    keywords: ['let', 'declaration', 'assignment', 'binding'],
    exercise: 'Add a second purchase costing 4, then print the final total of 19.',
    compatibility: 'ES2015; supported by ES2022 environments.',
  },
  {
    id: 'javascript-variables-const-mutation',
    title: 'Keep a binding constant, not its contents',
    explanation: 'const prevents reassignment of the variable but permits changes to the referenced object or array.',
    syntax: `const name = value;
object.property = nextValue;`,
    code: `const basket = { apples: 2 };
basket.apples = 3;
const tasks = ['shop'];
tasks.push('cook');
// basket = {}; // Reassignment would throw a TypeError.
console.log(basket.apples);
console.log(tasks.join(', '));`,
    output: '3\nshop, cook',
    pitfall: 'const is not a deep freeze. It must be initialized when declared, and does not make object properties read-only.',
    details: 'basket keeps pointing to the same object as its apples property changes. Likewise, push changes the array without assigning a new array to tasks. Use const for stable references even when their contents need to change.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const',
    keywords: ['const', 'mutation', 'reference', 'reassignment'],
    exercise: 'Add a pears property to basket and print it without reassigning basket.',
    compatibility: 'ES2015; supported by ES2022 environments.',
  },
  {
    id: 'javascript-variables-block-scope',
    title: 'Limit a name to a block',
    explanation: 'let and const belong to their nearest enclosing block, including an if body.',
    syntax: `{
  let name = value;
  const other = value;
}`,
    code: `const label = 'outside';
if (true) {
  const label = 'inside';
  let count = 2;
  console.log(label, count);
}
console.log(label);`,
    output: 'inside 2\noutside',
    pitfall: 'An inner declaration can shadow an outer name. The inner count is unavailable outside its block.',
    details: 'The braces create a nested scope. Inside it, label refers to the inner binding; after the block, the outer label is visible again and still holds outside. Shadowing does not update the outer variable, so distinct names are often clearer.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/block#block_scoping_rules_with_let_const_class_or_function_declaration_in_strict_mode',
    keywords: ['scope', 'block', 'shadowing', 'let', 'const'],
    exercise: 'Rename the inner label to message and print both message and the outer label inside the block.',
    compatibility: 'ES2015 block-scoped declarations; supported by ES2022 environments.',
  },
  {
    id: 'javascript-variables-var-scope',
    title: 'Recognize var in older code',
    explanation: 'var is function-scoped rather than block-scoped, and its binding starts as undefined before the declaration runs.',
    syntax: `function example() {
  var name = value;
}`,
    code: `function receipt() {
  console.log(total);
  if (true) {
    var total = 8;
  }
  console.log(total);
}
receipt();`,
    output: 'undefined\n8',
    pitfall: 'A var inside an if or for block remains visible throughout its function. Only the declaration is hoisted, not the assigned value.',
    details: 'Entering receipt creates a total binding initialized to undefined. The first log occurs before the assignment of 8. After the if body runs, the second log sees 8 because the block did not create a separate var scope. Prefer let or const in new code.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var#hoisting',
    keywords: ['var', 'hoisting', 'function scope', 'undefined'],
    exercise: 'Move the assignment above the first log and predict both output lines.',
    compatibility: 'Core JavaScript; var remains supported in ES2022, but let and const are preferred.',
  },
  {
    id: 'javascript-variables-tdz',
    title: 'Initialize before reading a lexical binding',
    explanation: 'let and const exist from the start of their scope but cannot be accessed until initialization: the temporal dead zone (TDZ).',
    syntax: 'let name; // initialized to undefined when this statement runs',
    code: `{
  // console.log(typeof score); // TDZ: even typeof would throw here.
  let score;
  console.log(score);
  score = 10;
  console.log(score);
}`,
    output: 'undefined\n10',
    pitfall: 'Do not confuse a declared-but-uninitialized TDZ binding with a let binding initialized to undefined. Access in the TDZ throws ReferenceError.',
    details: 'Before let score executes, score cannot be read, including with typeof. Executing the declaration without an initializer sets it to undefined. The later assignment replaces undefined with 10. The unsafe read is commented out so the sample runs successfully.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz',
    keywords: ['TDZ', 'temporal dead zone', 'initialization', 'typeof'],
    exercise: 'Initialize score to 5 in its declaration and predict the two logged values.',
    compatibility: 'ES2015 lexical declarations; supported by ES2022 environments.',
  },
])
