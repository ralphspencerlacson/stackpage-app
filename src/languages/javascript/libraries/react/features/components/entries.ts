import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-components-composition',
    topic: 'Components',
    title: 'Compose a page from small components',
    explanation: 'A React component is a JavaScript function that returns a description of the UI. Give component names a capital letter so JSX treats them as your functions rather than built-in HTML tags. Composition means building a larger screen by placing smaller components inside it.',
    syntax: `function Welcome() {
  return <h2>Welcome</h2>;
}
export default function App() {
  return <Welcome />;
}`,
    code: `import { useState } from 'react';

function CafeHeader() {
  return <header><h1>Corner Cafe</h1><p>Your neighborhood table.</p></header>;
}

function MenuPreview() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section aria-label="Today's menu">
      <button type="button" aria-expanded={expanded}
        onClick={() => setExpanded(value => !value)}>
        {expanded ? 'Hide menu' : 'Show menu'}
      </button>
      {expanded && <p>Tomato soup and toasted bread.</p>}
    </section>
  );
}

export default function App() {
  return <main><CafeHeader /><MenuPreview /></main>;
}`,
    context: 'Run this complete /App.js in the React playground. App is the default root component; CafeHeader and MenuPreview are reusable pieces declared in the same file.',
    output: 'Initially the page shows Corner Cafe, Your neighborhood table., and Show menu. Click Show menu to reveal Tomato soup and toasted bread. and change the button to Hide menu. Click again to hide the paragraph.',
    details: 'App describes the page structure without managing menu behavior. MenuPreview owns its own expanded state, while CafeHeader only renders content. React calls these functions during rendering; use <MenuPreview /> rather than calling MenuPreview() yourself.',
    pitfall: 'Do not define MenuPreview inside App. A new component function on each parent render can make React replace that subtree and reset its state.',
    source: 'https://react.dev/learn/your-first-component',
    keywords: ['component', 'composition', 'capitalization', 'default export', 'UI'],
    exercise: 'Add a CafeFooter component outside App that displays the opening hours, and render it after MenuPreview.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; JSX is compiled by the React playground. No additional packages are needed.',
  }),
  content({
    id: 'react-components-independent-instances',
    topic: 'Components',
    title: 'Reuse a component without sharing its state',
    explanation: 'Rendering the same component twice creates two instances, each with its own state. State belongs to a component at its position in the rendered tree, not to the function definition. This lets a single reusable design power independent controls.',
    syntax: `<Counter label="First" />
<Counter label="Second" />`,
    code: `import { useState } from 'react';

function ReadingCounter({ reader }) {
  const [pages, setPages] = useState(0);
  return (
    <section aria-label={reader + "'s reading"}>
      <h2>{reader}</h2>
      <p aria-live="polite">Pages read: {pages}</p>
      <button type="button" onClick={() => setPages(value => value + 1)}>
        Add a page for {reader}
      </button>
    </section>
  );
}

export default function App() {
  return <main><h1>Reading club</h1><ReadingCounter reader="Mia" /><ReadingCounter reader="Leo" /></main>;
}`,
    context: 'Run /App.js and compare the two counters. Both use ReadingCounter, which remains defined outside App.',
    output: 'Initially Mia and Leo each show Pages read: 0. Click Add a page for Mia twice: Mia shows 2 while Leo remains 0. Click Add a page for Leo once: Leo shows 1 and Mia remains 2.',
    details: 'The reader prop customizes the label; it does not store the count. Each useState call is associated with its mounted instance. Keeping component type and tree position stable preserves that instance across updates; removing it discards its local state.',
    pitfall: 'A regular module-level variable would be shared by both instances and would not request a render when changed. Use component state for values that drive the UI.',
    source: 'https://react.dev/learn/preserving-and-resetting-state',
    keywords: ['instances', 'local state', 'reuse', 'identity', 'tree position'],
    exercise: 'Render a third ReadingCounter for Sam and verify that all three counts change independently.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; useState is imported explicitly and JSX uses the playground transform.',
  }),
]
