import { defineEntries } from '../../content'

export const entries = defineEntries('Loops', [
  {
    id: 'typescript-loops-for-of',
    title: 'Iterate array values with for...of',
    explanation: 'for...of visits the values of an iterable in order. With a typed array, TypeScript infers the loop variable from the element type, avoiding a separate index lookup.',
    syntax: `for (const value of values) {
  ...
}`,
    code: `const prices: number[] = [2, 3, 5];
let total = 0;
for (const price of prices) {
  total += price;
}
console.log(total);`,
    output: '10',
    pitfall: 'for...in visits property keys, not array values. Also avoid making sparse arrays: static element types do not validate that every runtime slot contains a value.',
    details: 'Each iteration creates a new price binding inferred as number. The running total moves from 0 to 2, then 5, then 10. Use for...of when you need values but not numeric positions; it keeps the iteration logic simpler than manual indexed access.',
    source: 'https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#forof-statements',
    keywords: ['for...of', 'iteration', 'inference', 'accumulator'],
    exercise: 'Add a fourth price and predict the new total. Try changing one element to text in the type checker.',
  },
  {
    id: 'typescript-loops-safe-index',
    title: 'Guard an indexed read in a counted loop',
    explanation: 'A traditional for loop gives access to positions. With noUncheckedIndexedAccess, an array lookup has element | undefined type, even when the loop checks the array length.',
    syntax: `for (let i = 0; i < values.length; i += 1) {
  const value = values[i];
  ...
}`,
    code: `const names: string[] = ['Ada', 'Lin'];
for (let index = 0; index < names.length; index += 1) {
  const name = names[index];
  if (name === undefined) {
    continue;
  }
  console.log(index + ': ' + name.toUpperCase());
}`,
    output: '0: ADA\n1: LIN',
    pitfall: 'Do not add ! merely to silence an indexed-access warning. Bounds checks do not generally narrow a later lookup in TypeScript, and sparse or changing arrays deserve care.',
    details: 'The loop initializes index to zero, tests the bound before each iteration, and increments afterward. The local name captures one lookup. After the undefined guard, it is a string and uppercase is safe. continue skips only the current iteration, not the whole loop.',
    source: 'https://www.typescriptlang.org/tsconfig/noUncheckedIndexedAccess.html',
    keywords: ['for', 'index', 'noUncheckedIndexedAccess', 'undefined', 'continue'],
    exercise: 'Start index at 1 and predict which line remains. Remove the guard only in the Playground to inspect the error.',
  },
  {
    id: 'typescript-loops-while',
    title: 'Repeat while a condition holds',
    explanation: 'while tests its condition before every iteration, so its body can run zero times. Use it when progress is controlled by changing state rather than by an array of values.',
    syntax: `while (condition) {
  updateState();
}`,
    code: `let remaining: number = 3;
while (remaining > 0) {
  console.log('remaining: ' + remaining);
  remaining -= 1;
}
console.log('done: ' + remaining);`,
    output: 'remaining: 3\nremaining: 2\nremaining: 1\ndone: 0',
    pitfall: 'Forgetting to update the state can create an infinite loop and freeze the browser. A number annotation does not prove that a loop terminates.',
    details: 'remaining starts at 3. Each body prints the current value and subtracts one. Once it reaches zero, the next test fails and execution continues after the loop. Starting at zero would skip the body entirely and print only the final line.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration#while_statement',
    keywords: ['while', 'condition', 'termination', 'state'],
    exercise: 'Initialize remaining to zero and confirm that the loop body never runs.',
  },
  {
    id: 'typescript-loops-do-while',
    title: 'Run the body at least once with do...while',
    explanation: 'do...while tests after the body. This differs from while when the initial condition would be false: the body still executes once.',
    syntax: `do {
  updateState();
} while (condition);`,
    code: `let attempts = 0;
const limit = 0;
do {
  attempts += 1;
  console.log('attempt: ' + attempts);
} while (attempts < limit);
console.log('finished');`,
    output: 'attempt: 1\nfinished',
    pitfall: 'Do not choose do...while when zero iterations must be possible. Keep the final semicolon and ensure the body makes progress toward termination.',
    details: 'Although the limit is zero, the body increments attempts to 1 and prints it before any condition is checked. The comparison 1 < 0 then fails. Both numeric types are inferred; TypeScript does not change this mandatory-first-iteration behavior.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration#do...while_statement',
    keywords: ['do...while', 'iteration', 'condition', 'inference'],
    exercise: 'Set limit to 3 and list every expected attempt line before running.',
  },
  {
    id: 'typescript-loops-break-continue',
    title: 'Skip values with continue and stop with break',
    explanation: 'continue moves to the next iteration of the current loop. break exits that loop immediately. These controls are useful for filtering a search without extra nesting.',
    syntax: `if (skip) continue;
if (finished) break;`,
    code: `const values: number[] = [-2, 3, 4, 8];
let firstEven: number | undefined;
for (const value of values) {
  if (value < 0) {
    continue;
  }
  console.log('checked: ' + value);
  if (value % 2 === 0) {
    firstEven = value;
    break;
  }
}
console.log('found: ' + (firstEven ?? 'none'));`,
    output: 'checked: 3\nchecked: 4\nfound: 4',
    pitfall: 'break exits only the nearest loop. A search may find nothing, so model that result with undefined rather than asserting that a match must exist.',
    details: 'The negative value is skipped before printing. Three is checked but odd. Four is checked, assigned to firstEven, and triggers break, so eight is never visited. The union annotation allows the result to remain undefined; ?? supplies readable output if no match is found.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration#break_statement',
    keywords: ['break', 'continue', 'search', 'union', 'remainder'],
    exercise: 'Use only negative or odd values and verify that the final line becomes found: none.',
  },
])
