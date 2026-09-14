import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-forms-controlled-input',
    topic: 'Forms',
    title: 'Control a text input and validate submission',
    explanation: 'A controlled text input gets its value from React state and updates that state in onChange. This gives the component an up-to-date draft for previews or validation. Handle submission separately so typing edits the draft without pretending it has already been saved.',
    syntax: `<input
  value={name}
  onChange={event => setName(event.target.value)}
/>`,
    code: `import { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('No badge created.');
  function handleSubmit(event) {
    event.preventDefault();
    setMessage(name.trim() ? 'Badge created for ' + name.trim() + '.' : 'Please enter a name.');
  }
  return (
    <main>
      <h1>Name badge</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="badge-name">Your name</label>
        <input id="badge-name" name="name" value={name}
          onChange={event => setName(event.target.value)} aria-describedby="name-help" />
        <p id="name-help">Use the name you want printed on your badge.</p>
        <button type="submit">Create badge</button>
      </form>
      <p>Preview: {name || 'Your name here'}</p>
      <p role="status">{message}</p>
    </main>
  );
}`,
    context: 'Run /App.js. Validation is local and explicit, including the spaces-only case. No badge is sent to a server.',
    output: 'Initially the input is empty, Preview: Your name here and No badge created. appear. Submitting empty input shows Please enter a name. Type Ada: the preview immediately reads Preview: Ada. Submit to show Badge created for Ada. Editing afterward changes the preview but leaves the last submission message until the next submit.',
    details: 'Initialize the controlled value to an empty string, not undefined. onChange stores the exact draft on every edit; trimming occurs only on submission so typing spaces does not unexpectedly move the caret. The saved message represents a past action, unlike the preview which is derived from the current draft.',
    pitfall: 'Passing value without onChange makes an input effectively read-only. Do not switch between undefined and a string, or trim and transform the input on every keystroke without considering editing behavior.',
    source: 'https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable',
    keywords: ['controlled input', 'value', 'onChange', 'validation', 'draft', 'submit'],
    exercise: 'Add a Clear draft button with type="button" that empties name while preserving the last submission message.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; this uses the standard controlled input API, not server form actions.',
  }),
  content({
    id: 'react-forms-select-checkbox',
    topic: 'Forms',
    title: 'Control select, textarea, and checkbox values',
    explanation: 'Different controls expose different kinds of values. A select and textarea use value plus onChange, while a checkbox uses the boolean checked property. Keep the draft in state and create a confirmation from those values when the form is submitted.',
    syntax: `<select
  value={size}
  onChange={event => setSize(event.target.value)}
>
  ...
</select>
<input
  type="checkbox"
  checked={gift}
  onChange={event => setGift(event.target.checked)}
/>`,
    code: `import { useState } from 'react';

export default function App() {
  const [size, setSize] = useState('small');
  const [gift, setGift] = useState(false);
  const [note, setNote] = useState('');
  const [receipt, setReceipt] = useState('No order placed.');
  function handleSubmit(event) {
    event.preventDefault();
    setReceipt('Ordered: ' + size + ', ' + (gift ? 'gift wrapped' : 'no gift wrap') + '. Note: ' + (note.trim() || 'none'));
  }
  return (
    <main>
      <h1>Plant order</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="size">Pot size</label>
        <select id="size" name="size" value={size} onChange={event => setSize(event.target.value)}>
          <option value="small">Small</option><option value="large">Large</option>
        </select>
        <label><input type="checkbox" name="gift" checked={gift}
          onChange={event => setGift(event.target.checked)} />Gift wrap</label>
        <label htmlFor="note">Delivery note</label>
        <textarea id="note" name="note" value={note} onChange={event => setNote(event.target.value)} />
        <button type="submit">Place order</button>
      </form>
      <p role="status">{receipt}</p>
    </main>
  );
}`,
    context: 'Run /App.js. The order is a local confirmation only. Each control has a label and the submit handler prevents page navigation.',
    output: 'Initially Small is selected, Gift wrap is unchecked, the note is empty, and No order placed. appears. Submit defaults to see Ordered: small, no gift wrap. Note: none. Choose Large, check Gift wrap, type Porch, and submit to see Ordered: large, gift wrapped. Note: Porch. Draft changes alone do not change the receipt.',
    details: 'Select state stores the option value, not its visible label. In React, textarea text comes from value rather than child text, and the selected option is controlled by the parent select value. A checkbox needs event.target.checked; its value is not the checked boolean.',
    pitfall: 'Do not put selected on individual options or use value={gift} to control a checkbox. Avoid giving a control both value and defaultValue, which mixes controlled and uncontrolled ownership.',
    source: 'https://react.dev/reference/react-dom/components/select#controlling-a-select-box-with-a-state-variable',
    keywords: ['select', 'textarea', 'checkbox', 'checked', 'controlled forms'],
    exercise: 'Add a Medium option with value="medium" and verify that the receipt uses that value when submitted.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; native form controls are supported without a form library.',
  }),
]
