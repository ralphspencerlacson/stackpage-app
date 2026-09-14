import { defineEntries } from '../../content'

export const entries = defineEntries('Operators', [
  {
    id: 'typescript-operators-arithmetic',
    title: 'Calculate with arithmetic and assignment operators',
    explanation: 'TypeScript uses JavaScript arithmetic at runtime. Numeric operands support addition, subtraction, multiplication, division, remainder, and exponentiation; compound assignments update a binding.',
    syntax: `a + b;
a - b;
a * b;
a / b;
a % b;
a ** b;
total += amount;`,
    code: `const price: number = 7;
const quantity = 3;
let total = price * quantity;
total -= 2;
console.log(total);
console.log(7 / 2, 7 % 2, 2 ** 3);
console.log(2 + 3 * 4, (2 + 3) * 4);`,
    output: '19\n3.5 1 8\n14 20',
    pitfall: 'number is floating-point, so many decimal fractions are approximate. The % operator is remainder, not a normalized mathematical modulo for negative inputs.',
    details: 'Multiplication computes 21 before the discount reduces total to 19. Division does not truncate to an integer, and remainder reports what is left after division. Multiplication has higher precedence than addition; parentheses deliberately change the last calculation from 14 to 20.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#arithmetic_operators',
    keywords: ['arithmetic', 'precedence', 'remainder', 'compound assignment'],
    exercise: 'Change quantity to 4 and calculate the expected discounted total before running.',
  },
  {
    id: 'typescript-operators-equality',
    title: 'Compare primitives and object identities',
    explanation: 'Strict equality compares without converting types. Object equality compares references rather than property contents, even when TypeScript gives the objects identical structural types.',
    syntax: `left === right;
left !== right;
left < right;
left >= right;`,
    code: `const left = { count: 2 };
const right = { count: 2 };
const alias = left;
console.log(left === right);
console.log(left === alias);
console.log(left.count === right.count);
console.log(3 < 5, 5 >= 5, left.count !== 5);`,
    output: 'false\ntrue\ntrue\ntrue true true',
    pitfall: 'Matching object shapes do not imply runtime equality. Prefer === over coercing ==; strict equality still treats NaN as unequal to itself.',
    details: 'left and right were allocated separately, so their identities differ. alias points to left, making that comparison true. Reading count compares two primitive numbers instead. Relational comparisons produce booleans that can be used in conditions; type checking does not change their JavaScript semantics.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#comparison_operators',
    keywords: ['strict equality', 'identity', 'comparison', 'boolean'],
    exercise: 'Compare left.count with 3 and add Number.isNaN(NaN) to see the dedicated NaN check.',
  },
  {
    id: 'typescript-operators-logical',
    title: 'Use logical operators and short-circuit evaluation',
    explanation: '&& and || evaluate from left to right and may skip the right operand. They return an operand, not necessarily a boolean; ! converts truthiness to a negated boolean.',
    syntax: `left && right;
left || fallback;
!value;`,
    code: `function announce(): string {
  console.log('called');
  return 'ready';
}
const enabled: boolean = false;
const emptyText: string = '';
console.log(enabled && announce());
console.log(emptyText || 'fallback');
console.log(!enabled);
console.log(announce() && 'go');`,
    output: 'false\nfallback\ntrue\ncalled\ngo',
    pitfall: '|| replaces every falsy value, including 0 and the empty string. Do not use it for defaults when those are meaningful values.',
    details: 'The first && stops at false and never calls announce. The empty string is falsy, so || returns fallback. The final call prints called and returns a truthy string, letting && evaluate and return go. Short-circuiting is runtime behavior, not merely a type-checker optimization.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#logical_operators',
    keywords: ['&&', '||', '!', 'truthiness', 'short circuit'],
    exercise: 'Set enabled to true and predict the extra call and first returned value.',
  },
  {
    id: 'typescript-operators-nullish-optional',
    title: 'Combine optional chaining with nullish defaults',
    explanation: '?. stops a property access when its left value is null or undefined. ?? supplies a fallback only for those two values, preserving valid falsy values such as zero.',
    syntax: 'value?.property ?? fallback;',
    code: `type Settings = { retries?: number };
function retryCount(settings: Settings | null): number {
  return settings?.retries ?? 3;
}
console.log(retryCount(null));
console.log(retryCount({}));
console.log(retryCount({ retries: 0 }));`,
    output: '3\n3\n0',
    pitfall: 'Optional chaining is not validation of arbitrary input. With exactOptionalPropertyTypes, retries?: number allows omission, not an explicit retries: undefined assignment.',
    details: 'null makes the optional access evaluate to undefined. An existing object with no retries property also yields undefined. Both cases use 3. A present zero survives ?? unchanged. The optional property type models absence at compile time; it does not inspect data arriving from a network.',
    source: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#optional-chaining',
    keywords: ['optional chaining', 'nullish coalescing', '?.', '??', 'optional property'],
    exercise: 'Add retryCount({ retries: 2 }) and compare ?? with || when retries is zero.',
  },
  {
    id: 'typescript-operators-conversion',
    title: 'Convert values explicitly rather than asserting a type',
    explanation: 'Number, String, and Boolean are runtime conversions when called as functions. They differ from type assertions, which are erased. The + operator can add numbers or concatenate text.',
    syntax: `Number(text);
String(value);
Boolean(value);`,
    code: `const text = '12';
const amount = Number(text);
console.log(text + 3);
console.log(amount + 3);
console.log(String(false));
console.log(Boolean('false'));
console.log(Number.isNaN(Number('hello')));`,
    output: '123\n15\nfalse\ntrue\ntrue',
    pitfall: 'Boolean("false") is true because nonempty strings are truthy. Number conversion can produce NaN; checking the TypeScript type number alone cannot detect that.',
    details: 'The first + sees a string and produces concatenated text. Number converts "12" to numeric 12, so the second + adds. String(false) produces the text "false", whereas Boolean examines truthiness rather than parsing words. Number.isNaN detects the failed conversion of hello.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures#type_coercion',
    keywords: ['conversion', 'coercion', 'Number', 'String', 'Boolean', 'NaN'],
    exercise: 'Compare Number("") with Number("hello"). Decide which input checks a numeric form would need.',
  },
])
