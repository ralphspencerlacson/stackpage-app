import { defineEntries } from '../../content'

export const entries = defineEntries('Props', [
  {
    id: 'typescript-react-props-children',
    title: 'Type data props and renderable children',
    explanation: 'Props carry read-only inputs from a parent to a child. A props type documents required data, optional settings, and children that React can render.',
    code: `import type { ReactNode } from 'react';

type CardProps = {
  title: string;
  highlighted?: boolean;
  children: ReactNode;
};

function Card({ title, highlighted = false, children }: CardProps) {
  return <section style={{ border: highlighted ? '2px solid teal' : '1px solid gray' }}>
    <h2>{title}</h2>{children}
  </section>;
}

export default function App() {
  return <Card title="Packing list" highlighted><p>Bring water.</p></Card>;
}`,
    output: 'Initial UI: a teal-bordered section headed "Packing list" containing "Bring water." No interactions.',
    details: 'ReactNode accepts elements, strings, numbers, and other renderable children. The default applies when highlighted is omitted. With exactOptionalPropertyTypes, highlighted?: boolean allows omission but not an explicitly passed undefined. TypeScript reference: https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html',
    pitfall: 'Do not mutate props. A child requests changes through callbacks; its parent owns the input values. ReactNode is broader than a single JSX element.',
    source: 'https://react.dev/learn/typescript#typing-component-props',
    syntax: `type Props = {
  title: string;
  children: ReactNode;
  highlighted?: boolean
};`,
    keywords: ['props', 'ReactNode', 'optional properties', 'children'],
    exercise: 'Omit highlighted and then replace the paragraph child with a plain string.',
  },
  {
    id: 'typescript-react-props-callbacks',
    title: 'Send a typed intent to the parent',
    explanation: 'A callback prop lets a child report an action without owning the resulting state. Its function type specifies exactly what information the child sends.',
    code: `import { useState } from 'react';

type ChoiceProps = { name: string; onChoose: (name: string) => void };

function Choice({ name, onChoose }: ChoiceProps) {
  return <button onClick={() => onChoose(name)}>Choose {name}</button>;
}

export default function App() {
  const [drink, setDrink] = useState('none');
  return <main>
    <Choice name="Tea" onChoose={setDrink} />
    <p>Selected: {drink}</p>
  </main>;
}`,
    output: 'Initial UI: "Choose Tea" and "Selected: none". Clicking the button changes the paragraph to "Selected: Tea".',
    details: 'Choice reports a string rather than exposing the browser event. App decides how to handle that intent. setDrink can satisfy this callback type because it accepts a string; void means the caller does not use a return value.',
    pitfall: 'onClick={onChoose(name)} calls the callback during render. Wrap the call in a function so it runs only when clicked.',
    source: 'https://react.dev/learn/responding-to-events#passing-event-handlers-as-props',
    syntax: `onChoose: (name: string) => void
onClick={() => onChoose(name)}`,
    keywords: ['callback props', 'one-way data flow', 'function type', 'intent'],
    exercise: 'Add a Coffee choice using the same callback and observe the shared selection.',
  },
])
