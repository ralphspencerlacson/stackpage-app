import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-strict-comparisons',
    topic: 'Operators',
    title: 'Check an age and a ticket',
    explanation: 'Comparisons answer true or false. Strict equality (===) checks both value and type; && requires both conditions to be true.',
    context: 'Run this whole example on its own in a plain modern browser console or Node.js; no setup is needed. Output shows only console.log lines, not console prompts or evaluation results.',
    code: `const age = 20;
const hasTicket = true;
console.log(age === 20); // === checks equality without changing types.
console.log(age === '20');
console.log(age >= 18 && hasTicket); // >= means at least; && means AND.
console.log(!hasTicket); // ! means NOT: it reverses a boolean.`,
    output: 'true\nfalse\ntrue\nfalse',
    pitfall: 'Use === to compare values. A single = assigns a value instead. The number 20 and the string \'20\' are different types.',
    details: '1. age is the number 20 and hasTicket is the boolean true. 2. age === 20 prints true because both numbers match. 3. age === \'20\' prints false because a number and a string have different types. 4. age >= 18 is true and hasTicket is true, so && produces true. 5. !hasTicket reverses true to false.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality',
  },
  {
    id: 'javascript-nullish-defaults',
    topic: 'Operators',
    title: 'Use a default for a missing price',
    explanation: 'Use ?. to read a property when an object might be null or undefined. Use ?? to replace a missing value with a default while keeping a real price of 0.',
    context: 'Run this whole example on its own in a plain modern browser console or Node.js; no setup is needed. Output shows only console.log lines, not console prompts or evaluation results.',
    code: `const book = { price: 0 }; // An object stores a named property called price.
const missingBook = null; // null represents no book here.
console.log(book?.price ?? 10); // ?. reads safely; ?? supplies a default if missing.
console.log(missingBook?.price ?? 10);`,
    output: '0\n10',
    pitfall: 'Do not use || for this default: it would replace the valid price 0 with 10. Reading missingBook.price without ?. would cause an error.',
    details: '1. book holds an object whose price is 0. 2. book?.price reads 0; ?? keeps it, so the first line prints 0. 3. missingBook is null, so missingBook?.price gives undefined instead of trying to read a property. 4. ?? replaces that undefined value with 10. It uses the default only for null or undefined.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing',
  },
]
