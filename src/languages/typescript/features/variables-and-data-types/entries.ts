import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-inference-and-annotations',
    topic: 'Variables and Data Types',
    title: 'Infer simple values and annotate unions',
    explanation: 'Initial values usually give TypeScript enough information to infer a type. Add an annotation when a variable must accept more than its initial value suggests.',
    context: 'Open https://www.typescriptlang.org/play, enable strict in TS Config, paste this example on its own, and click Run.',
    code: `let age = 18; // TypeScript infers number.
age = 19;

// The name can be text or null (not set yet).
let firstName: string | null = null;
console.log(firstName);
firstName = 'Ada';

console.log(firstName);
console.log(age);`,
    output: 'null\nAda\n19',
    pitfall: 'Use primitive string, number, and boolean types, not the boxed String, Number, or Boolean object types.',
    details: '1. age starts at 18, so TypeScript infers number without an annotation. Assigning 19 is allowed; assigning text would be a type error. 2. The | in string | null means either type is allowed. The first log prints null. 3. Assigning Ada changes firstName to text, so the next two logs print Ada and 19. Use let for variables you reassign and const for ones you do not.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-annotations-on-variables',
  },
  {
    id: 'typescript-null-and-undefined',
    topic: 'Variables and Data Types',
    title: 'Handle missing values explicitly',
    explanation: 'Under strictNullChecks, a possibly missing value must be checked before using string methods. A nullish check can handle both null and undefined without rejecting an empty string.',
    context: 'Open https://www.typescriptlang.org/play, enable strict in TS Config (which includes strictNullChecks), paste this example on its own, and click Run.',
    code: `function displayName(name: string | null | undefined): string {
  if (name === null || name === undefined) {
    return 'Hello, Guest!';
  }
  // Here name is a string, so string methods are safe.
  return 'Hello, ' + name.trim() + '!';
}

console.log(displayName(null));
console.log(displayName(undefined));
console.log(displayName(' Ada '));
console.log(displayName(''));`,
    output: 'Hello, Guest!\nHello, Guest!\nHello, Ada!\nHello, !',
    pitfall: 'A non-null assertion such as name! suppresses a check but does not make a missing value safe at runtime.',
    details: '1. The if checks for null or undefined; either missing value returns Hello, Guest! immediately. 2. Otherwise, name is a string and trim() removes spaces from its ends. The input with spaces around Ada produces Hello, Ada!. 3. An empty string is not missing, so it produces Hello, ! rather than using Guest.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#null-and-undefined',
  },
]
