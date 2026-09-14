import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-jsx-markup-rules',
    topic: 'JSX',
    title: 'Write valid JSX with fragments and attributes',
    explanation: 'JSX looks like HTML but is JavaScript syntax that describes elements. Return one enclosing expression, close every tag, and use React attribute names such as className and htmlFor. A fragment groups sibling elements without adding a wrapper to the DOM.',
    syntax: `<>
  <label htmlFor="name" className="label">Name</label>
  <input id="name" />
</>`,
    code: `import { useState } from 'react';

export default function App() {
  const [large, setLarge] = useState(false);
  return (
    <>
      <h1 className="heading">Reading preferences</h1>
      <label htmlFor="large-text">
        <input id="large-text" type="checkbox" checked={large}
          onChange={event => setLarge(event.target.checked)} />
        Use larger text
      </label>
      <p style={{ fontSize: large ? '24px' : '16px' }}>A quiet afternoon with a book.</p>
    </>
  );
}`,
    context: 'Run /App.js. The fragment surrounds a heading, a labeled checkbox, and a paragraph without creating an extra HTML container.',
    output: 'Initially Use larger text is unchecked and the paragraph uses 16px text. Check the box to change the paragraph to 24px; uncheck it to restore 16px. The paragraph wording stays the same.',
    details: 'input is self-closing in JSX. htmlFor matches the input id, so clicking the label toggles the checkbox. style receives a JavaScript object with camelCase property names; the outer braces enter JavaScript and the inner braces create that object. aria-* and data-* attributes retain their hyphens.',
    pitfall: 'Adjacent JSX elements without a parent or fragment are invalid. HTML strings such as style="font-size: 24px" are not the React style object API.',
    source: 'https://react.dev/learn/writing-markup-with-jsx',
    keywords: ['JSX', 'fragment', 'className', 'htmlFor', 'style', 'self-closing'],
    exercise: 'Add a second paragraph inside the fragment and apply the same font size expression to it.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; the playground supports fragment syntax and the automatic JSX transform.',
  }),
  content({
    id: 'react-jsx-expressions',
    topic: 'JSX',
    title: 'Embed expressions and safely display text',
    explanation: 'Curly braces let JSX read JavaScript values or evaluate expressions. Use expressions for displayed text and dynamic attributes, and calculate longer results before return. Text supplied as a string is displayed as text rather than interpreted as HTML.',
    syntax: `const total = price * quantity;
<p title={description}>Total: {total}</p>`,
    code: `import { useState } from 'react';

export default function App() {
  const [quantity, setQuantity] = useState(1);
  const price = 4;
  const total = price * quantity;
  const note = '<strong>Fresh today</strong>';
  return (
    <main>
      <h1>Bakery order</h1>
      <p>{note}</p>
      <p aria-live="polite">Buns: {quantity}. Total: $ {total.toFixed(2)}</p>
      <button type="button" onClick={() => setQuantity(value => value + 1)}>Add a bun</button>
    </main>
  );
}`,
    context: 'Run this /App.js and inspect the note and the order total. No HTML parsing or manual DOM updates are needed.',
    output: 'Initially the note visibly reads <strong>Fresh today</strong> with angle brackets, not bold markup. The order reads Buns: 1. Total: $ 4.00. Each Add a bun click increases the count by one and the total by $4.00; the first click shows Buns: 2. Total: $ 8.00.',
    details: 'quantity and total are numbers, while toFixed(2) produces formatted text. React recalculates total during every render, so it always agrees with quantity without a second state variable. Quoted attributes are literal strings; braces supply JavaScript values.',
    pitfall: 'Statements such as if and for cannot be placed directly inside JSX braces. Calculate a value before return or use an expression such as a ternary. Do not use dangerouslySetInnerHTML just to display user text.',
    source: 'https://react.dev/learn/javascript-in-jsx-with-curly-braces',
    keywords: ['expressions', 'curly braces', 'escaping', 'derived values', 'formatting'],
    exercise: 'Change the price to 3.5 and add a displayed sentence that uses quantity to choose bun or buns.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; plain JavaScript expressions work inside compiled JSX.',
  }),
]
