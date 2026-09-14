import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-class-private-state',
    topic: 'Classes',
    title: 'Expose behavior around private state',
    explanation: 'A class groups construction and instance behavior. A private field is accessible only within the class body, while a getter exposes a controlled read.',
    context: 'Run independently in a modern browser console or Node.js 22+ with private-field support.',
    code: `class Counter {
  #value = 0;
  increment() {
    this.#value += 1;
  }
  get value() {
    return this.#value;
  }
}
const counter = new Counter();
counter.increment();
counter.increment();
console.log(counter.value);`,
    output: '2',
    pitfall: 'counter.#value outside the class is a syntax error. Passing counter.increment as a bare callback also loses its receiver unless you bind or wrap it.',
    details: 'Each instance has its own private field. Methods are shared through the prototype, while getters are read like properties. Private fields enforce language-level access rules rather than a naming convention.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements',
  },
  {
    id: 'javascript-class-inheritance',
    topic: 'Classes',
    title: 'Extend and override instance behavior',
    explanation: 'extends establishes an inheritance relationship. A subclass constructor calls super to initialize the parent portion, and an overridden method can reuse the parent implementation.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `class Person {
  constructor(name) {
    this.name = name;
  }
  describe() {
    return this.name;
  }
}
class Editor extends Person {
  constructor(name, section) {
    super(name);
    this.section = section;
  }
  describe() {
    return super.describe() + ' edits ' + this.section;
  }
}
const editor = new Editor('Ada', 'science');
console.log(editor.describe());
console.log(editor instanceof Person);`,
    output: 'Ada edits science\ntrue',
    pitfall: 'A derived constructor must call super before accessing this. Inheritance is not necessary merely to reuse a helper function.',
    details: 'super.describe calls the parent method with the current instance as this. Use inheritance for a meaningful specialization; composing smaller objects or functions is often simpler for unrelated behaviors.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends',
  },
]
