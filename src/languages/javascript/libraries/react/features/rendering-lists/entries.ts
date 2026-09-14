import { content, type ReactEntry } from '../../content'

export const entries: ReactEntry[] = [
  content({
    id: 'react-lists-stable-keys',
    topic: 'Rendering Lists',
    title: 'Map records to components with stable IDs',
    explanation: 'map turns an array of data into an array of elements. Give the element returned by map a key that identifies its record among siblings. Stable keys let React keep the right component state with each item when the order changes.',
    syntax: `{items.map(item =>
  <Row key={item.id} item={item} />
)}`,
    code: `import { useState } from 'react';

function BookRow({ book }) {
  const [read, setRead] = useState(false);
  return <li><label><input type="checkbox" checked={read}
    onChange={event => setRead(event.target.checked)} />{book.title} - read</label></li>;
}

export default function App() {
  const [books, setBooks] = useState([
    { id: 'book-river', title: 'River Walks' },
    { id: 'book-garden', title: 'Small Gardens' }
  ]);
  return (
    <main>
      <h1>Weekend reading</h1>
      <button type="button" onClick={() => setBooks(previous => [...previous].reverse())}>Reverse order</button>
      <ul>{books.map(book => <BookRow key={book.id} book={book} />)}</ul>
    </main>
  );
}`,
    context: 'Run /App.js, check River Walks, then reverse the order. The local checkbox state makes record identity visible.',
    output: 'Initially River Walks precedes Small Gardens and both checkboxes are unchecked. Check River Walks and click Reverse order: Small Gardens moves first, while River Walks remains checked in second position. Reverse again to restore the original order with the same checked book.',
    details: 'key belongs on BookRow because that is the direct element returned by map. It is a React identity hint, not a regular prop; pass an id separately if the child needs it. Copying before reverse avoids mutating the state array. Keys need to be unique among siblings, not across the entire application.',
    pitfall: 'An array index key can attach local state to the wrong record after reordering. Math.random() keys change every render and remount items, losing state and focus. Use IDs stored in the data.',
    source: 'https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key',
    keywords: ['map', 'key', 'stable ID', 'reordering', 'identity', 'list'],
    exercise: 'Add a third book with its own fixed ID and verify that checking and reversing still keeps each checkbox with its book.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; each row uses an explicitly imported useState hook.',
  }),
  content({
    id: 'react-lists-immutable-arrays',
    topic: 'Rendering Lists',
    title: 'Update and filter an array without mutation',
    explanation: 'Use map to replace selected records and filter to remove records or choose which ones to show. These methods return new arrays rather than changing the existing state snapshot. A filtered view can be calculated during rendering instead of kept as duplicate state.',
    syntax: `setItems(previous =>
  previous.map(item =>
    item.id === id
      ? { ...item, done: !item.done }
      : item
  )
);
const visible = items.filter(item => !item.done);`,
    code: `import { useState } from 'react';

export default function App() {
  const [items, setItems] = useState([
    { id: 'milk', name: 'Milk', packed: false },
    { id: 'apples', name: 'Apples', packed: false }
  ]);
  const [hidePacked, setHidePacked] = useState(false);
  const visible = hidePacked ? items.filter(item => !item.packed) : items;
  function toggle(id) {
    setItems(previous => previous.map(item =>
      item.id === id ? { ...item, packed: !item.packed } : item));
  }
  return (
    <main>
      <h1>Shopping bag</h1>
      <label><input type="checkbox" checked={hidePacked}
        onChange={event => setHidePacked(event.target.checked)} />Hide packed items</label>
      <ul>{visible.map(item => <li key={item.id}>
        <label><input type="checkbox" checked={item.packed}
          onChange={() => toggle(item.id)} />{item.name}</label>
      </li>)}</ul>
      <p role="status">Visible items: {visible.length}</p>
      <button type="button" onClick={() => setItems(previous => previous.filter(item => !item.packed))}>Remove packed items</button>
    </main>
  );
}`,
    context: 'Run /App.js. Hiding changes only the view, whereas removing changes the stored array; reload the playground to restore removed items.',
    output: 'Initially Milk and Apples are unchecked and Visible items: 2 is shown. Check Milk, then Hide packed items: only Apples remains and the count is 1. Uncheck Hide packed items to see Milk still checked. Remove packed items deletes Milk, leaving Apples and a count of 1 regardless of the hide setting.',
    details: 'The updater copies only the changed item and keeps unchanged item objects. packed lives in App data, so temporarily hiding a row does not forget its checkbox value. visible is derived from items and hidePacked on each render; no Effect or second array state is needed.',
    pitfall: 'Do not use push, splice, or direct assignment to mutate state arrays. Copying an array alone is not enough if you then mutate one of its existing objects.',
    source: 'https://react.dev/learn/updating-arrays-in-state',
    keywords: ['immutable arrays', 'map', 'filter', 'derived view', 'object replacement'],
    exercise: 'Add a Restore items button that replaces the array with the original two unchecked records and their original IDs.',
    compatibility: 'React 19.2.8 and React DOM 19.2.8; map, filter, and object spread require no extra library.',
  }),
]
