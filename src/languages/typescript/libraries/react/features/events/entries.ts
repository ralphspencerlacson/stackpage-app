import { defineEntries } from '../../content'

export const entries = defineEntries('Events', [
  {
    id: 'typescript-react-events-change',
    title: 'Read a typed input change event',
    explanation: 'An extracted React event handler can declare the element it handles. ChangeEvent<HTMLInputElement> makes currentTarget an input, so value is available as a string.',
    code: `import { useState } from 'react';
import type { ChangeEvent } from 'react';

export default function App() {
  const [name, setName] = useState('Ada');
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.currentTarget.value);
  }
  return <main>
    <label htmlFor="name">Your name</label>
    <input id="name" value={name} onChange={handleChange} />
    <p>Hello, {name || 'guest'}!</p>
  </main>;
}`,
    output: 'Initial UI: Your name input contains Ada; greeting is "Hello, Ada!". Replace it with Lin to see "Hello, Lin!"; clear it to see "Hello, guest!".',
    details: 'React onChange responds as the user edits the text. currentTarget identifies the element where the handler is attached. The string is read synchronously and stored in state; the event itself is not retained.',
    pitfall: 'DOM Event is not the React ChangeEvent type. Avoid casting target to an input when the handler can declare its element type directly.',
    source: 'https://react.dev/learn/typescript#typing-dom-events',
    syntax: `function handleChange(event: ChangeEvent<HTMLInputElement>) {
  event.currentTarget.value;
}`,
    keywords: ['ChangeEvent', 'currentTarget', 'type import', 'onChange'],
    exercise: 'Display the current name length below the greeting without adding another state variable.',
  },
  {
    id: 'typescript-react-events-click',
    title: 'Distinguish the handler element from the clicked child',
    explanation: 'A click can originate on a child inside a button. React MouseEvent<HTMLButtonElement> types currentTarget as the button regardless of which descendant was clicked.',
    code: `import { useState } from 'react';
import type { MouseEvent } from 'react';

export default function App() {
  const [choice, setChoice] = useState('none');
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    setChoice(event.currentTarget.value);
  }
  return <main>
    <button value="window" onClick={handleClick}><span>Window seat</span></button>
    <p>Seat: {choice}</p>
  </main>;
}`,
    output: 'Initial UI: "Window seat" button and "Seat: none". Clicking the button text changes the paragraph to "Seat: window".',
    details: 'target describes the originating node and may be the span. currentTarget is the element handling the event and exposes its typed value. Native buttons also support keyboard activation without custom key handlers.',
    pitfall: 'Do not assume event.target is always the button or replace a button with a clickable div. Use semantic controls and currentTarget.',
    source: 'https://react.dev/reference/react-dom/components/common#react-event-object',
    syntax: `function handleClick(event: MouseEvent<HTMLButtonElement>) {
  event.currentTarget.value;
}`,
    keywords: ['MouseEvent', 'currentTarget', 'target', 'keyboard accessibility'],
    exercise: 'Add an Aisle seat button with value="aisle" and reuse handleClick.',
  },
])
