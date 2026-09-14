import { defineEntries } from '../../content'

export const entries = defineEntries('Functions', [
  {
    id: 'javascript-function-defaults',
    title: 'Return a result and default an input',
    explanation: 'A function declaration names reusable instructions. Parameters receive inputs, and return supplies the result.',
    syntax: `function name(parameter = defaultValue) {
  return result;
}`,
    code: `function greet(name = 'friend') {
  return 'Hello, ' + name + '!';
}
console.log(greet());
console.log(greet('Ada'));
console.log(greet(undefined));
console.log(greet(null));`,
    output: 'Hello, friend!\nHello, Ada!\nHello, friend!\nHello, null!',
    pitfall: 'Defaults apply to omitted arguments and undefined, not null or empty text. A function without a returned value yields undefined.',
    details: 'Calling greet runs the body with a new local name binding. return ends the call and hands the string back to console.log; return itself does not print. Keep a return expression on the same line as return, or automatic semicolon insertion can cause an unintended undefined result.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters',
    keywords: ['function', 'parameter', 'argument', 'return', 'default'],
    exercise: 'Add a punctuation parameter defaulting to "!" and call greet with a question mark.',
    compatibility: 'Default parameters require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-functions-expressions-arrows',
    title: 'Store functions and write arrow returns',
    explanation: 'Function expressions and arrows are values that can be assigned to variables and called later.',
    syntax: `const fn = function (x) {
  return x;
};
const arrow = x => x;`,
    code: `const double = function (number) {
  return number * 2;
};
const triple = number => number * 3;
const makeItem = name => ({ name });
console.log(double(4), triple(4));
console.log(makeItem('tea').name);`,
    output: '8 12\ntea',
    pitfall: 'An arrow with a block body needs an explicit return. Wrap an object literal in parentheses for an implicit object return.',
    details: 'double holds an ordinary function expression, while triple holds an arrow with an expression body. The parentheses around { name } make it an object expression instead of a block. Unlike a function declaration, a const-assigned function cannot be called before its initialization.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions#function_body',
    keywords: ['function expression', 'arrow', 'implicit return', 'object literal'],
    exercise: 'Rewrite triple with braces and an explicit return, keeping the output identical.',
    compatibility: 'Arrow functions and property shorthand require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-functions-callbacks',
    title: 'Pass behavior as a callback',
    explanation: 'A callback is a function supplied to another function, which decides when to call it.',
    syntax: `function run(value, callback) {
  return callback(value);
}`,
    code: `function formatPrice(amount, formatter) {
  return formatter(amount);
}
const dollars = amount => '$' + amount.toFixed(2);
console.log(formatPrice(3, dollars));
console.log(formatPrice(3, amount => amount + ' credits'));`,
    output: '$3.00\n3 credits',
    pitfall: 'Pass dollars, not dollars(), when the receiver expects a function. A callback is not automatically asynchronous.',
    details: 'formatPrice calls the supplied formatter immediately with amount and returns its result. The first call reuses a named function value; the second supplies an inline arrow. Separating the value from formatting behavior makes the same function useful for multiple display rules without branching internally.',
    source: 'https://developer.mozilla.org/en-US/docs/Glossary/Callback_function',
    keywords: ['callback', 'higher-order function', 'function value', 'synchronous'],
    exercise: 'Pass a callback that returns the amount followed by " points".',
    compatibility: 'Arrow syntax requires ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-arrows-and-rest',
    title: 'Collect arguments with rest and expand with spread',
    explanation: 'A rest parameter gathers arguments into an array; spread expands an iterable into separate call arguments.',
    syntax: `function name(...values) {
  ...
};
name(...items);`,
    code: `function doubleScores(...scores) {
  return scores.map(score => score * 2);
}
console.log(doubleScores(2, 5).join(', '));
const scores = [3, 4];
console.log(doubleScores(...scores).join(', '));
console.log(doubleScores().length);`,
    output: '4, 10\n6, 8\n0',
    pitfall: 'A rest parameter must be last. Passing scores without ... would pass one array argument rather than two numbers.',
    details: 'Rest creates a real array, so array methods such as map are available. Each arrow invocation returns one doubled score. Spread in the second call sends 3 and 4 separately. With no arguments the rest array is empty and map returns an empty array as well.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters',
    keywords: ['rest', 'spread', 'arguments', 'map', 'arrow'],
    exercise: 'Add a third score to the array and predict the spread-call output.',
    compatibility: 'Rest parameters and iterable spread require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-functions-closures',
    title: 'Remember state with a closure',
    explanation: 'A returned function keeps access to the lexical bindings from the call that created it.',
    syntax: `function factory() {
  let state = initial;
  return () => ++state;
}`,
    code: `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const visits = makeCounter();
const orders = makeCounter();
console.log(visits());
console.log(visits());
console.log(orders());`,
    output: '1\n2\n1',
    pitfall: 'A closure retains access to a binding, not a frozen snapshot of its value. State persists between calls to the same returned function.',
    details: 'Each call to makeCounter creates a separate count binding. visits increments its retained count twice; orders has an independent count starting at zero. The outer call has finished, but its binding remains reachable through the returned arrow. This is useful for small private state without globals.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures#closure',
    keywords: ['closure', 'lexical scope', 'state', 'factory'],
    exercise: 'Accept a start parameter in makeCounter and create a counter that starts at 10.',
    compatibility: 'Closures are core JavaScript; arrow and let syntax require ES2015, within ES2022.',
  },
  {
    id: 'javascript-functions-arrow-this',
    title: 'Use lexical this in an arrow callback',
    explanation: 'An ordinary method gets this from its call receiver. An arrow inherits this from the surrounding scope.',
    syntax: `const object = {
  method() {
    return () => this.property;
  }
};`,
    code: `const shop = {
  name: 'Corner Shop',
  makeLabel() {
    return () => this.name;
  },
};
const label = shop.makeLabel();
console.log(label());
console.log(label.call({ name: 'Other Shop' }));
console.log(shop.makeLabel.call({ name: 'Other Shop' })());`,
    output: 'Corner Shop\nCorner Shop\nOther Shop',
    pitfall: 'Do not use an arrow as an object method when it needs receiver-based this. call, apply, and bind cannot replace an arrow\'s captured this.',
    details: 'Calling shop.makeLabel sets the ordinary method\'s this to shop. Its returned arrow retains that this even when call supplies another receiver. Calling the ordinary method with a different receiver creates a new arrow capturing that receiver. Arrows also lack their own arguments and cannot be used as constructors.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions#cannot_be_used_as_methods',
    keywords: ['arrow', 'this', 'method', 'lexical this', 'call'],
    exercise: 'Change shop.name after creating label and predict label(), remembering that the object was captured, not its name string.',
    compatibility: 'Arrow functions and method shorthand require ES2015; supported by ES2022.',
  },
])
