import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-effects-document-title',
    topic: 'Effects',
    title: 'Synchronize a browser title with state',
    explanation: 'An Effect synchronizes a component with something outside React, such as a browser document property. Declare it with useEffect at the top level of a component and list every reactive value it reads. React runs the setup after committing the UI and reruns it when a dependency changes.',
    syntax: `useEffect(() => {
  /* synchronize external system */
  return () => {
    /* undo setup */
  };
}, [value]);`,
    code: `import { useEffect, useState } from 'react';

function TitleCounter() {
  const [count, setCount] = useState(0);
  const title = 'Tasks finished: ' + count;
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => { document.title = previousTitle; };
  }, [title]);
  return <section aria-label="Task counter">
    <p aria-live="polite">{title}</p>
    <button type="button" onClick={() => setCount(value => value + 1)}>Finish a task</button>
  </section>;
}

export default function App() {
  const [show, setShow] = useState(true);
  return <main><h1>Task desk</h1>
    <button type="button" onClick={() => setShow(value => !value)}>{show ? 'Close counter' : 'Open counter'}</button>
    {show && <TitleCounter />}
  </main>;
}`,
    context: 'Run /App.js. In an embedded playground, document.title belongs to the preview iframe, not necessarily the outer site tab. Open the preview separately to observe its tab title directly.',
    output: 'Initially Task desk, Close counter, Tasks finished: 0, and Finish a task appear. After the Effect runs, the preview document title is Tasks finished: 0. Finish a task changes the paragraph and then the title to Tasks finished: 1. Close counter removes the counter and restores the document title from before its setup. Open counter mounts a fresh counter at 0.',
    details: 'title is derived while rendering; only the external document write belongs in the Effect. Before a dependency-driven setup, React runs the previous cleanup, and cleanup also runs on unmount. This example assumes the counter is the only code managing this document title. Restoring the previous value also makes the development setup-cleanup-setup check safe.',
    pitfall: 'Do not use an Effect and extra state to calculate title from count. Omitting title from dependencies can leave the browser title stale; writing document.title during rendering makes rendering impure.',
    source: 'https://react.dev/learn/synchronizing-with-effects',
    keywords: ['useEffect', 'external synchronization', 'document title', 'dependencies', 'cleanup', 'derived state'],
    exercise: 'Change the derived title to include a goal of five tasks. Keep that calculation outside the Effect and retain title as the dependency.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8 in a browser. Effects do not run during server rendering; iframe title behavior depends on the playground host.',
  }),
  content({
    id: 'react-effects-timer-cleanup',
    topic: 'Effects',
    title: 'Start and clean up a timer subscription',
    explanation: 'Timers are external resources that keep running until stopped. An Effect can start an interval while a component is mounted and return cleanup that clears it. Read changing counters through a functional updater so the timer callback does not capture an outdated count.',
    syntax: `useEffect(() => {
  const id = setInterval(() => setCount(value => value + 1), 1000);
  return () => clearInterval(id);
}, []);`,
    code: `import { useEffect, useState } from 'react';

function PracticeTimer({ delay }) {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTicks(value => value + 1), delay);
    return () => clearInterval(id);
  }, [delay]);
  return <p>Practice ticks: {ticks}</p>;
}

export default function App() {
  const [running, setRunning] = useState(false);
  const [delay, setDelay] = useState(1000);
  return <main><h1>Practice timer</h1>
    <label htmlFor="pace">Tick interval</label>
    <select id="pace" value={delay} onChange={event => setDelay(Number(event.target.value))}>
      <option value={1000}>One second</option><option value={2000}>Two seconds</option>
    </select>
    <button type="button" onClick={() => setRunning(value => !value)}>{running ? 'Stop session' : 'Start session'}</button>
    {running ? <PracticeTimer delay={delay} /> : <p>No active session.</p>}
  </main>;
}`,
    context: 'Run /App.js and start a session. This counts interval callbacks, not precise elapsed time; browser scheduling can delay ticks, especially in background tabs.',
    output: 'Initially One second is selected and No active session. appears with Start session. Starting shows Practice ticks: 0, then increments by one on each timer callback, nominally every second. Choosing Two seconds keeps the count and replaces the interval with a two-second interval. Stop session removes the counter and clears the timer. Starting again begins a new session at 0.',
    details: 'delay is a dependency because the Effect reads that prop. The functional updater needs no captured ticks value, so ticks is not a dependency. Changing delay first clears the old interval, then starts a new one. Unmounting also clears it, preventing abandoned background work.',
    pitfall: 'Starting an interval during render creates more timers on later renders. Forgetting cleanup can duplicate timers during development Strict Mode checks; adding ticks as a dependency would unnecessarily restart the interval on every tick.',
    source: 'https://react.dev/reference/react/useEffect#updating-state-based-on-previous-state-from-an-effect',
    keywords: ['interval', 'cleanup', 'dependencies', 'stale closure', 'functional updater', 'Strict Mode'],
    exercise: 'Add a Three seconds option. Verify by inspection that changing it uses the same cleanup path rather than creating a second live interval.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8 in a browser. Timer timing is approximate; cleanup supports development Strict Mode remount checks.',
  }),
]
