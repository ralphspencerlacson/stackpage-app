import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-block-scope',
    topic: 'Scope and Closures',
    title: 'Distinguish shadowing from reassignment',
    explanation: 'A let or const declared inside a block belongs to that block. An inner declaration with the same name shadows the outer binding rather than changing it.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `const label = 'outside';
{
  const label = 'inside';
  console.log(label);
}
console.log(label);`,
    output: 'inside\noutside',
    pitfall: 'Reading a let or const binding before its declaration executes throws ReferenceError, even if an outer binding has the same name.',
    details: 'This pre-initialization region is the temporal dead zone. var is function-scoped rather than block-scoped, so replacing const with var is not an equivalent change. Prefer distinct names when shadowing would obscure intent.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let',
  },
  {
    id: 'javascript-closure-counter',
    topic: 'Scope and Closures',
    title: 'Keep private state in a closure',
    explanation: 'A returned function retains access to the lexical bindings where it was created. Each call to the factory creates independent state.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `function createCounter() {
  let count = 0;
  return function increment() {
    count += 1;
    return count;
  };
}
const first = createCounter();
const second = createCounter();
console.log(first());
console.log(first());
console.log(second());`,
    output: '1\n2\n1',
    pitfall: 'A closure retains bindings, not a frozen snapshot of their initial values. Sharing one returned function means sharing its counter.',
    details: 'The outer call has finished, but count remains reachable through increment. Closures are useful for callbacks and small stateful APIs; retained references can also keep large objects alive longer than expected.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures',
  },
]
