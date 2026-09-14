import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-async-return-values',
    topic: 'Async Programming',
    title: 'Await a typed asynchronous result',
    explanation: 'An async function always returns a Promise. await unwraps its fulfilled value so the next statement can use the resolved type instead of the promise object.',
    context: 'Standalone main.ts with --strict --target ES2022, compiled to CommonJS for Node.js. Uses an async main function rather than top-level await; no network or timers are needed.',
    code: `async function loadCount(): Promise<number> {
  return 3;
}

async function main(): Promise<void> {
  const count = await loadCount();
  console.log(count.toFixed(0));
  console.log('Finished');
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
});`,
    output: '3\nFinished',
    pitfall: 'Without await, loadCount() is Promise<number>, not number. Handle the promise returned by main so a rejection does not become unhandled.',
    details: 'Returning 3 from an async function fulfills a promise with 3. The explicit Promise<void> annotation describes a function whose asynchronous work completes without a useful return value.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#functions-which-return-promises',
  },
  {
    id: 'typescript-promise-all-tuples',
    topic: 'Async Programming',
    title: 'Await independent operations together',
    explanation: 'Promise.all waits for all supplied operations and returns results in input order. TypeScript preserves each position type when the promise list is provided as a tuple-like literal.',
    context: 'Standalone main.ts under --strict --target ES2022 with Node.js. The local async functions simulate independent data sources without external services.',
    code: `async function loadName(): Promise<string> {
  return 'Ada';
}

async function loadPoints(): Promise<number> {
  return 12;
}

async function main(): Promise<void> {
  const [name, points] = await Promise.all([loadName(), loadPoints()]);
  console.log(name.toUpperCase() + ': ' + points.toFixed(0));
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
});`,
    output: 'ADA: 12',
    pitfall: 'Promise.all rejects if any input rejects and does not cancel the other operations. Use it for independent work, not work that needs an earlier result.',
    details: 'Both functions are called before the combined await. The resolved positions are string and number respectively, regardless of completion order; their Promise wrappers are unwrapped by the type system.',
    source: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-5.html#the-awaited-type-and-promise-improvements',
  },
]
