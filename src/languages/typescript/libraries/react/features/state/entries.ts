import { defineEntries } from '../../content'

export const entries = defineEntries('State', [
  {
    id: 'typescript-react-state-updaters',
    title: 'Queue updates from the previous state',
    explanation: 'useState infers number from an initial 0. A setter queues a future render; an updater function receives the latest queued value when the next value depends on it.',
    code: `import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  function addThree() {
    setCount(value => value + 1);
    setCount(value => value + 1);
    setCount(value => value + 1);
  }
  return <button onClick={addThree}>Add three: {count}</button>;
}`,
    output: 'Initial UI: "Add three: 0". One click displays "Add three: 3"; a second displays "Add three: 6".',
    details: 'Each render sees a snapshot of state. React batches these updates, but passes the result of each updater into the next. Updaters should be pure because development Strict Mode may call them twice to detect mistakes.',
    pitfall: 'Three calls to setCount(count + 1) all read the same snapshot and request the same replacement, so they add only one.',
    source: 'https://react.dev/learn/queueing-a-series-of-state-updates',
    syntax: `const [count, setCount] = useState(0);
setCount(previous => previous + 1);`,
    keywords: ['useState', 'inference', 'snapshot', 'functional updater', 'batching'],
    exercise: 'Add a Reset button that replaces the current count with 0.',
  },
  {
    id: 'typescript-react-state-nullable',
    title: 'Model an optional selection with a union',
    explanation: 'When the initial value is null but later values are objects, supply a generic union to useState. Narrow the union before reading object properties.',
    code: `import { useState } from 'react';

type Book = { title: string; finished: boolean };

export default function App() {
  const [book, setBook] = useState<Book | null>(null);
  return <main>
    <button onClick={() => setBook({ title: 'Garden Notes', finished: false })}>Select book</button>
    <button disabled={book === null} onClick={() => setBook(current =>
      current === null ? null : { ...current, finished: true }
    )}>Mark finished</button>
    <button onClick={() => setBook(null)}>Clear</button>
    <p>{book === null ? 'No book selected' : book.title + (book.finished ? ' (finished)' : ' (reading)')}</p>
  </main>;
}`,
    output: 'Initial UI: "No book selected"; Mark finished is disabled. Select book shows "Garden Notes (reading)"; Mark finished changes it to "Garden Notes (finished)"; Clear removes the selection.',
    details: 'useState(null) alone would infer only null. Book | null represents both valid states. The updater narrows current and returns a new object with spread instead of mutating the old state.',
    pitfall: 'Do not use a non-null assertion to read the book or assign book.finished directly. Handle absence explicitly and replace objects through the setter.',
    source: 'https://react.dev/learn/typescript#typing-usestate',
    syntax: 'const [book, setBook] = useState<Book | null>(null);',
    keywords: ['nullable state', 'union', 'generic', 'immutable update', 'narrowing'],
    exercise: 'Add a Mark reading button that preserves the title and sets finished to false.',
  },
])
