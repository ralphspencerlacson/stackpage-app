import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-refs-focus',
    topic: 'Refs',
    title: 'Focus a DOM input from an event handler',
    explanation: 'useRef creates a stable container whose current property can hold a DOM node. Attach it with the ref attribute and React fills it after mounting. Use this escape hatch for imperative browser actions such as focus, while continuing to let React describe the visible UI.',
    syntax: `const inputRef = useRef(null);
<input ref={inputRef} />
inputRef.current?.focus();`,
    code: `import { useRef, useState } from 'react';

export default function App() {
  const inputRef = useRef(null);
  const [item, setItem] = useState('');
  function focusItem() {
    inputRef.current?.focus();
  }
  return (
    <main>
      <h1>Quick shopping note</h1>
      <button type="button" onClick={focusItem}>Focus item field</button>
      <label htmlFor="item">Item to remember</label>
      <input id="item" ref={inputRef} value={item} onChange={event => setItem(event.target.value)} />
      <p>Remember: {item || 'Nothing yet'}</p>
    </main>
  );
}`,
    context: 'Run /App.js, click Focus item field, then type directly without selecting the input manually. The input is controlled by state; the ref only handles focus.',
    output: 'Initially the field is empty and Remember: Nothing yet appears. Focus item field moves keyboard focus to the labeled input without changing its value. Type Oats to display Remember: Oats. Clicking the focus button again keeps Oats and returns focus to the input.',
    details: 'The ref object persists across renders. current begins as null, receives the input node after commit, and becomes null when that node is removed. Optional chaining makes the handler safe if the node is absent. No Effect is needed because focus is a direct response to the user action.',
    pitfall: 'Do not read inputRef.current to decide what JSX to render or manually replace its DOM children. A ref change does not trigger a render; use state for displayed values.',
    source: 'https://react.dev/learn/manipulating-the-dom-with-refs',
    keywords: ['useRef', 'DOM ref', 'focus', 'current', 'event handler'],
    exercise: 'Add a Clear and focus button that sets item to an empty string and focuses the input from the same handler.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8 in a browser with focusable native inputs. No ref-forwarding wrapper is needed.',
  }),
  content({
    id: 'react-refs-uncontrolled-input',
    topic: 'Refs',
    title: 'Read an uncontrolled field only when it is submitted',
    explanation: 'An uncontrolled input lets the browser keep the current draft. defaultValue supplies its initial value, and a ref lets a handler read the DOM value when needed. Store the submitted result in state so React can render a confirmation without tracking every keystroke.',
    syntax: `<input ref={inputRef} defaultValue="Hello" />
const draft = inputRef.current.value;`,
    code: `import { useRef, useState } from 'react';

export default function App() {
  const noteRef = useRef(null);
  const [saved, setSaved] = useState('Nothing saved.');
  function handleSubmit(event) {
    event.preventDefault();
    const text = noteRef.current.value.trim();
    setSaved(text ? 'Saved note: ' + text : 'Please write a note.');
  }
  return (
    <main>
      <h1>Desk note</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="desk-note">Note</label>
        <input id="desk-note" name="note" ref={noteRef} defaultValue="Water the fern" />
        <button type="submit">Save note</button>
        <button type="reset">Reset draft</button>
      </form>
      <p role="status">{saved}</p>
    </main>
  );
}`,
    context: 'Run /App.js. The input is mounted whenever its form can submit, so its ref is available in handleSubmit. Reset draft uses the native form reset behavior.',
    output: 'Initially the input contains Water the fern and the status is Nothing saved. Edit it to Call Jo: the status remains unchanged until Save note shows Saved note: Call Jo. Reset draft restores Water the fern in the input but leaves Saved note: Call Jo visible. Submit the empty field to show Please write a note.',
    details: 'defaultValue is not a continuously enforced value like a controlled value prop. Typing changes the DOM without setting React state in this example. The saved state is deliberately a submission snapshot. Reading current in an event is appropriate; rendering {noteRef.current?.value} would not reliably track typing.',
    pitfall: 'Changing ref.current does not request a render. If you need a live preview or per-keystroke validation, use a controlled input instead of trying to render the ref value.',
    source: 'https://react.dev/reference/react-dom/components/input#providing-an-initial-value-for-an-input',
    keywords: ['uncontrolled', 'defaultValue', 'ref', 'submit', 'reset', 'snapshot'],
    exercise: 'Add a second uncontrolled field and read both values on submission, either with another ref or FormData.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; native form reset restores this uncontrolled input to its default value.',
  }),
]
