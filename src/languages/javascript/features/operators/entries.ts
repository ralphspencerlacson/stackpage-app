import { defineEntries } from '../../content'

export const entries = defineEntries('Operators', [
  {
    id: 'javascript-operators-arithmetic',
    title: 'Calculate totals and remainders',
    explanation: 'Arithmetic operators add, subtract, multiply, divide, take a remainder, and raise to a power.',
    syntax: `a + b;
a - b;
a * b;
a / b;
a % b;
a ** b`,
    code: `const price = 4;
const quantity = 3;
console.log(price * quantity + 2);
console.log((price + 2) * quantity);
console.log(7 / 2, 7 % 2, 2 ** 3);
console.log(-7 % 2);`,
    output: '14\n18\n3.5 1 8\n-1',
    pitfall: '% is remainder, not mathematical modulo: its result can be negative. / does not perform integer division for Numbers.',
    details: 'Multiplication runs before addition, so the first total is 12 plus 2. Parentheses make addition happen first in the second total. Remainder gives the part left after division and follows the dividend sign. Exponentiation uses **, not ^, which is bitwise XOR.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#arithmetic_operators',
    keywords: ['arithmetic', 'precedence', 'remainder', 'exponentiation'],
    exercise: 'Find the cost of four items at 5 each plus a delivery fee of 3.',
    compatibility: 'Exponentiation requires ES2016; supported by ES2022.',
  },
  {
    id: 'javascript-strict-comparisons',
    title: 'Compare without implicit type conversion',
    explanation: 'Strict equality compares without coercion; relational operators compare order.',
    syntax: `a === b;
a !== b;
a < b;
a <= b;
a > b;
a >= b`,
    code: `const age = 20;
console.log(age === 20, age === '20');
console.log(age == '20');
console.log(age >= 18, age < 18, age !== 21);
console.log({ name: 'Ada' } === { name: 'Ada' });`,
    output: 'true false\ntrue\ntrue false true\nfalse',
    pitfall: '== allows coercion; prefer === unless that conversion is intentional. Objects compare by identity, not by matching properties.',
    details: 'The numeric age strictly equals 20 but not a string. Loose equality converts here, making the string comparison true. The two object literals allocate separate objects, so strict equality is false even though their properties match. A single = assigns rather than compares.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality',
    keywords: ['equality', 'strict equality', 'comparison', 'identity', 'coercion'],
    exercise: 'Assign one object to two variables and compare those variables with ===.',
    compatibility: 'Core operators; supported by ES2022 environments.',
  },
  {
    id: 'javascript-operators-logical',
    title: 'Combine checks and short-circuit work',
    explanation: '&& and || evaluate left to right and stop when the result is decided. ! converts to boolean and negates.',
    syntax: `left && right;
left || right;
!value`,
    code: `const age = 20;
const hasTicket = true;
console.log(age >= 18 && hasTicket);
console.log('' || 'Guest');
console.log('Ada' && 'Welcome');
console.log(!hasTicket);
let checks = 0;
false && (checks += 1);
console.log(checks);`,
    output: 'true\nGuest\nWelcome\nfalse\n0',
    pitfall: '&& and || return an operand, not necessarily a boolean. || replaces all falsy values, including 0 and an empty string.',
    details: '&& returns the first falsy operand or the last operand; || returns the first truthy operand or the last operand. The final right-hand expression never runs because false already decides the && result. Use Boolean(...) or !! only when a boolean result is specifically needed.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND',
    keywords: ['logical', 'short-circuit', 'truthy', 'falsy', 'AND', 'OR'],
    exercise: 'Change false to true in the final expression and predict checks.',
    compatibility: 'Core operators; supported by ES2022 environments.',
  },
  {
    id: 'javascript-nullish-defaults',
    title: 'Default only missing values',
    explanation: '?? falls back only for null or undefined, preserving valid values such as 0, false, and empty text.',
    syntax: `value ?? fallback;
object?.property`,
    code: `const book = { price: 0 };
const missingBook = null;
console.log(book?.price ?? 10);
console.log(missingBook?.price ?? 10);
console.log(0 || 10);
console.log(false ?? true);`,
    output: '0\n10\n10\nfalse',
    pitfall: 'Do not mix ?? directly with && or || without parentheses. Optional chaining protects nullish receivers, not undeclared variable names.',
    details: 'Optional chaining yields undefined when missingBook is null. Nullish coalescing then supplies 10. The real price 0 survives ?? but would be replaced by ||. Like logical operators, ?? evaluates its right operand only when the fallback is needed.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing',
    keywords: ['nullish', 'default', 'optional chaining', 'null', 'undefined'],
    exercise: 'Set price to null, then to false, and predict the first output each time.',
    compatibility: 'Nullish coalescing and optional chaining require ES2020; supported by ES2022.',
  },
  {
    id: 'javascript-operators-assignment',
    title: 'Update and initialize values compactly',
    explanation: 'Compound assignments combine an operation with reassignment; nullish assignment initializes only an absent value.',
    syntax: `value += amount;
value *= factor;
value ??= fallback;
value++`,
    code: `let points = 10;
points += 5;
points *= 2;
console.log(points);
let nickname;
nickname ??= 'Guest';
nickname ??= 'Other';
console.log(nickname);
let count = 1;
console.log(count++);
console.log(++count);`,
    output: '30\nGuest\n1\n3',
    pitfall: 'Postfix ++ returns the old value, while prefix ++ returns the new value. Compound assignment still requires a writable target.',
    details: 'points becomes 15 and then 30. The first ??= stores Guest because nickname is undefined; the second keeps it. count++ returns 1 before advancing count to 2; ++count advances to 3 before returning it. Prefer a separate update statement when combining updates and reads would be confusing.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment',
    keywords: ['assignment', 'compound assignment', 'increment', 'nullish assignment'],
    exercise: 'Initialize nickname to an empty string and verify that ??= leaves it unchanged using JSON.stringify.',
    compatibility: 'Nullish assignment requires ES2021; supported by ES2022.',
  },
])
