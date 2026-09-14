import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-hooks-reusable-state',
    topic: 'Custom Hooks',
    title: 'Extract reusable behavior without sharing state instances',
    explanation: 'A custom Hook is a function whose name starts with use and that can call other Hooks. Extract repeated stateful logic into it, then let components decide how to render the result. Each call gets independent state: Hooks share a recipe for behavior, not one shared storage location.',
    syntax: `function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  return [on, () => setOn(value => !value)];
}`,
    code: `import { useState } from 'react';

function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  function toggle() {
    setOn(value => !value);
  }
  return [on, toggle];
}

function PackingItem({ name }) {
  const [packed, toggle] = useToggle();
  return <li><button type="button" aria-pressed={packed} onClick={toggle}>{name}</button>
    <span> {packed ? 'Packed' : 'Not packed'}</span></li>;
}

export default function App() {
  return <main><h1>Day trip bag</h1><ul><PackingItem name="Water bottle" /><PackingItem name="Raincoat" /></ul></main>;
}`,
    context: 'Run /App.js. useToggle and PackingItem are both defined outside App, and every PackingItem calls the Hook unconditionally at its top level.',
    output: 'Initially Water bottle and Raincoat are both unpressed and show Not packed. Click Water bottle to mark only it Packed and pressed. Click Raincoat to pack it too. Clicking either again changes only that item back to Not packed.',
    details: 'Custom Hook names use the use prefix followed by a capital letter so tooling recognizes Hook rules. Call Hooks only at the top level of a React component or another Hook, never inside loops, conditions, event handlers, or ordinary utility functions. The initial argument initializes state on mount; changing that argument later does not reset existing state.',
    pitfall: 'Calling useToggle separately in two components will not synchronize them. Lift state to a shared parent or use context when the value itself must be shared. Do not call PackingItem as a regular function.',
    source: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
    keywords: ['custom Hook', 'use prefix', 'Rules of Hooks', 'independent state', 'reuse'],
    exercise: 'Add a Notebook item using PackingItem. Then allow PackingItem to pass an initialPacked prop into useToggle for its initial state.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; the custom Hook uses only useState and respects the standard Rules of Hooks.',
  }),
  content({
    id: 'react-hooks-debounced-value',
    topic: 'Custom Hooks',
    title: 'Package a debounced value with timeout cleanup',
    explanation: 'A debounced value waits for a quiet period before catching up with a changing input. A custom Hook can combine state and an Effect to schedule that update and cancel an obsolete timeout whenever the input changes again. The raw draft stays immediate while the delayed value drives an intentionally delayed preview.',
    syntax: `const delayed = useDebouncedValue(value, 600);
useEffect(() => {
  const id = setTimeout(() => setDelayed(value), delay);
  return () => clearTimeout(id);
}, [value, delay]);`,
    code: `import { useEffect, useState } from 'react';

function useDebouncedValue(value, delay) {
  const [delayed, setDelayed] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDelayed(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return delayed;
}

function LabelEditor() {
  const [text, setText] = useState('');
  const delayed = useDebouncedValue(text, 600);
  return <section aria-label="Jar label editor">
    <label htmlFor="jar-label">Jar label</label>
    <input id="jar-label" value={text} onChange={event => setText(event.target.value)} />
    <p>Draft: {text || '(empty)'}</p>
    <p role="status">Print preview: {delayed || '(empty)'}</p>
  </section>;
}

export default function App() {
  const [open, setOpen] = useState(true);
  return <main><h1>Pantry labels</h1>
    <button type="button" onClick={() => setOpen(value => !value)}>{open ? 'Close editor' : 'Open editor'}</button>
    {open && <LabelEditor />}
  </main>;
}`,
    context: 'Run /App.js and type several characters less than 600ms apart, then pause. This is a local delayed preview, not a network search. Browser scheduling may make the wait longer than 600ms.',
    output: 'Initially the editor is open with an empty input, Draft: (empty), and Print preview: (empty). Quickly type Rice: the draft follows each keystroke while the preview stays at its prior value. After about 600ms without another change, the preview reads Print preview: Rice. Closing the editor removes it and cancels any pending timeout. Reopening creates a fresh empty editor.',
    details: 'Both value and delay are dependencies because the scheduled callback uses them. Cleanup cancels the previous timeout before scheduling another and on unmount. Unlike a simple uppercase or filtered value, delayed intentionally represents an earlier value over time, so state plus a timer Effect is justified. All Hook calls occur before return and outside conditions.',
    pitfall: 'Without clearTimeout, older drafts can still update the preview after newer typing. Do not debounce the controlled input state itself, which would make editing lag; debounce only the value used for the delayed work.',
    source: 'https://react.dev/learn/synchronizing-with-effects#putting-it-all-together',
    keywords: ['custom Hook', 'debounce', 'timeout', 'cleanup', 'dependencies', 'delayed preview'],
    exercise: 'Add a controlled delay selector with 600ms and 1200ms choices, pass its numeric value to the Hook, and keep both dependencies.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8 in a browser. Timeout scheduling is approximate and cleanup is safe under development Strict Mode checks.',
  }),
]
