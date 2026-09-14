import { defineEntries } from '../../content'

export const entries = defineEntries('Functions', [
  {
    id: 'typescript-functions-parameters-return',
    title: 'Type parameters and choose inferred or explicit returns',
    explanation: 'Function parameters need useful types when there is no surrounding context to infer them. TypeScript can usually infer a return type, while an explicit return annotation documents and checks a public contract.',
    syntax: `function name(parameter: Type): ReturnType {
  return expression;
}`,
    code: `function add(left: number, right: number): number {
  return left + right;
}
function double(value: number) {
  return value * 2;
}
console.log(add(2, 3));
console.log(double(4));`,
    output: '5\n8',
    pitfall: 'strict enables noImplicitAny, so an untyped standalone parameter is not silently accepted. An annotated number parameter does not validate calls made by untyped JavaScript.',
    details: 'add explicitly promises a number result, and its return expression satisfies that promise. double has the inferred return type number because multiplication produces a number. Both functions execute as ordinary JavaScript after the annotations are removed.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions',
    keywords: ['function', 'parameter', 'return type', 'inference', 'noImplicitAny'],
    exercise: 'Give double an explicit number return annotation, then try returning text to observe the diagnostic.',
  },
  {
    id: 'typescript-functions-default-optional',
    title: 'Distinguish default and optional parameters',
    explanation: 'A default parameter supplies a value for an omitted or undefined argument. An optional parameter can be omitted but remains possibly undefined inside the function until handled.',
    syntax: `function name(required: Type, defaulted = value, optional?: Type) {
  ...
}`,
    code: `function greet(name = 'Guest', suffix?: string): string {
  return 'Hello, ' + name + (suffix ?? '!');
}
console.log(greet());
console.log(greet('Ada', '.'));
console.log(greet(undefined, '?'));`,
    output: 'Hello, Guest!\nHello, Ada.\nHello, Guest?',
    pitfall: 'Defaults do not apply to null. Under strict checking, null is rejected here because the parameter types do not include it.',
    details: 'name is inferred as string within the body because its default handles undefined. suffix has type string | undefined and uses a nullish fallback. The third call deliberately passes undefined to select the name default while supplying the second argument.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters',
    keywords: ['default parameter', 'optional parameter', 'undefined', '??'],
    exercise: 'Pass an empty string as suffix and explain why no punctuation is added.',
  },
  {
    id: 'typescript-functions-rest',
    title: 'Collect any number of arguments with a typed rest parameter',
    explanation: 'A rest parameter gathers remaining arguments into an array. Its array element type checks every supplied argument, including calls with no remaining arguments.',
    syntax: `function name(...values: number[]): number {
  ...
}`,
    code: `function total(...prices: number[]): number {
  let sum = 0;
  for (const price of prices) {
    sum += price;
  }
  return sum;
}
const basket: number[] = [2, 3, 5];
console.log(total());
console.log(total(4, 6));
console.log(total(...basket));`,
    output: '0\n10\n10',
    pitfall: 'The rest parameter must come last and describes an array, not a single number. Rest collects arguments; spread at a call site expands an iterable into arguments.',
    details: 'An empty call creates an empty prices array and leaves sum at zero. Two arguments become [4, 6]. Spreading basket sends three separate numeric arguments that rest collects again. The for...of loop uses values directly, so no unchecked indexed read is needed.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments',
    keywords: ['rest parameter', 'spread', 'array', 'variadic'],
    exercise: 'Add total(1, 2, 3, 4) and then try a string argument in the type checker.',
  },
  {
    id: 'typescript-functions-callback',
    title: 'Give callbacks a function-type contract',
    explanation: 'A function type describes the arguments a callback receives and the value it returns. Arrow functions passed in that context get their parameter types inferred from the contract.',
    syntax: 'type Callback = (value: number) => string;',
    code: `type Formatter = (value: number) => string;
function showPrice(price: number, format: Formatter): void {
  console.log(format(price));
}
showPrice(5, value => '$' + value.toFixed(2));
showPrice(5, value => value + ' credits');`,
    output: '$5.00\n5 credits',
    pitfall: 'Do not mark callback parameters optional simply because a callback may ignore them. Optional would mean the caller may invoke that callback without the value.',
    details: 'Formatter is an erased type alias, not an executable function. showPrice actually calls its format argument with the price. Each arrow parameter is contextually typed as number, and each arrow returns string. showPrice returns no useful value, so its result type is void.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#function-type-expressions',
    keywords: ['callback', 'arrow function', 'contextual typing', 'void'],
    exercise: 'Write a third formatter that doubles the price before converting it to text.',
  },
  {
    id: 'typescript-functions-arrow-closure',
    title: 'Return an arrow function that remembers a value',
    explanation: 'Functions are values and can be returned from other functions. A closure retains access to bindings from its creation scope even after the outer call has completed.',
    syntax: `function make(value: number): (input: number) => number {
  return input => input + value;
}`,
    code: `function makeMultiplier(factor: number): (value: number) => number {
  return value => value * factor;
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log(double(4));
console.log(triple(4));`,
    output: '8\n12',
    pitfall: 'Closures retain bindings, not automatic snapshots of all mutable state. Changing a captured mutable binding can affect later calls.',
    details: 'Each call to makeMultiplier creates a separate factor binding. The returned arrows retain their respective factors, 2 and 3. The return annotation supplies contextual typing for value as number. Calling double and triple later executes those stored functions with the new argument 4.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures#closure',
    keywords: ['arrow function', 'closure', 'function value', 'return'],
    exercise: 'Create a multiplier with factor 10 and call it with 6 without changing either existing function.',
  },
])
