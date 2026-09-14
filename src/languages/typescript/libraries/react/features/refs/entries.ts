import { defineEntries } from '../../content'

export const entries = defineEntries('Refs', [
  {
    id: 'typescript-react-refs-focus',
    title: 'Focus an input through a nullable DOM ref',
    explanation: 'A ref can hold a DOM node after React commits it. useRef<HTMLInputElement>(null) models the period before attachment and after removal, when no node is available.',
    code: `import { useRef } from 'react';

export default function App() {
  const inputRef = useRef<HTMLInputElement>(null);
  return <main>
    <label htmlFor="search">Search books</label>
    <input id="search" ref={inputRef} />
    <button onClick={() => inputRef.current?.focus()}>Focus search</button>
  </main>;
}`,
    output: 'Initial UI: empty Search books input and Focus search button. Click the button to move keyboard focus to the input; subsequent typing appears there.',
    details: 'React assigns the input node to current after mounting. Optional chaining handles null safely. This imperative operation belongs in the click handler, not in render, and does not need an Effect.',
    pitfall: 'Do not assert inputRef.current is non-null or read it during initial rendering. Use React state, not manual DOM edits through a ref, to control visible content.',
    source: 'https://react.dev/learn/manipulating-the-dom-with-refs',
    syntax: `const inputRef = useRef<HTMLInputElement>(null);
<input ref={inputRef} />
inputRef.current?.focus();`,
    keywords: ['useRef', 'HTMLInputElement', 'focus', 'nullable ref'],
    exercise: 'Select the input text after focusing it, using another optional-chained DOM method.',
  },
  {
    id: 'typescript-react-refs-mutable-memory',
    title: 'Keep non-rendering memory in a ref',
    explanation: 'A ref preserves a mutable value between renders, but assigning current does not request a render. Use it for internal bookkeeping and state for values the user should see update.',
    code: `import { useRef, useState } from 'react';

export default function App() {
  const pending = useRef(0);
  const [saved, setSaved] = useState(0);
  function record() {
    pending.current += 1;
  }
  function publish() {
    setSaved(pending.current);
  }
  return <main>
    <button onClick={record}>Record visit</button>
    <button onClick={publish}>Publish count</button>
    <p>Published visits: {saved}</p>
  </main>;
}`,
    output: 'Initial UI: Record visit, Publish count, and "Published visits: 0". Record three visits: the display stays 0. Publish count changes the display to 3.',
    details: 'useRef(0) infers a numeric current value. Both reads and writes occur in event handlers; JSX reads only saved state. Publishing copies the current bookkeeping value into state to request a visible update.',
    pitfall: 'Rendering pending.current directly would produce stale UI because changing a ref does not trigger rendering. Do not use refs to hide ordinary UI state from React.',
    source: 'https://react.dev/learn/referencing-values-with-refs',
    syntax: `const pending = useRef(0);
pending.current += 1;`,
    keywords: ['mutable ref', 'rendering', 'event handler', 'state versus ref'],
    exercise: 'Add a Clear button that clears both the pending ref and published state.',
  },
])
