import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-promise-chain',
    topic: 'Promises',
    title: 'Transform a future value in a chain',
    explanation: 'then returns a new promise whose result comes from the handler. Promise handlers run after the current synchronous code, even when the original promise is already fulfilled.',
    context: 'Run independently in a modern browser console or Node.js 22+. Wait for the promise callbacks to finish.',
    code: `console.log('start');
Promise.resolve(3)
  .then(value => value * 2)
  .then(value => console.log('result: ' + value))
  .catch(error => console.error(error.message));
console.log('end');`,
    output: 'start\nend\nresult: 6',
    pitfall: 'A block-bodied then handler must return the value or promise needed by the next step. Otherwise the next handler receives undefined.',
    details: 'A promise is pending, fulfilled, or rejected. Returning a promise makes the next step wait for it; throwing rejects the next promise. Handlers are queued as microtasks rather than executed inline.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then',
  },
  {
    id: 'javascript-promise-recovery',
    topic: 'Promises',
    title: 'Recover a rejected promise with a fallback',
    explanation: 'catch can turn a rejection into a fulfilled fallback value. finally is useful for completion work without normally replacing the result.',
    context: 'Run independently in a modern browser console or Node.js 22+. The rejection is intentional and handled.',
    code: `Promise.reject(new Error('Offline'))
  .catch(error => {
    console.log(error.message);
    return 'cached guide';
  })
  .finally(() => console.log('Attempt finished'))
  .then(value => console.log(value))
  .catch(error => console.error('Unexpected: ' + error.message));`,
    output: 'Offline\nAttempt finished\ncached guide',
    pitfall: 'A catch handler that returns normally marks the failure as recovered. Rethrow when later code must still see a rejection.',
    details: 'finally receives no result argument. A normal return from it preserves the prior outcome, but a throw or returned rejected promise replaces that outcome with a rejection. Always observe the final chain when handlers can fail.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch',
  },
]
