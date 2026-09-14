import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-props-readonly',
    topic: 'Props',
    title: 'Pass read-only data and request changes with callbacks',
    explanation: 'Props are inputs passed from a parent to a child. Destructure them in the child parameter list and treat them as read-only snapshots. When a child needs a change, it can call a callback supplied by the parent instead of modifying the prop.',
    syntax: `function Card({ name, onRename }) {
  /* render inputs */
}
<Card name={name} onRename={handleRename} />`,
    code: `import { useState } from 'react';

function PetCard({ pet, onBirthday }) {
  return (
    <section aria-label="Pet profile">
      <h2>{pet.name}</h2>
      <p aria-live="polite">Age: {pet.age}</p>
      <button type="button" onClick={onBirthday}>Celebrate birthday</button>
    </section>
  );
}

export default function App() {
  const [pet, setPet] = useState({ name: 'Clover', age: 2 });
  function celebrateBirthday() {
    setPet(previous => ({ ...previous, age: previous.age + 1 }));
  }
  return <main><h1>My pet</h1><PetCard pet={pet} onBirthday={celebrateBirthday} /></main>;
}`,
    context: 'Run /App.js. App owns the pet object and PetCard receives both display data and permission to request a birthday update.',
    output: 'Initially Clover has Age: 2. Clicking Celebrate birthday changes the age to 3, then 4 on another click. The name remains Clover.',
    details: 'The callback is a normal function prop. App creates a new pet object using spread, preserving name while changing age. React renders PetCard again with the new snapshot. One-way data flow keeps ownership clear: data goes down and change requests go up.',
    pitfall: 'Do not write pet.age += 1 inside PetCard. Mutating an object received through props changes shared data without correctly notifying React.',
    source: 'https://react.dev/learn/passing-props-to-a-component',
    keywords: ['props', 'read-only', 'destructuring', 'callback props', 'one-way data flow'],
    exercise: 'Add a favoriteFood property in App and display it in PetCard without moving ownership of pet into the child.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; this uses JavaScript object props and explicit useState imports.',
  }),
  content({
    id: 'react-props-children',
    topic: 'Props',
    title: 'Create flexible wrappers with children and defaults',
    explanation: 'Content nested between a component opening and closing tag arrives through the children prop. A wrapper can provide a consistent frame while callers choose the content. Parameter defaults supply a value when a prop is missing or undefined.',
    syntax: `function Panel({ title = "Notes", children }) {
  return <section>
    <h2>{title}</h2>
    {children}
  </section>;
}`,
    code: `import { useState } from 'react';

function Panel({ title = 'Daily note', children }) {
  return <section style={{ border: '1px solid gray', padding: 12 }}><h2>{title}</h2>{children}</section>;
}

export default function App() {
  const [packed, setPacked] = useState(false);
  return (
    <main>
      <h1>Before leaving</h1>
      <Panel><p>Bring your library card.</p></Panel>
      <Panel title="Lunch bag">
        <p aria-live="polite">{packed ? 'Lunch is packed.' : 'Lunch is not packed.'}</p>
        <button type="button" onClick={() => setPacked(value => !value)}>
          {packed ? 'Unpack lunch' : 'Pack lunch'}
        </button>
      </Panel>
    </main>
  );
}`,
    context: 'Run /App.js to see the same Panel wrapper around static text and around interactive content. Panel does not need to know how the lunch state works.',
    output: 'Initially Daily note shows Bring your library card. and Lunch bag shows Lunch is not packed. Click Pack lunch to show Lunch is packed. and Unpack lunch. Click Unpack lunch to restore the initial lunch state; the daily note never changes.',
    details: 'The first Panel omits title, so its default is used. The second passes a string title and multiple children. children can include elements, text, or other components and should be rendered as received rather than mutated.',
    pitfall: 'A default parameter does not replace null or an empty string. Also, content nested inside Panel will not appear unless Panel actually renders {children}.',
    source: 'https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children',
    keywords: ['children', 'composition', 'wrapper', 'default props', 'slots'],
    exercise: 'Add a third Panel titled Weather containing a paragraph. Keep Panel unchanged.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; function parameter defaults are used instead of function-component defaultProps.',
  }),
]
