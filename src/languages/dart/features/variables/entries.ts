import { defineEntries } from '../../content'

export const entries = defineEntries('Variables', [
  {
    id: 'dart-variables-var',
    title: 'Infer a stable type with var',
    explanation: 'var asks Dart to infer a static type from the initializer. The value can change, but the inferred type does not change with each assignment.',
    syntax: 'var name = value;',
    code: `void main() {
  var score = 10;
  score += 5;
  print(score);
}`,
    output: '15',
    pitfall: 'var is not JavaScript var: Dart locals are lexically scoped, and assigning a String to this int variable is a compile-time error.',
    details: 'The integer literal makes score an int. += reads the old value, adds five, and assigns the result. Prefer an initializer: var without one can infer dynamic and lose useful static checks.',
    source: 'https://dart.dev/language/variables',
    keywords: ['var', 'inference', 'int', 'scope'],
    exercise: 'Start score at 20 and add 2. Then try assigning text and inspect the analyzer error.',
  },
  {
    id: 'dart-variables-explicit',
    title: 'Declare and initialize an explicit type',
    explanation: 'An explicit type states what values a variable accepts. A non-nullable local can be declared before its value is known, provided every path assigns it before use.',
    syntax: `Type name;
name = value;`,
    code: `void main() {
  String message;
  int attempts = 0;
  message = 'ready';
  attempts++;
  print('$message: $attempts');
}`,
    output: 'ready: 1',
    pitfall: 'A type annotation does not supply a default value for a non-nullable local. Reading message before assignment is rejected.',
    details: 'Dart writes the type before the name, not after a colon. Definite-assignment analysis proves message has a value at print. String and int are types, not conversion requests.',
    source: 'https://dart.dev/language/variables#default-value',
    keywords: ['declaration', 'initialization', 'String', 'int'],
    exercise: 'Add a bool ready, assign true before printing it, then remove that assignment to see the diagnostic.',
  },
  {
    id: 'dart-variables-final',
    title: 'Use final for a binding assigned once',
    explanation: 'final prevents reassignment of a variable, but does not freeze the referenced object. Its value may be computed at runtime.',
    syntax: 'final name = expression;',
    code: `void main() {
  final names = <String>['Ada'];
  names.add('Lin');
  print(names);
}`,
    output: '[Ada, Lin]',
    pitfall: 'A final List can still grow and change elements. Replacing names with a different List is the forbidden operation.',
    details: 'The binding keeps one reference throughout its lifetime. add mutates the object at that reference. Use final for values you do not rebind and const or an unmodifiable collection when mutation must also be restricted.',
    source: 'https://dart.dev/language/variables#final-and-const',
    keywords: ['final', 'binding', 'mutation', 'reference'],
    exercise: 'Change names[0] to Grace and print again. Separately try rebinding names and inspect the error.',
  },
  {
    id: 'dart-variables-const',
    title: 'Create compile-time constants with const',
    explanation: 'const requires a compile-time constant expression and creates a final binding. A constant collection cannot be changed, unlike a mutable collection held by final.',
    syntax: 'const name = constantExpression;',
    code: `void main() {
  const secondsPerMinute = 60;
  const secondsPerHour = secondsPerMinute * 60;
  const units = <String>['second', 'minute'];
  print(secondsPerHour);
  print(units);
}`,
    output: '3600\n[second, minute]',
    pitfall: 'Dart const is not JavaScript const. Runtime calls such as DateTime.now() cannot initialize a const variable; use final instead.',
    details: 'The multiplication uses only constants and is evaluated as a constant expression. The list initializer is implicitly constant in this context. Attempting units.add at runtime throws because the list is unmodifiable.',
    source: 'https://dart.dev/language/variables#final-and-const',
    keywords: ['const', 'compile-time', 'immutable', 'final'],
    exercise: 'Define a constant secondsPerDay using secondsPerHour and print 86400.',
  },
  {
    id: 'dart-variables-late',
    title: 'Defer initialization with late',
    explanation: 'late allows a non-nullable variable to be initialized after declaration when you take responsibility for assigning it before a read. late final additionally permits only one assignment.',
    syntax: `late final Type name;
name = value;`,
    code: `void main() {
  late final String greeting;
  greeting = 'Hello, Ada';
  print(greeting);
}`,
    output: 'Hello, Ada',
    pitfall: 'late does not mean nullable or automatically initialized. A read before assignment can throw LateInitializationError; it is not a substitute for careful initialization.',
    details: 'The example assigns before printing, so the read is safe. Ordinary locals often work without late because of definite-assignment analysis. A late variable with an initializer evaluates that initializer lazily on its first read.',
    source: 'https://dart.dev/language/variables#late-variables',
    keywords: ['late', 'late final', 'initialization', 'null safety'],
    exercise: 'Remove the assignment and observe the diagnostic or initialization error. Restore it before using this pattern.',
  },
])
