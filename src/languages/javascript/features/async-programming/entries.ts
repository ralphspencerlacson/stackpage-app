import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-await-sequential-work',
    topic: 'Async Programming',
    title: 'Await each step when order matters',
    explanation: 'An async function returns a promise. await pauses that function until a promise settles, letting a for...of loop complete one asynchronous operation before starting the next.',
    context: 'Run independently in a modern browser console or Node.js 22+. The in-memory save function simulates an asynchronous API; no network is used.',
    code: `async function save(name) {
  await Promise.resolve();
  console.log('saved ' + name);
}
async function main() {
  for (const name of ['Ada', 'Lin']) {
    await save(name);
  }
  console.log('All saved');
}
main().catch(error => console.error(error.message));`,
    output: 'saved Ada\nsaved Lin\nAll saved',
    pitfall: 'forEach does not await promises returned by async callbacks. Awaiting forEach itself does not wait for those operations either.',
    details: 'await suspends the current async function, not the whole JavaScript runtime. A rejected awaited promise throws at the await expression. Sequential loops suit dependent work or deliberate one-at-a-time access.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
  },
  {
    id: 'javascript-await-concurrent-work',
    topic: 'Async Programming',
    title: 'Start independent operations together',
    explanation: 'map can start an operation for each input, then Promise.all waits for all results. The result array follows input order rather than completion order.',
    context: 'Run independently in a modern browser console or Node.js 22+. Timers simulate independent requests without a network dependency.',
    code: `function load(name, delay) {
  return new Promise(resolve => {
    setTimeout(() => resolve(name.toUpperCase()), delay);
  });
}
async function main() {
  const jobs = [['slow', 20], ['fast', 0]];
  const results = await Promise.all(
    jobs.map(([name, delay]) => load(name, delay))
  );
  console.log(results.join(', '));
}
main().catch(error => console.error(error.message));`,
    output: 'SLOW, FAST',
    pitfall: 'Promise.all rejects when an input rejects but does not cancel the other operations. Starting thousands of operations at once may overwhelm a service.',
    details: 'Calling load starts the timer; Promise.all coordinates promises rather than starting them itself. This is concurrency, not guaranteed parallel JavaScript execution. Use allSettled when every success or failure must be collected.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all',
  },
]
