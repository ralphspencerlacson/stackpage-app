import { defineEntries } from '../../content'

export const entries = defineEntries('Conditional Rendering', [
  {
    id: 'typescript-react-conditional-rendering-branches',
    title: 'Choose between two UI branches',
    explanation: 'Conditional rendering is ordinary JavaScript choosing which JSX to return. A ternary is useful for two short alternatives inside a larger tree.',
    code: `import { useState } from 'react';

export default function App() {
  const [packed, setPacked] = useState(false);
  return <main>
    <button onClick={() => setPacked(value => !value)}>{packed ? 'Unpack' : 'Pack bag'}</button>
    {packed ? <p>Ready to leave.</p> : <p>Please pack your bag.</p>}
  </main>;
}`,
    output: 'Initial UI: "Pack bag" and "Please pack your bag." Click to see "Unpack" and "Ready to leave." Click again to restore the initial branch.',
    details: 'Both the button label and paragraph are calculated from one boolean during rendering. There is no need to store a second message state or synchronize it with an Effect.',
    pitfall: 'Do not call Hooks only inside one branch. Hooks must run in the same order on every render, before any conditional return.',
    source: 'https://react.dev/learn/conditional-rendering',
    syntax: '{condition ? <Ready /> : <Waiting />}',
    keywords: ['conditional rendering', 'ternary', 'boolean state', 'derived UI'],
    exercise: 'Add a heading whose text changes between Packing and Ready using the same boolean.',
  },
  {
    id: 'typescript-react-conditional-rendering-null',
    title: 'Hide output with null and boolean guards',
    explanation: 'A component can return null to render nothing. For optional JSX, a boolean left operand of && avoids accidentally rendering a numeric zero.',
    code: `import { useState } from 'react';

function Notice({ count }: { count: number }) {
  if (count === 0) return null;
  return <p>You have {count} unread notes.</p>;
}

export default function App() {
  const [count, setCount] = useState(0);
  return <main>
    <button onClick={() => setCount(value => value + 1)}>Add note</button>
    <Notice count={count} />
    {count > 0 && <button onClick={() => setCount(0)}>Mark all read</button>}
  </main>;
}`,
    output: 'Initial UI: only Add note. Click once to reveal "You have 1 unread notes." and Mark all read. Mark all read hides both again without displaying a stray 0.',
    details: 'Notice stays in the component tree even when its output is null. The separately guarded button is included only when count > 0 evaluates to true; false is not rendered as text.',
    pitfall: 'count && <button>...</button> evaluates to 0 when count is zero, and React renders that number. Compare count explicitly.',
    source: 'https://react.dev/learn/conditional-rendering#logical-and-operator-',
    syntax: `if (count === 0) return null;
{count > 0 && <p>...</p>}`,
    keywords: ['null', 'logical AND', 'boolean guard', 'optional UI'],
    exercise: 'Use a ternary inside Notice to display note for one and notes for other counts.',
  },
])
