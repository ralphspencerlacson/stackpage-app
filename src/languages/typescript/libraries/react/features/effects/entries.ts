import { defineEntries } from '../../content'

export const entries = defineEntries('Effects', [
  {
    id: 'typescript-react-effects-document-title',
    title: 'Synchronize an external browser property',
    explanation: 'Effects synchronize React with systems outside its rendering model. Updating the browser tab title belongs in an Effect because document.title is not JSX output.',
    code: `import { useEffect, useState } from 'react';

export default function App() {
  const [name, setName] = useState('Ada');
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Notes for ' + name;
    return () => { document.title = previousTitle; };
  }, [name]);
  return <main>
    <label htmlFor="owner">Notebook owner</label>
    <input id="owner" value={name} onChange={event => setName(event.currentTarget.value)} />
    <h1>Notes for {name}</h1>
  </main>;
}`,
    output: 'Initial UI: Notebook owner input contains Ada and heading "Notes for Ada". After the Effect runs, the preview document title is "Notes for Ada". Typing Lin updates both; unmounting restores the previous title.',
    details: 'name is a reactive value read by the Effect and belongs in its dependency array. Before rerunning, React calls the previous cleanup; cleanup also runs on unmount. The heading is derived directly during rendering, not through another Effect or state variable. In an embedded playground the changed title belongs to the preview document.',
    pitfall: 'Leaving name out creates stale synchronization. This simple example assumes it is the only owner of document.title; competing title writers need coordinated ownership.',
    source: 'https://react.dev/learn/synchronizing-with-effects',
    syntax: `useEffect(() => {
  /* synchronize */
  return () => {
    /* undo */
  };
}, [dependency]);`,
    keywords: ['useEffect', 'dependencies', 'cleanup', 'document title', 'external system'],
    exercise: 'Add a notebook category state and include it in the title and dependency array.',
  },
  {
    id: 'typescript-react-effects-interval-cleanup',
    title: 'Start and clean up a timer',
    explanation: 'A timer is an external resource that continues until stopped. An Effect starts it when enabled and returns cleanup that cancels it when disabled or unmounted.',
    code: `import { useEffect, useState } from 'react';

export default function App() {
  const [running, setRunning] = useState(false);
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTicks(value => value + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  return <main>
    <p>Timer ticks: {ticks}</p>
    <button onClick={() => setRunning(value => !value)}>{running ? 'Pause' : 'Start'}</button>
  </main>;
}`,
    output: 'Initial UI: "Timer ticks: 0" and Start. Click Start to show Pause and increment roughly once per second. Pause stops future ticks; Start resumes from the retained count.',
    details: 'The updater reads the queued count without closing over ticks, so ticks is not a dependency. running controls setup and cleanup. Development Strict Mode probes Effect cleanup with an extra setup/cleanup cycle; a correct cleanup prevents duplicate timers. Timer ticks are not an accurate wall clock.',
    pitfall: 'Omitting clearInterval leaks a timer after unmount. Depending on ticks would tear down and restart the timer after every tick unnecessarily.',
    source: 'https://react.dev/reference/react/useEffect#updating-state-based-on-previous-state-from-an-effect',
    syntax: `useEffect(() => {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}, []);`,
    keywords: ['interval', 'cleanup', 'functional updater', 'Strict Mode', 'dependencies'],
    exercise: 'Add a Reset button that sets ticks to 0 without changing whether the timer is running.',
  },
])
