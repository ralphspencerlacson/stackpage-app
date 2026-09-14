import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-conditional-branches',
    topic: 'Conditional Rendering',
    title: 'Choose between UI branches with a ternary',
    explanation: 'React uses ordinary JavaScript conditions to choose what to render. A ternary expression selects one of two values inside JSX. Use it for short alternatives, such as a status message or button label, while keeping the surrounding layout shared.',
    syntax: '{isReady ? <p>Ready</p> : <p>Waiting</p>}',
    code: `import { useState } from 'react';

export default function App() {
  const [checkedIn, setCheckedIn] = useState(false);
  return (
    <main>
      <h1>Workshop arrival</h1>
      <div role="status">
        {checkedIn ? <p>You are checked in. Pick up a name badge.</p> : <p>Please check in at the desk.</p>}
      </div>
      <button type="button" onClick={() => setCheckedIn(value => !value)}>
        {checkedIn ? 'Undo check-in' : 'Check in'}
      </button>
    </main>
  );
}`,
    context: 'Run /App.js. This local check-in demonstration uses one boolean to choose both the paragraph and the action label.',
    output: 'Initially Please check in at the desk. and Check in appear. Clicking Check in replaces the paragraph with You are checked in. Pick up a name badge. and the button with Undo check-in. Clicking again restores the initial UI.',
    details: 'Only the selected branch is rendered. The state variable is the source of truth for both pieces of UI, avoiding separate labels that could drift out of sync. For larger branches, use an if statement before return or extract a component defined outside App.',
    pitfall: 'Deeply nested ternaries become hard to read. Also, conditionally removing a stateful component unmounts it and discards its local state; hiding with CSS is different.',
    source: 'https://react.dev/learn/conditional-rendering#conditional-ternary-operator--',
    keywords: ['conditional', 'ternary', 'branches', 'boolean', 'unmount'],
    exercise: 'Add a small welcome heading that appears only in the checked-in branch.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; ternaries are standard JavaScript expressions in JSX.',
  }),
  content({
    id: 'react-conditional-optional-content',
    topic: 'Conditional Rendering',
    title: 'Render optional content with booleans and null',
    explanation: 'Use condition && element when content should appear only when a condition is true. A component can return null to produce no UI at all. Convert numeric checks to explicit booleans so a zero count does not accidentally appear as text.',
    syntax: `{count > 0 && <p>Items available</p>}
if (!visible) return null;`,
    code: `import { useState } from 'react';

function PickupNote({ count }) {
  if (count === 0) return null;
  return <p>Your books are waiting at the front desk.</p>;
}

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <h1>Library holds</h1>
      <p aria-live="polite">Ready books: {count}</p>
      {count > 0 && <h2>Pickup available</h2>}
      <PickupNote count={count} />
      <button type="button" onClick={() => setCount(value => value + 1)}>Mark a book ready</button>
      <button type="button" disabled={count === 0} onClick={() => setCount(0)}>Collect all books</button>
    </main>
  );
}`,
    context: 'Run /App.js and compare the zero and positive-count states. PickupNote is declared outside App and returns null when there is nothing to collect.',
    output: 'Initially Ready books: 0 appears without a pickup heading or note, and Collect all books is disabled. Mark a book ready shows 1, Pickup available, and the front-desk note, and enables collection. Further clicks increase the count. Collect all books resets to the initial UI.',
    details: 'React leaves false, null, and undefined out of the rendered output, but renders numbers including zero. The expression count > 0 always produces a boolean. Returning null controls output, not hook order: a component with hooks must still call its hooks before a conditional early return.',
    pitfall: 'Writing count && <h2>Pickup available</h2> produces a stray 0 when count is zero. Do not put hooks only in the positive-count branch.',
    source: 'https://react.dev/learn/conditional-rendering#logical-and-operator-',
    keywords: ['logical AND', 'null', 'optional UI', 'zero', 'early return'],
    exercise: 'Show a No books ready paragraph only when count is zero, using an explicit equality check.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; null and boolean children are omitted from the UI.',
  }),
]
