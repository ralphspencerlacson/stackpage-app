import { defineEntries } from '../../content'

export const entries = defineEntries('Functions', [
  {
    id: 'dart-functions-declaration',
    title: 'Declare typed inputs and a return value',
    explanation: 'A function packages reusable work. Write the return type before its name and parameter types inside parentheses; return supplies a result to the caller.',
    syntax: `ReturnType name(Type parameter) {
  return expression;
}`,
    code: `int add(int left, int right) {
  return left + right;
}

void main() {
  final total = add(2, 3);
  print(total);
}`,
    output: '5',
    pitfall: 'A non-nullable int-returning function must produce an int on every reachable path. Printing a value is not the same as returning it.',
    details: 'Both positional arguments are required and matched in order. add returns five, and main prints it. void main() is the program entry point and does not provide a useful return value.',
    source: 'https://dart.dev/language/functions',
    keywords: ['function', 'return', 'parameter', 'void main'],
    exercise: 'Add a multiply function with two int parameters and print multiply(4, 5).',
  },
  {
    id: 'dart-functions-arrow',
    title: 'Use an arrow for one expression',
    explanation: 'The => form is shorthand for a function body that returns one expression. It supports the same parameter and return types as a block-bodied function.',
    syntax: 'ReturnType name(Type parameter) => expression;',
    code: `int square(int value) => value * value;

void main() {
  print(square(4));
}`,
    output: '16',
    pitfall: 'Dart arrow bodies contain an expression, not a statement block. => { ... } is not the JavaScript syntax for a multi-statement arrow function body.',
    details: 'square computes and returns the multiplication directly. Use braces and an explicit return when the function needs local statements. A conditional expression can appear after =>, but an if statement cannot.',
    source: 'https://dart.dev/language/functions',
    keywords: ['=>', 'arrow', 'expression body', 'return'],
    exercise: 'Write bool isEven(int value) with an arrow body using value % 2 == 0.',
  },
  {
    id: 'dart-functions-optional-positional',
    title: 'Supply optional positional defaults',
    explanation: 'Square brackets mark optional positional parameters at the end of a parameter list. A default is used when the caller omits that position.',
    syntax: `String greet(String name, [String prefix = 'Hello']) {
  ...
}`,
    code: `String greet(String name, [String prefix = 'Hello']) {
  return '$prefix, $name';
}

void main() {
  print(greet('Ada'));
  print(greet('Lin', 'Welcome'));
}`,
    output: 'Hello, Ada\nWelcome, Lin',
    pitfall: 'Default parameter values must be compile-time constants. Without a default, an optional parameter generally needs a nullable type because its default is null.',
    details: 'name remains required. The first call omits prefix and uses Hello; the second supplies Welcome in that position. Dart does not let one function declaration combine optional positional and named parameter groups.',
    source: 'https://dart.dev/language/functions#optional-positional-parameters',
    keywords: ['optional positional', 'default', 'parameters', '[]'],
    exercise: 'Add an optional punctuation parameter after prefix and pass all positions to select an exclamation mark.',
  },
  {
    id: 'dart-functions-named',
    title: 'Make named arguments explicit with required',
    explanation: 'Braces declare named parameters, passed using name: value at the call site. required makes a named argument mandatory; other non-nullable named parameters need defaults.',
    syntax: `void function({required String name, bool enabled = true}) {
  ...
}`,
    code: `String label({required String name, int count = 1}) {
  return '$name x$count';
}

void main() {
  print(label(name: 'Book'));
  print(label(count: 3, name: 'Pen'));
}`,
    output: 'Book x1\nPen x3',
    pitfall: 'This is not JavaScript object destructuring: the caller passes named arguments, not a Map. required enforces presence, while the type separately determines whether null is allowed.',
    details: 'Named argument order is flexible. Omitting name is an analyzer error; omitting count selects one. A required String? parameter would still have to be supplied, but could explicitly receive null.',
    source: 'https://dart.dev/language/functions#named-parameters',
    keywords: ['named parameters', 'required', 'default', 'nullability'],
    exercise: 'Add a named bool uppercase = false and use it to choose the name formatting.',
  },
  {
    id: 'dart-functions-closures',
    title: 'Pass functions and capture local state',
    explanation: 'Functions are values that can be stored, passed, and returned. A closure retains access to variables in the scope where it was created.',
    syntax: `int Function() makeCounter() {
  ...
  return () => ...;
}`,
    code: `int Function() makeCounter() {
  var count = 0;
  return () => ++count;
}

void main() {
  final next = makeCounter();
  final other = makeCounter();
  print(next());
  print(next());
  print(other());
}`,
    output: '1\n2\n1',
    pitfall: 'A closure captures the variable, not a permanently frozen snapshot. Each call to makeCounter creates separate state, but repeated calls to the same closure share it.',
    details: 'int Function() describes a no-argument function returning int. Prefix ++ updates count before returning it. The captured count survives makeCounter returning, while other owns a different count.',
    source: 'https://dart.dev/language/functions#lexical-closures',
    keywords: ['closure', 'Function', 'callback', 'lexical scope'],
    exercise: 'Call other twice more and predict its independent counter values.',
  },
])
