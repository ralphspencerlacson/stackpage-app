import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-state-functional-updaters',
    topic: 'State',
    title: 'Queue updates based on the previous state',
    explanation: 'useState returns the current render snapshot and a setter that requests another render. A setter does not immediately change the variable in the running handler. When the next value depends on the previous value, pass an updater function so queued changes build on one another.',
    syntax: `const [count, setCount] = useState(0);
setCount(previous => previous + 1);`,
    code: `import { useState } from 'react';

export default function App() {
  const [laps, setLaps] = useState(0);
  function addThreeLaps() {
    setLaps(previous => previous + 1);
    setLaps(previous => previous + 1);
    setLaps(previous => previous + 1);
  }
  return (
    <main>
      <h1>Walking log</h1>
      <p aria-live="polite">Laps: {laps}</p>
      <button type="button" onClick={() => setLaps(previous => previous + 1)}>Add one lap</button>
      <button type="button" onClick={addThreeLaps}>Add three laps</button>
      <button type="button" onClick={() => setLaps(0)}>Reset</button>
    </main>
  );
}`,
    context: 'Run /App.js and start by clicking Add three laps. Three small queued updates deliberately demonstrate how React processes updater functions.',
    output: 'Initially Laps: 0 is visible. Add three laps changes it directly to Laps: 3. Add one lap then shows Laps: 4. Reset restores Laps: 0. Every later Add three laps increases the current value by three.',
    details: 'React batches updates during a handler. Each queued updater receives the result of the preceding update, so 0 becomes 1, then 2, then 3 before the displayed result. Updaters must be pure: return the next value without logging purchases, sending requests, or mutating other data.',
    pitfall: 'Three calls to setLaps(laps + 1) in one handler all read the same snapshot and request the same replacement, producing only +1. Development Strict Mode may call pure updaters twice to detect mistakes.',
    source: 'https://react.dev/learn/queueing-a-series-of-state-updates',
    keywords: ['useState', 'snapshot', 'batching', 'functional updater', 'queue'],
    exercise: 'Add an Add five laps button using one functional update that adds five.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; the pure updaters are safe with development Strict Mode checks.',
  }),
  content({
    id: 'react-state-immutable-objects',
    topic: 'State',
    title: 'Replace nested objects without losing other fields',
    explanation: 'Treat objects stored in state as read-only. To change a nested field, create a new outer object and new objects along the path to that field. Spread copies existing properties so an update can preserve unrelated information.',
    syntax: `setProfile(previous => ({
  ...previous,
  address: {
    ...previous.address,
    city: nextCity
  }
}));`,
    code: `import { useState } from 'react';

export default function App() {
  const [profile, setProfile] = useState({
    name: 'Nora', address: { city: 'Leeds', country: 'UK' }
  });
  function moveTo(city) {
    setProfile(previous => ({
      ...previous,
      address: { ...previous.address, city }
    }));
  }
  return (
    <main>
      <h1>Delivery profile</h1>
      <p aria-live="polite">{profile.name}: {profile.address.city}, {profile.address.country}</p>
      <button type="button" onClick={() => moveTo('York')}>Move to York</button>
      <button type="button" onClick={() => moveTo('Leeds')}>Move to Leeds</button>
    </main>
  );
}`,
    context: 'Run /App.js to update one nested property while keeping the name and country intact. Both choices work repeatedly.',
    output: 'Initially Nora: Leeds, UK is shown. Move to York changes the paragraph to Nora: York, UK. Move to Leeds restores Nora: Leeds, UK. Clicking the currently selected city leaves the visible text unchanged.',
    details: 'Object spread is shallow, so copying profile alone would still share the old address object. Copying address as well gives the next snapshot its own changed branch. useState replaces the value you give it; it does not automatically merge partial objects.',
    pitfall: 'profile.address.city = "York" mutates an existing snapshot. setProfile({ address: { city: "York" } }) also drops name and country. Preserve each needed level explicitly.',
    source: 'https://react.dev/learn/updating-objects-in-state',
    keywords: ['immutable', 'object state', 'nested objects', 'spread', 'replacement'],
    exercise: 'Add a Rename to Noor button that changes only name using a functional update and leaves the full address intact.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; object spread is supported by the playground JavaScript toolchain.',
  }),
]
