import { defineEntries } from '../../content'

export const entries = defineEntries('JSX', [
  {
    id: 'typescript-react-jsx-expressions',
    title: 'Embed expressions in markup',
    explanation: 'JSX uses braces to evaluate JavaScript expressions within text or attribute values. It describes elements rather than building an HTML string.',
    code: `import { Fragment } from 'react';

export default function App() {
  const item = 'Notebook';
  const price = 4;
  const quantity = 3;
  return <Fragment>
    <h1>{item}</h1>
    <p>Total: {'$'}{(price * quantity).toFixed(2)}</p>
    <p>{'<strong>Plain text</strong>'}</p>
  </Fragment>;
}`,
    output: 'Initial UI: "Notebook", "Total: $12.00", and the literal text "<strong>Plain text</strong>". No interactions.',
    details: 'Multiplication and toFixed run during rendering. Strings inserted as children are escaped, so the final paragraph displays angle brackets rather than interpreting the string as markup.',
    pitfall: 'Statements such as if cannot go directly inside JSX braces. Calculate a value before return, or use an expression such as a ternary.',
    source: 'https://react.dev/learn/javascript-in-jsx-with-curly-braces',
    syntax: `<p>{expression}</p>
<button disabled={booleanValue}>...</button>`,
    keywords: ['JSX', 'expression', 'escaping', 'curly braces'],
    exercise: 'Change quantity to 5 and predict the displayed total before running.',
  },
  {
    id: 'typescript-react-jsx-attributes',
    title: 'Use JSX attributes and typed styles',
    explanation: 'JSX resembles HTML but uses JavaScript-facing property names such as className and htmlFor. Inline style is an object whose properties are camelCased.',
    code: `import type { CSSProperties } from 'react';

const noteStyle: CSSProperties = {
  backgroundColor: '#fff3cd',
  padding: 12,
  borderRadius: 6,
};

export default function App() {
  return <section className="note" style={noteStyle} aria-label="Reminder">
    <label htmlFor="reminder">Reminder</label>
    <input id="reminder" defaultValue="Bring a notebook" />
  </section>;
}`,
    output: 'Initial UI: a pale yellow reminder panel with a labeled input containing "Bring a notebook". Typing edits the input using native browser behavior.',
    details: 'CSSProperties checks property names and allowed values without a cast. Most numeric length values receive px units. aria-* attributes retain their hyphens, and htmlFor links the label to the input id.',
    pitfall: 'style="padding: 12px" is not a React style object. Also close every JSX element, including <input />.',
    source: 'https://react.dev/learn/typescript#typing-style-props',
    syntax: `const style: CSSProperties = { padding: 12 };
<label htmlFor="id">...</label>`,
    keywords: ['JSX attributes', 'CSSProperties', 'htmlFor', 'className'],
    exercise: 'Add a typed color property and a second input with its own matching label and id.',
  },
])
