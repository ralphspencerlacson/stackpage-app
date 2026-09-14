import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-catch-unknown-errors',
    topic: 'Error Handling',
    title: 'Narrow caught values and always run cleanup',
    explanation: 'JavaScript can throw any value, so strict TypeScript treats a caught value as unknown. Check instanceof Error before reading message, and use finally for work that must run on either path.',
    context: 'Standalone main.ts with --strict --target ES2022 and Node.js. strict enables useUnknownInCatchVariables; the fixed inputs make both error messages deterministic.',
    code: `function run(throwText: boolean): void {
  try {
    if (throwText) throw 'Offline';
    throw new Error('Missing record');
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.log('Caught: ' + message);
  } finally {
    console.log('Cleanup');
  }
}

run(false);
run(true);`,
    output: 'Caught: Missing record\nCleanup\nCaught: Offline\nCleanup',
    pitfall: 'Reading error.message without narrowing is unsafe because thrown strings and other values need not have that property. Prefer throwing Error objects in your own code.',
    details: 'The string throw deliberately demonstrates an unusual but legal JavaScript case. finally runs after catch here; avoid returning from finally because it can override an earlier return or suppress an exception.',
    source: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-4.html#defaulting-to-the-unknown-type-in-catch-variables---useunknownincatchvariables',
  },
  {
    id: 'typescript-result-union-validation',
    topic: 'Error Handling',
    title: 'Return expected validation failures as data',
    explanation: 'A result union separates successful data from an expected failure message. Callers must check the success flag before accessing the corresponding field.',
    context: 'Standalone main.ts compiled with --strict --target ES2022 to CommonJS for Node.js. External-like input is accepted as unknown and checked at runtime, with no assertions.',
    code: `type CountResult =
  | { ok: true; value: number }
  | { ok: false; error: string };

function parseCount(input: unknown): CountResult {
  if (typeof input !== 'string' || !/^[0-9]+$/.test(input)) {
    return { ok: false, error: 'Use digits only' };
  }
  const value = Number(input);
  if (!Number.isSafeInteger(value)) {
    return { ok: false, error: 'Count is too large' };
  }
  return { ok: true, value };
}

for (const input of ['12', '12x', '9007199254740992', null]) {
  const result = parseCount(input);
  console.log(result.ok ? 'Count: ' + result.value : result.error);
}`,
    output: 'Count: 12\nUse digits only\nCount is too large\nUse digits only',
    pitfall: 'parseInt("12x") would accept the prefix 12. Validate the whole input and the numeric range when partial parsing or precision loss would be incorrect.',
    details: 'The grammar accepts only nonnegative decimal digits, including leading zeros, with no whitespace or signs. Number.isSafeInteger rejects values outside the exact integer range. The ok literal narrows the union without a cast.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions',
  },
]
