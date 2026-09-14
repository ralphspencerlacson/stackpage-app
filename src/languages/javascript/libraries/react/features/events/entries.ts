import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-events-handlers',
    topic: 'Events',
    title: 'Pass event handlers instead of calling them during render',
    explanation: 'An event prop such as onClick expects a function for React to call later. Pass a named function when it already has the right behavior, or an arrow function when you need to supply an argument. The render itself should only describe the UI.',
    syntax: `<button onClick={handleClick}>Run</button>
<button onClick={() => choose("Tea")}>Tea</button>`,
    code: `import { useState } from 'react';

export default function App() {
  const [drink, setDrink] = useState('Nothing yet');
  function chooseDrink(name) {
    setDrink(name);
  }
  function clearOrder() {
    setDrink('Nothing yet');
  }
  return (
    <main>
      <h1>Drink order</h1>
      <p role="status">Selected: {drink}</p>
      <button type="button" onClick={() => chooseDrink('Tea')}>Choose tea</button>
      <button type="button" onClick={() => chooseDrink('Coffee')}>Choose coffee</button>
      <button type="button" onClick={clearOrder}>Clear order</button>
    </main>
  );
}`,
    context: 'Run /App.js and activate the buttons with a mouse or the keyboard. Native buttons already support keyboard activation.',
    output: 'Initially Selected: Nothing yet is shown. Choose tea displays Selected: Tea; Choose coffee replaces it with Selected: Coffee. Clear order restores Selected: Nothing yet. No order is selected merely by rendering the page.',
    details: 'The arrow functions close over the desired drink name and call chooseDrink only on activation. clearOrder can be passed directly because it needs no custom argument. Defining event handlers inside App is normal; it is nested component definitions, not handlers, that threaten component identity.',
    pitfall: 'onClick={chooseDrink("Tea")} calls the function while rendering. A state setter there can trigger a render loop instead of waiting for a click.',
    source: 'https://react.dev/learn/responding-to-events',
    keywords: ['onClick', 'handler', 'callback', 'arguments', 'render purity'],
    exercise: 'Add a Choose water button using an arrow handler, without adding a separate state variable.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; native button events work in the browser playground.',
  }),
  content({
    id: 'react-events-default-behavior',
    topic: 'Events',
    title: 'Handle form events and prevent browser navigation',
    explanation: 'React passes an event object to your handler. A form submission normally navigates or reloads the page; preventDefault stops that browser action so your component can respond locally. Handle onSubmit on the form so both a submit-button click and Enter in a text field work.',
    syntax: `function handleSubmit(event) {
  event.preventDefault();
  /* update UI */
}
<form onSubmit={handleSubmit}>...</form>`,
    code: `import { useState } from 'react';

export default function App() {
  const [message, setMessage] = useState('No search submitted.');
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const query = String(data.get('query')).trim();
    setMessage(query ? 'Searching your shelf for: ' + query : 'Enter a book title.');
  }
  return (
    <main>
      <h1>Shelf search</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="query">Book title</label>
        <input id="query" name="query" defaultValue="" />
        <button type="submit">Search shelf</button>
      </form>
      <p role="status">{message}</p>
    </main>
  );
}`,
    context: 'Run /App.js. This lesson reports a submitted query locally; it does not contact a search service. The browser owns the input value until submission.',
    output: 'Initially the input is empty and No search submitted. is displayed. Type Dune and submit with Enter or Search shelf: the page stays in place and shows Searching your shelf for: Dune. Submit an empty or spaces-only value to show Enter a book title.',
    details: 'event.currentTarget is the form whose handler is running. FormData reads controls by name, not id. The id connects the label while name provides the query key. preventDefault does not stop bubbling; stopPropagation controls whether ancestor handlers receive an event and is a separate operation.',
    pitfall: 'A button in a form defaults to submitting. Give non-submit buttons type="button" and do not rely solely on the submit button onClick, which misses other ways to submit.',
    source: 'https://react.dev/learn/responding-to-events#preventing-default-behavior',
    keywords: ['event object', 'onSubmit', 'preventDefault', 'currentTarget', 'FormData', 'bubbling'],
    exercise: 'Add a type="button" control that clears only the status message. Verify that it does not submit the form.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8 in a browser with the standard FormData API; no server is involved.',
  }),
]
