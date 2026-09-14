import { defineEntries } from '../../content'

export const entries = defineEntries('Variables', [
  {
    id: 'typescript-variables-inference',
    title: 'Infer a variable type from its initial value',
    explanation: 'JavaScript let creates a reassignable binding. TypeScript also uses the initializer to infer a type, so omitting an annotation does not mean omitting type checking.',
    syntax: 'let name = initialValue;',
    code: `let score = 10;
score = score + 5;
const player = 'Ada';
console.log(player + ': ' + score);`,
    output: 'Ada: 15',
    pitfall: 'score is a number, not any. Assigning text to it would be a compile-time error, even though JavaScript itself would allow that assignment.',
    details: 'The numeric initializer gives score the type number. Reassignment changes its value to 15 without changing that type. The const binding player is never reassigned. At runtime this is ordinary JavaScript: inference adds no checks or conversion code.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-annotations-on-variables',
    keywords: ['let', 'const', 'inference', 'reassignment'],
    exercise: 'Start score at 20 and add 2. Then try assigning a string and inspect the separate Playground type error.',
  },
  {
    id: 'typescript-variables-annotations',
    title: 'Annotate a binding when its intent needs spelling out',
    explanation: 'Write a colon and a type after a variable name to describe its allowed values. An annotation is especially useful when a value will be assigned later or may have more than one shape.',
    syntax: 'let name: Type = value;',
    code: `let attempts: number = 0;
let statusText: string;
attempts += 1;
statusText = 'ready';
console.log(statusText + ': ' + attempts);`,
    output: 'ready: 1',
    pitfall: 'Use lowercase number and string, not boxed Number and String. An annotation does not initialize a variable or convert an incoming value.',
    details: 'attempts has an explicit number annotation, although inference would suffice here. statusText is declared without an initializer and assigned before it is read. TypeScript checks that every assignment fits the declared type; both annotations disappear from the emitted JavaScript.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#the-primitives-string-number-and-boolean',
    keywords: ['annotation', 'number', 'string', 'initialization'],
    exercise: 'Add an explicitly annotated boolean named ready and print its initial value.',
  },
  {
    id: 'typescript-variables-literal-widening',
    title: 'Distinguish literal types from widened types',
    explanation: 'A const primitive can retain a single literal type, while a mutable let generally widens to a primitive type. Mutable object properties also widen even when the object binding is const.',
    syntax: `const fixed = 'value';
let flexible = 'value';
const precise = { key: 'value' } as const;`,
    code: `const fixed = 'draft';
let flexible = 'draft';
flexible = 'published';
const ordinary = { state: 'draft' };
ordinary.state = 'review';
const precise = { state: 'draft' } as const;
console.log(fixed + ' / ' + flexible);
console.log(ordinary.state + ' / ' + precise.state);`,
    output: 'draft / published\nreview / draft',
    pitfall: 'as const preserves literal types and marks object properties readonly for type checking. It is not Object.freeze and performs no runtime validation or freezing.',
    details: 'fixed has the literal type "draft", whereas flexible has type string. ordinary.state is also string because the property may change. precise.state is readonly and has type "draft" due to the const assertion. These differences affect accepted edits, not how the printed strings behave.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-inference',
    keywords: ['literal widening', 'const', 'as const', 'readonly'],
    exercise: 'Hover over all four state values in the Playground. Try assigning "review" to precise.state and explain the diagnostic.',
  },
  {
    id: 'typescript-variables-block-scope',
    title: 'Keep let and const inside their block scope',
    explanation: 'Braces create a block scope for let and const. An inner binding can have the same name as an outer one without replacing the outer value, though distinct names are usually clearer.',
    syntax: `let value = outer;
{
  const value = inner;
}`,
    code: `let count = 1;
if (count === 1) {
  const count = 2;
  console.log('inside: ' + count);
}
count += 2;
console.log('outside: ' + count);`,
    output: 'inside: 2\noutside: 3',
    pitfall: 'Shadowing can make code harder to follow. Unlike let and const, var is function-scoped; do not assume all declarations have the same scope.',
    details: 'The condition reads the outer count, which is 1. Inside the braces, a new count shadows it and prints 2. Once the block ends, the outer count is still 1; adding 2 produces 3. A block-scoped name cannot be used before its declaration, even from within that block.',
    source: 'https://www.typescriptlang.org/docs/handbook/variable-declarations.html#block-scoping',
    keywords: ['scope', 'block', 'shadowing', 'let'],
    exercise: 'Rename the inner count to innerCount and verify that the output remains unchanged.',
  },
  {
    id: 'typescript-variables-const-mutation',
    title: 'Separate a constant binding from mutable contents',
    explanation: 'const prevents rebinding a name. It does not prevent edits to the object or array that the name references. TypeScript follows this JavaScript behavior unless a readonly type restricts writes.',
    syntax: `const object = { property: value };
object.property = nextValue;`,
    code: `const cart = { items: 1 };
const sameCart = cart;
cart.items += 1;
const labels: string[] = ['book'];
labels.push('pen');
console.log(sameCart.items);
console.log(labels.join(', '));`,
    output: '2\nbook, pen',
    pitfall: 'const is not deep immutability. Both aliases reference the same cart, so a property edit is visible through either name.',
    details: 'The bindings cart and labels keep their original references. Mutating cart.items changes the existing object; sameCart observes 2 because no copy was made. push changes the existing array. Reassigning cart itself would be rejected, but these content edits are allowed.',
    source: 'https://www.typescriptlang.org/docs/handbook/variable-declarations.html#const-declarations',
    keywords: ['const', 'reference', 'mutation', 'alias'],
    exercise: 'Add another alias for labels and use it to push "pad". Predict the output before running.',
  },
])
