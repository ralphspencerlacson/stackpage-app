import { defineEntries } from '../../content'

export const entries = defineEntries('Components', [
  {
    id: 'typescript-react-components-composition',
    title: 'Compose a screen from small components',
    explanation: 'A component is a function that describes UI with JSX. Capitalized JSX names ask React to render your components; lowercase names create built-in HTML elements.',
    code: `import { Fragment } from 'react';

function Welcome() {
  return <h1>Community kitchen</h1>;
}

function OpeningHours() {
  return <p>Open at 9 AM</p>;
}

export default function App() {
  return <Fragment><Welcome /><OpeningHours /></Fragment>;
}`,
    output: 'Initial UI: heading "Community kitchen" and paragraph "Open at 9 AM". This static example has no interactions.',
    details: 'App is the default export consumed by the playground. Welcome and OpeningHours are module-level functions. Fragment groups their output without inserting an extra HTML wrapper.',
    pitfall: 'Do not call Welcome() yourself or declare components inside App. Use <Welcome /> and stable, top-level component definitions so React owns rendering and identity.',
    source: 'https://react.dev/learn/your-first-component',
    syntax: `function Welcome() {
  return <h1>...</h1>;
}
<Welcome />`,
    keywords: ['component', 'composition', 'default export', 'Fragment'],
    exercise: 'Add a top-level Address component and render it after OpeningHours.',
  },
  {
    id: 'typescript-react-components-independent-instances',
    title: 'Reuse a component with independent state',
    explanation: 'Rendering the same component twice creates two instances. State belongs to each instance at its position in the tree, not to the component function globally.',
    code: `import { useState } from 'react';

function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(value => value + 1)}>{label}: {count}</button>;
}

export default function App() {
  return <main><Counter label="Tea" /><Counter label="Coffee" /></main>;
}`,
    output: 'Initial UI: "Tea: 0" and "Coffee: 0" buttons. Click Tea twice: Tea becomes 2 while Coffee stays 0.',
    details: 'The label prop configures the same reusable UI, while useState gives each mounted Counter its own memory. React rerenders the changed instance to display the new count.',
    pitfall: 'A mutable variable outside the component is shared and will not trigger rendering. Use state for information that should update the screen.',
    source: 'https://react.dev/learn/state-a-components-memory',
    syntax: `const [count, setCount] = useState(0);
<Counter label="Tea" />`,
    keywords: ['instance', 'state', 'reuse', 'component identity'],
    exercise: 'Add a third Counter and confirm its clicks do not affect the first two.',
  },
])
