import { defineEntries } from '../../content'

export const entries = defineEntries('Conditionals', [
  {
    id: 'javascript-conditionals-if-else',
    title: 'Choose one branch with if and else',
    explanation: 'An if chain runs the first branch whose condition is truthy, or else when none match.',
    syntax: `if (condition) {
  ...
} else if (other) {
  ...
} else {
  ...
}`,
    code: `const temperature = 18;
if (temperature >= 25) {
  console.log('Wear a T-shirt');
} else if (temperature >= 15) {
  console.log('Bring a sweater');
} else {
  console.log('Wear a coat');
}`,
    output: 'Bring a sweater',
    pitfall: 'Order overlapping conditions from most specific to least specific. Separate if statements can run multiple branches.',
    details: 'The first condition is false, so JavaScript checks the second. Since 18 is at least 15, the sweater branch runs and the else branch is skipped. Braces make the extent of each branch explicit, even when it contains only one statement.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else',
    keywords: ['if', 'else', 'branch', 'condition'],
    exercise: 'Try temperatures 30 and 10, then add a freezing-temperature branch.',
    compatibility: 'Core control flow; supported by ES2022 environments.',
  },
  {
    id: 'javascript-conditionals-truthiness',
    title: 'Separate truthiness from presence',
    explanation: 'Conditions convert values to booleans, so a present value can still be falsy.',
    syntax: `if (value) {
  ...
};
if (value !== null && value !== undefined) {
  ...
}`,
    code: `const remaining = 0;
if (remaining) {
  console.log('Some remain');
} else {
  console.log('Falsy count');
}
if (remaining !== null && remaining !== undefined) {
  console.log('Count is present');
}
console.log(Boolean([]), Boolean({}), Boolean('0'));`,
    output: 'Falsy count\nCount is present\ntrue true true',
    pitfall: 'Empty arrays and objects are truthy. Test an array length to check whether it has items.',
    details: 'The ordinary falsy values include false, 0, -0, 0n, empty text, null, undefined, and NaN. A count of zero fails a truthiness check but passes the explicit presence check. Nonempty strings are truthy even if their text is "0" or "false".',
    source: 'https://developer.mozilla.org/en-US/docs/Glossary/Truthy',
    keywords: ['truthiness', 'falsy', 'presence', 'Boolean'],
    exercise: 'Replace remaining with null and explain why the presence message disappears.',
    compatibility: 'Core boolean conversion; supported by ES2022 environments.',
  },
  {
    id: 'javascript-conditionals-ternary',
    title: 'Choose a value with a ternary',
    explanation: 'The conditional operator is an expression that evaluates to one of two values.',
    syntax: 'condition ? valueIfTrue : valueIfFalse',
    code: `const isMember = true;
const delivery = isMember ? 0 : 5;
const label = delivery === 0 ? 'Free delivery' : 'Paid delivery';
console.log(delivery);
console.log(label);`,
    output: '0\nFree delivery',
    pitfall: 'Nested ternaries are difficult to scan. Use if/else for multi-step branches or many alternatives.',
    details: 'Only the chosen arm is evaluated. Since isMember is true, delivery receives 0; the next comparison then selects the free-delivery label. Unlike an if statement, a ternary can appear directly in an initializer or return expression.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator',
    keywords: ['ternary', 'conditional operator', 'expression'],
    exercise: 'Set isMember to false and predict the delivery cost and label.',
    compatibility: 'Core conditional operator; supported by ES2022 environments.',
  },
  {
    id: 'javascript-conditionals-switch',
    title: 'Match named options with switch',
    explanation: 'switch selects a case by strict equality. Grouped cases can share a body.',
    syntax: `switch (value) {
  case option:
    ...;
    break;
  default:
    ...;
}`,
    code: `const day = 'Saturday';
switch (day) {
  case 'Saturday':
  case 'Sunday':
    console.log('Weekend hours');
    break;
  case 'Monday':
    console.log('Closed');
    break;
  default:
    console.log('Regular hours');
}`,
    output: 'Weekend hours',
    pitfall: 'Without break or return, execution continues into later case bodies. Wrap a case body in braces if it needs its own let or const scope.',
    details: 'Saturday matches the first case, then intentionally reaches the shared weekend body. break exits the switch rather than continuing into Monday. default handles unmatched values. A numeric case such as 1 does not match the string "1" because matching does not coerce types.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch',
    keywords: ['switch', 'case', 'break', 'default', 'fallthrough'],
    exercise: 'Try Tuesday and Sunday, then add a Friday case with a different message.',
    compatibility: 'Core switch statement; supported by ES2022 environments.',
  },
  {
    id: 'javascript-conditionals-guards',
    title: 'Return early with guard clauses',
    explanation: 'Guard clauses handle invalid or exceptional inputs first, keeping the main path flat.',
    syntax: 'if (invalidCondition) return fallback;',
    code: `function admission(age, hasTicket) {
  if (!Number.isFinite(age) || age < 0) return 'Invalid age';
  if (age < 18) return 'Adults only';
  if (!hasTicket) return 'Ticket needed';
  return 'Welcome';
}
console.log(admission(-1, true));
console.log(admission(16, true));
console.log(admission(20, false));
console.log(admission(20, true));`,
    output: 'Invalid age\nAdults only\nTicket needed\nWelcome',
    pitfall: 'return exits the entire function, not only the if block. Guard ordering determines which message wins when several checks fail.',
    details: 'The numeric guard rejects non-finite numbers and negative ages before the business checks run. Each failed requirement ends this call immediately. Only a finite adult age and a truthy ticket value reach Welcome. A stricter API could also validate that hasTicket is actually boolean.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return',
    keywords: ['guard clause', 'early return', 'validation', 'if'],
    exercise: 'Add admission(NaN, true) and explain which guard handles it.',
    compatibility: 'Number.isFinite requires ES2015; supported by ES2022.',
  },
])
