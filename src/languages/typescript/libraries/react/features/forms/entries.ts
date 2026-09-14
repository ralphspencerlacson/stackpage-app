import { defineEntries } from '../../content'

export const entries = defineEntries('Forms', [
  {
    id: 'typescript-react-forms-controlled',
    title: 'Control text and checkbox fields with state',
    explanation: 'A controlled field displays the value supplied by React state. Its change handler updates that state synchronously so the browser edit is reflected in the next render.',
    code: `import { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const ready = name.trim().length > 0 && subscribed;
  return <main>
    <label htmlFor="subscriber">Name</label>
    <input id="subscriber" value={name} onChange={event => setName(event.currentTarget.value)} />
    <label><input type="checkbox" checked={subscribed}
      onChange={event => setSubscribed(event.currentTarget.checked)} />Send me updates</label>
    <p>{ready ? 'Ready for updates, ' + name.trim() : 'Enter a name and opt in.'}</p>
  </main>;
}`,
    output: 'Initial UI: empty Name, unchecked Send me updates, and "Enter a name and opt in." Type Ada and check the box to see "Ready for updates, Ada".',
    details: 'Text uses value and checkboxes use checked. The empty string keeps the input controlled from the first render. ready is calculated during rendering because it is fully determined by the two existing state values.',
    pitfall: 'Passing value without onChange makes a text field effectively read-only. Do not switch value from undefined to a string or use checkbox.value for its checked state.',
    source: 'https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable',
    syntax: `<input
  value={text}
  onChange={e => setText(e.currentTarget.value)}
/>`,
    keywords: ['controlled input', 'checked', 'validation', 'derived state'],
    exercise: 'Require at least two non-whitespace name characters before showing the ready message.',
  },
  {
    id: 'typescript-react-forms-submit',
    title: 'Read and narrow submitted FormData',
    explanation: 'An uncontrolled form can let the browser hold edits until submission. FormData reads named fields; validate its string-or-file-or-null result before using string methods.',
    code: `import { useState } from 'react';
import type { SubmitEvent } from 'react';

export default function App() {
  const [message, setMessage] = useState('No reservation yet.');
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const guest = new FormData(form).get('guest');
    if (typeof guest !== 'string' || guest.trim() === '') {
      setMessage('Enter a guest name.');
      return;
    }
    setMessage('Reserved for ' + guest.trim() + '.');
    form.reset();
  }
  return <form onSubmit={handleSubmit}>
    <label htmlFor="guest">Guest name</label>
    <input id="guest" name="guest" defaultValue="" />
    <button type="submit">Reserve</button>
    <p role="status">{message}</p>
  </form>;
}`,
    output: 'Initial UI: empty Guest name, Reserve button, and "No reservation yet." Submit empty to see "Enter a guest name." Submit Ada to see "Reserved for Ada." and an emptied input.',
    details: 'preventDefault stops navigation. name, not id, supplies the FormData key. The React 19 SubmitEvent generic types currentTarget as a form. reset restores uncontrolled defaults after success, and role="status" announces the result.',
    pitfall: 'Do not cast FormData.get() to string: the field can be missing or contain a File. Native reset does not reset React state for controlled inputs.',
    source: 'https://react.dev/reference/react-dom/components/input#reading-the-input-values-when-submitting-a-form',
    syntax: `function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault();
}`,
    keywords: ['SubmitEvent', 'FormData', 'uncontrolled input', 'submit', 'narrowing'],
    exercise: 'Add a named party-size field and validate its submitted string before converting it to a number.',
  },
])
