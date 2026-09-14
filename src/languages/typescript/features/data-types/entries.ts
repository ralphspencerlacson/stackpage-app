import { defineEntries } from '../../content'

export const entries = defineEntries('Data Types', [
  {
    id: 'typescript-data-types-primitives',
    title: 'Recognize primitive values and runtime typeof',
    explanation: 'TypeScript checks JavaScript primitives such as string, number, boolean, bigint, and symbol. JavaScript typeof reports a runtime category; it does not reveal interfaces or other erased TypeScript types.',
    syntax: `const value: PrimitiveType = literal;
typeof value;`,
    code: `const label: string = 'book';
const price: number = 12.5;
const available: boolean = true;
const large: bigint = 10n;
const key: symbol = Symbol('key');
console.log(typeof label, typeof price, typeof available);
console.log(typeof large, typeof key);
console.log(typeof null);`,
    output: 'string number boolean\nbigint symbol\nobject',
    pitfall: 'typeof null is "object", a JavaScript historical quirk. number includes fractions and NaN; it does not guarantee an integer or a valid measurement.',
    details: 'The first two lines classify five primitive values without printing implementation-dependent symbol descriptions. null is a separate primitive even though typeof reports object. bigint literals require a modern target and cannot be mixed with number operands without an explicit conversion.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#less-common-primitives',
    keywords: ['primitives', 'typeof', 'bigint', 'symbol', 'null'],
    exercise: 'Print typeof undefined and typeof NaN. Explain why the second result does not prove a usable numeric value.',
  },
  {
    id: 'typescript-data-types-nullable-unions',
    title: 'Model alternative and missing values with unions',
    explanation: 'A union accepts any one of its member types. Under strictNullChecks, null and undefined must be included explicitly when a value may be missing.',
    syntax: `let value: string | number;
let optional: string | null | undefined;`,
    code: `function describe(value: string | number): string {
  return typeof value === 'number' ? value.toFixed(1) : value.toUpperCase();
}
function displayName(value: string | null | undefined): string {
  return value ?? 'Guest';
}
console.log(describe(3));
console.log(describe('hi'));
console.log(displayName(null));
console.log(displayName(undefined));`,
    output: '3.0\nHI\nGuest\nGuest',
    pitfall: 'A union is not permission to call every member method. Narrow before using number-only or string-only operations; do not silence missing-value errors with !.',
    details: 'typeof selects the numeric branch for 3 and the string branch for hi. The return values are both strings. The nullish fallback replaces only null or undefined, not an empty string. null and undefined still exist as real values at runtime; the union notation does not.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types',
    keywords: ['union', 'null', 'undefined', 'strictNullChecks'],
    exercise: 'Call displayName with an empty string and explain why Guest is not returned.',
  },
  {
    id: 'typescript-data-types-unknown-any',
    title: 'Prefer unknown at an untrusted boundary',
    explanation: 'unknown accepts any value but requires a check before using it as a specific type. any opts out of most checking and can let incorrect assumptions spread through a program.',
    syntax: `const input: unknown = externalValue;
if (typeof input === "string") {
  ...
}`,
    code: `const input: unknown = JSON.parse('"hello"');
if (typeof input === 'string') {
  console.log(input.toUpperCase());
}
const unchecked: any = 42;
const claimedText: string = unchecked;
console.log(typeof claimedText);`,
    output: 'HELLO\nnumber',
    pitfall: 'The claimedText annotation does not turn 42 into a string. Calling a string method on it would fail at runtime, even though any made the assignment compile.',
    details: 'JSON.parse returns dynamically shaped data. Storing its result as unknown forces a typeof check before toUpperCase is available. In contrast, any permits assigning a number to a string-typed binding. The final typeof exposes the actual runtime value and demonstrates that types provide no runtime enforcement.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown',
    keywords: ['unknown', 'any', 'JSON.parse', 'validation', 'runtime'],
    exercise: 'Change the JSON text to "42" and add an else branch for non-string input without using an assertion.',
  },
  {
    id: 'typescript-data-types-void-never',
    title: 'Distinguish void from never',
    explanation: 'void describes a function result that is not meant to be used. never describes a path that cannot finish normally, such as a function that always throws.',
    syntax: `function report(): void {
  ...
}
function fail(): never {
  throw new Error(...);
}`,
    code: `function report(message: string): void {
  console.log(message);
}
function fail(message: string): never {
  throw new Error(message);
}
const result = report('ready');
console.log(result === undefined);
try {
  fail('stopped');
} catch (error: unknown) {
  console.log(error instanceof Error ? error.message : 'unknown error');
}`,
    output: 'ready\ntrue\nstopped',
    pitfall: 'never is not another spelling for an undefined return. fail has no normal return at all. A void callback contract can also accept a function whose returned value is ignored.',
    details: 'report falls off the end and therefore produces undefined in this concrete implementation. fail throws, so execution jumps to catch instead of continuing normally. The catch value is unknown and is narrowed with instanceof before its message is read. The example catches its own error, keeping it independently runnable.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#never',
    keywords: ['void', 'never', 'throw', 'unknown', 'return'],
    exercise: 'Add a second report call after the try/catch to show that catching the error lets execution continue.',
  },
  {
    id: 'typescript-data-types-erased-assertions',
    title: 'Understand type erasure and assertions',
    explanation: 'Type aliases, annotations, and as assertions are removed during compilation. An assertion tells the checker what to assume; it neither validates the value nor converts it.',
    syntax: `type Name = Shape;
const value = input as Name;`,
    code: `type Profile = { name: string };
const raw: unknown = { name: 123 };
const assumed = raw as Profile;
console.log(typeof assumed.name);
if (typeof raw === 'object' && raw !== null && 'name' in raw) {
  console.log(typeof raw.name === 'string' ? raw.name : 'invalid name');
}`,
    output: 'number\ninvalid name',
    pitfall: 'as Profile is not validation. It allows unsafe property assumptions; an unchecked assumed.name.toUpperCase() would crash here. Validate external data instead.',
    details: 'The assertion makes the checker treat assumed.name as string, but the stored property remains the number 123. The second branch checks that raw is a non-null object with a name property, then checks the property value itself. Only these executable conditions enforce anything at runtime.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions',
    keywords: ['type erasure', 'assertion', 'as', 'validation', 'type alias'],
    exercise: 'Replace 123 with "Ada" and observe how actual validation changes the second output without changing the asserted type.',
  },
])
