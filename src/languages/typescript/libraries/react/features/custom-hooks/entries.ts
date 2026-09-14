import { defineEntries } from '../../content'

export const entries = defineEntries('Custom Hooks', [
  {
    id: 'typescript-react-custom-hooks-tuple',
    title: 'Extract reusable state logic with a typed tuple',
    explanation: 'A custom Hook is a function starting with use that calls Hooks. An explicit tuple return type preserves the meaning of each destructured position instead of inferring an array of mixed values.',
    code: `import { useState } from 'react';

function useToggle(initial: boolean): [boolean, () => void] {
  const [enabled, setEnabled] = useState(initial);
  function toggle() {
    setEnabled(current => !current);
  }
  return [enabled, toggle];
}

export default function App() {
  const [music, toggleMusic] = useToggle(false);
  const [lights, toggleLights] = useToggle(true);
  return <main>
    <button aria-pressed={music} onClick={toggleMusic}>Music: {music ? 'on' : 'off'}</button>
    <button aria-pressed={lights} onClick={toggleLights}>Lights: {lights ? 'on' : 'off'}</button>
  </main>;
}`,
    output: 'Initial UI: "Music: off" and "Lights: on". Clicking Music changes only Music to on; clicking Lights changes only Lights to off. Pressed states match the labels.',
    details: 'The tuple guarantees index 0 is boolean and index 1 is callable even with noUncheckedIndexedAccess. Each useToggle call gets independent state: custom Hooks share logic, not the state itself. initial is only used for the first render of each call. TypeScript reference: https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types',
    pitfall: 'Without a tuple annotation, a returned array may infer (boolean | (() => void))[], making destructuring unsuitable for event handlers. Call Hooks only at the top level of components or other Hooks.',
    source: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
    syntax: `function useToggle(initial: boolean): [boolean, () => void] {
  /* Hooks */
}`,
    keywords: ['custom hook', 'tuple return', 'independent state', 'Rules of Hooks'],
    exercise: 'Add a third toggle for captions and verify all three states remain independent.',
  },
  {
    id: 'typescript-react-custom-hooks-subscription',
    title: 'Package a browser subscription behind a Hook',
    explanation: 'A custom Hook can own an Effect and its cleanup so a component only consumes the resulting value. This keeps browser subscription details separate from the UI that presents them.',
    code: `import { useEffect, useState } from 'react';

function useOnlineStatus(): boolean | null {
  const [online, setOnline] = useState<boolean | null>(null);
  useEffect(() => {
    function update() {
      setOnline(navigator.onLine);
    }
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    update();
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return online;
}

export default function App() {
  const online = useOnlineStatus();
  return <p role="status">{online === null ? 'Checking connection...' : online ? 'Browser reports online' : 'Browser reports offline'}</p>;
}`,
    output: 'Initial render and SSR: "Checking connection...". After browser mount: "Browser reports online" or "Browser reports offline" according to navigator.onLine. Browser online/offline events update the message.',
    details: 'Starting at null gives server and first client render the same markup and avoids browser globals during SSR. The Effect subscribes and takes a current reading after mount. It reads no changing props or state, so [] is appropriate; cleanup removes the exact handler functions that were registered.',
    pitfall: 'navigator.onLine is a browser connectivity hint, not proof that a particular server is reachable. For a shared external store with concurrent rendering requirements, consider useSyncExternalStore rather than expanding this introductory Effect pattern.',
    source: 'https://react.dev/learn/reusing-logic-with-custom-hooks#custom-hooks-sharing-logic-between-components',
    syntax: `function useOnlineStatus(): boolean | null {
  /* state, subscription, cleanup */
}`,
    keywords: ['custom hook', 'subscription', 'cleanup', 'SSR', 'online status'],
    exercise: 'Use the Hook in a second top-level component and explain why each call registers its own subscription.',
  },
])
