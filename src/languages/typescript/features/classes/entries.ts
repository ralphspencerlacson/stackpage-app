import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-class-private-state',
    topic: 'Classes',
    title: 'Initialize and protect instance state',
    explanation: 'A class combines state with methods that operate on it. Initialize fields so strict mode can prove they exist, and use a JavaScript #private field for runtime-enforced privacy.',
    context: 'Standalone main.ts compiled with --strict --target ES2022 to CommonJS, then run with Node.js supporting private fields.',
    code: `class Counter {
  #value = 0;
  readonly label: string;

  constructor(label: string) {
    this.label = label;
  }

  increment(): void {
    this.#value += 1;
  }

  get value(): number {
    return this.#value;
  }
}

const counter = new Counter('Visits');
counter.increment();
counter.increment();
console.log(counter.label + ': ' + counter.value);`,
    output: 'Visits: 2',
    pitfall: 'TypeScript private is primarily a type-checking restriction; #value is private at runtime. readonly label is still only a compile-time write restriction.',
    details: 'strictPropertyInitialization is satisfied by the #value initializer and the constructor assignment to label. The getter exposes a number without exposing a public setter.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/classes.html#member-visibility',
  },
  {
    id: 'typescript-class-interface-contract',
    topic: 'Classes',
    title: 'Implement a shared class contract',
    explanation: 'implements checks that class instances provide an interface shape. Consumers can depend on the interface instead of a particular class implementation.',
    context: 'Standalone main.ts using --strict --target ES2022 and the Getting Started CommonJS/Node.js setup.',
    code: `interface Printable {
  print(): string;
}

class Receipt implements Printable {
  constructor(private readonly amount: number) {}

  print(): string {
    return 'Paid $' + this.amount.toFixed(2);
  }
}

function render(item: Printable): void {
  console.log(item.print());
}

render(new Receipt(12.5));`,
    output: 'Paid $12.50',
    pitfall: 'implements does not supply method bodies or infer method parameter annotations for you. The class must implement and type its own members.',
    details: 'The constructor parameter property declares and initializes amount in one place. The Printable interface is erased, but the Receipt class and its print method exist at runtime.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/classes.html#implements-clauses',
  },
]
