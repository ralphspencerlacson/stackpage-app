import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-throw-validation-error',
    topic: 'Error Handling',
    title: 'Reject invalid function input explicitly',
    explanation: 'Throw an Error object when a function cannot meet its contract. A caller can catch the failure and report a useful message rather than continuing with an invalid result.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `function divide(total, count) {
  if (!Number.isFinite(count) || count <= 0) {
    throw new RangeError('count must be positive and finite');
  }
  if (!Number.isFinite(total)) {
    throw new TypeError('total must be finite');
  }
  return total / count;
}
try {
  console.log(divide(12, 0));
} catch (error) {
  if (!(error instanceof RangeError)) throw error;
  console.log(error.name + ': ' + error.message);
}`,
    output: 'RangeError: count must be positive and finite',
    pitfall: 'Division by zero normally produces Infinity or NaN rather than throwing. Validation is necessary when that result violates your contract.',
    details: 'Throwing stops normal execution and searches for a catch handler. Error objects provide a name, message, and commonly a stack trace. Handle expected failures and rethrow unexpected ones instead of silently hiding bugs.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw',
  },
  {
    id: 'javascript-try-catch-finally',
    topic: 'Error Handling',
    title: 'Recover from malformed JSON and always finish',
    explanation: 'try runs work that may throw, catch handles a failure, and finally runs afterward whether that work succeeds or fails.',
    context: 'Run independently in a modern browser console or Node.js 22+. The JSON is deliberately malformed.',
    code: `try {
  const data = JSON.parse('{ broken }');
  console.log(data.name);
} catch (error) {
  if (!(error instanceof SyntaxError)) throw error;
  console.log('Invalid JSON');
} finally {
  console.log('Parse attempt finished');
}`,
    output: 'Invalid JSON\nParse attempt finished',
    pitfall: 'A return or throw inside finally can override an earlier return or error. A synchronous try block also cannot catch a later unawaited promise rejection.',
    details: 'This example prints a stable message instead of engine-specific parser error text. Successfully parsed JSON still needs shape validation before use; syntactic validity does not guarantee that required properties exist.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch',
  },
]
