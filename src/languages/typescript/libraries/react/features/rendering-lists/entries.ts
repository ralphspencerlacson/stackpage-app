import { defineEntries } from '../../content'

export const entries = defineEntries('Rendering Lists', [
  {
    id: 'typescript-react-rendering-lists-filter-map',
    title: 'Filter data and map it to keyed elements',
    explanation: 'Arrays become UI by mapping each item to JSX. Filter first when only some items belong on screen; derive the result from current inputs rather than storing a duplicate array.',
    code: `import { useState } from 'react';

const groceries = [
  { id: 'apples', name: 'Apples', fruit: true },
  { id: 'bread', name: 'Bread', fruit: false },
  { id: 'pears', name: 'Pears', fruit: true },
];

export default function App() {
  const [onlyFruit, setOnlyFruit] = useState(false);
  const visible = groceries.filter(item => !onlyFruit || item.fruit);
  return <main>
    <label><input type="checkbox" checked={onlyFruit}
      onChange={event => setOnlyFruit(event.currentTarget.checked)} />Only fruit</label>
    <ul>{visible.map(item => <li key={item.id}>{item.name}</li>)}</ul>
  </main>;
}`,
    output: 'Initial UI: unchecked Only fruit checkbox and Apples, Bread, Pears. Check it to show only Apples and Pears; uncheck to restore Bread.',
    details: 'TypeScript infers the item shape from the array and the inline event type from onChange. Stable data IDs identify siblings across filtering. filter and map leave the original array unchanged.',
    pitfall: 'A block-bodied map callback needs an explicit return. Also put key on the element returned directly by map, not on an element nested inside it.',
    source: 'https://react.dev/learn/rendering-lists',
    syntax: `items.filter(predicate).map(item =>
  <li key={item.id}>{item.name}</li>
)`,
    keywords: ['map', 'filter', 'keys', 'derived list'],
    exercise: 'Add an orange with a unique id and confirm it appears in both views.',
  },
  {
    id: 'typescript-react-rendering-lists-identity',
    title: 'Preserve row identity when reordering',
    explanation: 'Keys tell React which item a rendered row represents. Stable keys let local row state follow its data when the array order changes.',
    code: `import { useState } from 'react';

type Task = { id: string; name: string };
const initialTasks: Task[] = [
  { id: 'water', name: 'Water plants' },
  { id: 'mail', name: 'Check mail' },
];

function TaskRow({ task }: { task: Task }) {
  const [done, setDone] = useState(false);
  return <li><label><input type="checkbox" checked={done}
    onChange={event => setDone(event.currentTarget.checked)} />{task.name}</label></li>;
}

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  return <main>
    <button onClick={() => setTasks(current => [...current].reverse())}>Reverse order</button>
    <ul>{tasks.map(task => <TaskRow key={task.id} task={task} />)}</ul>
  </main>;
}`,
    output: 'Initial UI: Water plants then Check mail, both unchecked. Check Water plants and reverse the order: Water plants moves second and remains checked.',
    details: 'key is used by React and is not passed as a normal prop, so task is passed separately. Copying before reverse avoids mutating the state array. Keys need to be unique among siblings, not across the entire application.',
    pitfall: 'Index keys attach state to positions; after reordering the checkmark can move to the wrong task. Random keys remount every row and discard state.',
    source: 'https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key',
    syntax: `items.map(item =>
  <Row key={item.id} item={item} />
)`,
    keywords: ['stable keys', 'identity', 'reordering', 'immutable arrays'],
    exercise: 'Add a third task, check two tasks, and verify both stay checked after reversing.',
  },
])
