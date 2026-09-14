import { defineEntries } from '../../content'

export const entries = defineEntries('Conditionals', [
  {
    id: 'typescript-conditionals-if-else',
    title: 'Choose one branch with if, else if, and else',
    explanation: 'An if chain tests conditions in order and executes only the first matching branch. TypeScript checks the expressions, but JavaScript truthiness determines which path runs.',
    syntax: `if (condition) {
  ...
} else if (other) {
  ...
} else {
  ...
}`,
    code: `function labelScore(score: number): string {
  if (score >= 90) {
    return 'excellent';
  } else if (score >= 60) {
    return 'pass';
  } else {
    return 'retry';
  }
}
console.log(labelScore(95));
console.log(labelScore(70));
console.log(labelScore(40));`,
    output: 'excellent\npass\nretry',
    pitfall: 'Order broad and narrow conditions carefully. Testing score >= 60 first would also capture 95 and hide the excellent branch.',
    details: '95 satisfies the first test, 70 reaches the second test, and 40 reaches else. Each branch returns a string, matching the declared result type. Braces keep branch bodies explicit and make later edits less likely to attach a statement to the wrong condition.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling#if...else_statement',
    keywords: ['if', 'else if', 'else', 'branch'],
    exercise: 'Add a boundary call with 60 and then one with 59 to verify the inclusive comparison.',
  },
  {
    id: 'typescript-conditionals-typeof',
    title: 'Narrow a union using typeof',
    explanation: 'A runtime typeof check is also a type guard. Inside each branch TypeScript tracks a more specific type, allowing operations that would not be valid for the entire union.',
    syntax: `if (typeof value === "string") {
  /* value is string */
}`,
    code: `function format(value: string | number): string {
  if (typeof value === 'string') {
    return value.trim().toUpperCase();
  }
  return value.toFixed(2);
}
console.log(format(' hi '));
console.log(format(4));`,
    output: 'HI\n4.00',
    pitfall: 'typeof arrays is "object"; use Array.isArray when distinguishing arrays. A typeof guard recognizes runtime categories, not arbitrary type alias names.',
    details: 'The string branch may safely trim and uppercase. Because that branch returns, the remaining path can only contain a number, so toFixed is available. Both results are text. The check remains in JavaScript while the union annotation is erased.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-type-guards',
    keywords: ['narrowing', 'typeof', 'union', 'control flow'],
    exercise: 'Add a boolean member to the union and handle it explicitly before the numeric return.',
  },
  {
    id: 'typescript-conditionals-null-checks',
    title: 'Check absence without discarding empty values',
    explanation: 'Explicit null and undefined checks narrow a nullable value while preserving zero and empty strings. A truthiness check instead groups all falsy values together.',
    syntax: `if (value === null || value === undefined) {
  return fallback;
}`,
    code: `function lengthOrMissing(value: string | null | undefined): string {
  if (value === null || value === undefined) {
    return 'missing';
  }
  return 'length: ' + value.length;
}
console.log(lengthOrMissing(null));
console.log(lengthOrMissing(undefined));
console.log(lengthOrMissing(''));
console.log(lengthOrMissing('cat'));`,
    output: 'missing\nmissing\nlength: 0\nlength: 3',
    pitfall: 'if (!value) would call the empty string missing. Use a check that matches your domain rather than treating all falsy values as absent.',
    details: 'The early return handles exactly the two missing-value cases. Beyond it, TypeScript knows value is a string and permits length without a non-null assertion. The empty string is present data with length zero, not a missing value in this function.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#truthiness-narrowing',
    keywords: ['null', 'undefined', 'truthiness', 'early return'],
    exercise: 'Temporarily replace the explicit checks with !value and identify which expected output changes.',
  },
  {
    id: 'typescript-conditionals-switch',
    title: 'Switch on a discriminated union',
    explanation: 'A shared property with different literal values can identify the members of a union. switch compares that discriminant and lets TypeScript expose the fields belonging to each case.',
    syntax: `switch (value.kind) {
  case "tag":
    return value.field;
  default:
    ...
}`,
    code: `type Result = { kind: 'ok'; value: number } | { kind: 'error'; message: string };
function describe(result: Result): string {
  switch (result.kind) {
    case 'ok':
      return 'value: ' + result.value;
    case 'error':
      return 'error: ' + result.message;
    default: {
      const unreachable: never = result;
      return unreachable;
    }
  }
}
console.log(describe({ kind: 'ok', value: 5 }));
console.log(describe({ kind: 'error', message: 'offline' }));`,
    output: 'value: 5\nerror: offline',
    pitfall: 'Cases without return or break can fall through. The never check is a compile-time exhaustiveness check, not runtime validation of untrusted objects.',
    details: 'The ok case narrows to the member containing value; error narrows to the member containing message. Both return immediately. With every member handled, result has type never in default. Adding another union member creates a type error there until its case is implemented.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking',
    keywords: ['switch', 'discriminated union', 'literal', 'never', 'exhaustiveness'],
    exercise: 'Add { kind: "pending" } to Result and implement its case after observing the never diagnostic.',
  },
  {
    id: 'typescript-conditionals-ternary',
    title: 'Select a value with a conditional expression',
    explanation: 'The ternary operator is an expression: it produces the value of one of two branches. A guard in its condition can narrow types just as it does in an if statement.',
    syntax: 'condition ? valueWhenTrue : valueWhenFalse;',
    code: `function greeting(name: string | null): string {
  const display = name === null ? 'Guest' : name.toUpperCase();
  return 'Hello, ' + display;
}
console.log(greeting('Ada'));
console.log(greeting(null));`,
    output: 'Hello, ADA\nHello, Guest',
    pitfall: 'Deeply nested ternaries are hard to read. Prefer if statements when branches perform several actions or need their own local variables.',
    details: 'The null branch supplies Guest. In the other branch, the equality check has ruled out null, so name is string and toUpperCase is safe. Both branches produce strings, making display infer as string. Only the selected branch evaluates at runtime.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator#description',
    keywords: ['ternary', 'conditional expression', 'narrowing', 'inference'],
    exercise: 'Return "Guest" for both null and an empty string while leaving other names uppercase.',
  },
])
