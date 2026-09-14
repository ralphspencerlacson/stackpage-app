import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-sharing-lift-state',
    topic: 'Sharing State',
    title: 'Lift a shared value to the closest common parent',
    explanation: 'When two controls must stay in sync, move their shared state to their closest common parent. Pass the current value and a change callback down to each child. This creates one source of truth rather than two independent states that need synchronization.',
    syntax: `const [value, setValue] = useState("");
<Editor value={value} onChange={setValue} />`,
    code: `import { useState } from 'react';

function DestinationField({ id, label, destination, onDestinationChange }) {
  return <p><label htmlFor={id}>{label}</label>
    <input id={id} value={destination} onChange={event => onDestinationChange(event.target.value)} />
  </p>;
}

export default function App() {
  const [destination, setDestination] = useState('Brighton');
  return (
    <main>
      <h1>Trip planner</h1>
      <DestinationField id="outbound" label="Outbound destination" destination={destination} onDestinationChange={setDestination} />
      <DestinationField id="summary" label="Summary destination" destination={destination} onDestinationChange={setDestination} />
      <p>Plan a trip to {destination || 'somewhere new'}.</p>
    </main>
  );
}`,
    context: 'Run /App.js. The two child instances have unique label IDs but share the same value and setter supplied by App.',
    output: 'Initially both inputs contain Brighton and the paragraph reads Plan a trip to Brighton. Replace either input with Bath: both inputs now contain Bath and the paragraph reads Plan a trip to Bath. Clear either input and both become empty while the paragraph reads Plan a trip to somewhere new.',
    details: 'DestinationField has no local copy of destination. Its event handler reports the new string upward; App updates once and renders both children from the same state. The summary sentence is derived during rendering rather than synchronized with an Effect.',
    pitfall: 'Initializing child state from destination only copies the first prop value and creates competing sources of truth. Do not add Effects to keep the two inputs synchronized when one shared state value solves the problem.',
    source: 'https://react.dev/learn/sharing-state-between-components',
    keywords: ['lifting state', 'single source of truth', 'controlled component', 'callbacks', 'siblings'],
    exercise: 'Add a Reset destination button in App that restores Brighton and verify both fields update together.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; state is shared through ordinary props without a global store.',
  }),
  content({
    id: 'react-sharing-context',
    topic: 'Sharing State',
    title: 'Read shared state through a context provider',
    explanation: 'Context lets a parent make a value available to descendants without passing it through every intermediate component. Create the context outside components, provide the current value above its consumers, and call useContext at the top level of each consuming component.',
    syntax: `const ThemeContext = createContext(null);
<ThemeContext value={value}>
  <Page />
</ThemeContext>
const value = useContext(ThemeContext);`,
    code: `import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

function ThemeButton() {
  const { dark, setDark } = useContext(ThemeContext);
  return <button type="button" aria-pressed={dark} onClick={() => setDark(value => !value)}>Dark reading mode</button>;
}

function ReadingCard() {
  const { dark } = useContext(ThemeContext);
  return <article style={{ background: dark ? '#222' : '#fff', color: dark ? '#fff' : '#222', padding: 16 }}>
    <h2>Evening chapter</h2><p role="status">Mode: {dark ? 'dark' : 'light'}</p>
  </article>;
}

function ReadingRoom() {
  return <section aria-label="Reading room"><ThemeButton /><ReadingCard /></section>;
}

export default function App() {
  const [dark, setDark] = useState(false);
  return <ThemeContext value={{ dark, setDark }}><main><h1>Book nook</h1><ReadingRoom /></main></ThemeContext>;
}`,
    context: 'Run /App.js. ReadingRoom passes no theme props; its descendants read the nearest ThemeContext provider established by App.',
    output: 'Initially Evening chapter appears on a white card with dark text, Mode: light, and an unpressed Dark reading mode button. Click the button to make it pressed and show a dark card with white text and Mode: dark. Click again to restore light mode.',
    details: 'The state still lives in App; context only transports its value and update function. Consumers rerender when the provided value changes. React 19 permits <ThemeContext value={...}> directly. The null default is a fallback, not state; this example always renders consumers under the provider.',
    pitfall: 'A provider must be above the component calling useContext; a provider returned by that same component cannot affect its earlier useContext call. Avoid context for every local value when ordinary props or children composition are clearer.',
    source: 'https://react.dev/learn/passing-data-deeply-with-context',
    keywords: ['context', 'createContext', 'useContext', 'provider', 'prop drilling', 'shared state'],
    exercise: 'Add another ReadingCard inside ReadingRoom and verify both cards change together without new theme props.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; the direct context provider syntax requires React 19 or later.',
  }),
]
