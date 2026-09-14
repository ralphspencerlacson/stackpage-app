import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-compile-first-program',
    topic: 'Getting Started',
    title: 'Compile and run a typed program',
    explanation: 'TypeScript checks the types in your code and compiles it into JavaScript. Start with one text value and print a greeting.',
    context: 'Open https://www.typescriptlang.org/play, enable strict in TS Config, and paste this example on its own. View the JavaScript output, then click Run to see the console output.',
    code: `// string means this variable holds text.
const firstName: string = 'Ada';

console.log('Hello, ' + firstName + '!');`,
    output: 'Hello, Ada!',
    pitfall: 'Changing the value to 42 causes a type error because 42 is a number, not text. Fix type errors before clicking Run; running code is not the same as checking its types.',
    details: '1. firstName stores the text Ada. 2. The + operators join the greeting, name, and exclamation mark. 3. console.log prints Hello, Ada!. In the JavaScript panel, notice that : string is gone: compilation removes type annotations but keeps the instructions that run. The Playground uses the TypeScript compiler for this step; a local project can use tsc and run the resulting JavaScript with Node.js.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html#tsc-the-typescript-compiler',
  },
  {
    id: 'typescript-types-are-erased',
    topic: 'Getting Started',
    title: 'Separate types from runtime values',
    explanation: 'A type alias is a name for a type. It helps TypeScript check your code, but it does not exist when the JavaScript runs.',
    context: 'Open https://www.typescriptlang.org/play, enable strict in TS Config, and paste this example on its own. Compare the JavaScript output with the TypeScript, then click Run.',
    code: `type Age = number;

const age: Age = 18;
console.log(age);
// typeof checks the value at runtime, not the alias.
console.log(typeof age);`,
    output: '18\nnumber',
    pitfall: 'A type annotation does not validate JSON or stop untyped callers from providing an incorrect value. Validate external data at runtime.',
    details: '1. Age is another name for number. 2. age stores the number 18. 3. The first log prints 18; the second prints number, not Age. In the JavaScript panel, both type Age = number and : Age disappear. You cannot log Age itself because it is a type, not a value.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html#erased-types',
  },
]
