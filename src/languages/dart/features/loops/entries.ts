import { defineEntries } from '../../content'

export const entries = defineEntries('Loops', [
  {
    id: 'dart-loops-for',
    title: 'Count with a for loop',
    explanation: 'A for loop combines initialization, a bool continuation test, and an update. The test runs before each iteration, and the update runs after the body.',
    syntax: `for (var i = 0; i < limit; i++) {
  ...
}`,
    code: `void main() {
  for (var i = 0; i < 3; i++) {
    print(i);
  }
}`,
    output: '0\n1\n2',
    pitfall: 'Using <= instead of < adds an iteration. For List indexing, index == length is already out of range.',
    details: 'i is a block-scoped int inferred from zero. After printing two it increments to three, the comparison fails, and the loop ends. If the initial test is false, the body never runs.',
    source: 'https://dart.dev/language/loops#for-loops',
    keywords: ['for', 'counter', 'iteration', 'index'],
    exercise: 'Count from 1 through 5 inclusive, then change the update to count by twos.',
  },
  {
    id: 'dart-loops-for-in',
    title: 'Read iterable elements with for-in',
    explanation: 'for-in visits the elements of an Iterable, such as a List, without maintaining an index. final gives each iteration a binding you do not reassign.',
    syntax: `for (final element in iterable) {
  ...
}`,
    code: `void main() {
  final names = <String>['Ada', 'Lin'];
  for (final name in names) {
    print('Hello, $name');
  }
}`,
    output: 'Hello, Ada\nHello, Lin',
    pitfall: 'Dart for-in reads values, not JavaScript for-in property keys. Do not add or remove elements from the source List while iterating it.',
    details: 'The List yields its strings in index order. name is inferred as String, so string operations are checked statically. Structural changes during iteration can throw ConcurrentModificationError; collect edits or iterate a copy instead.',
    source: 'https://dart.dev/language/loops#for-loops',
    keywords: ['for-in', 'Iterable', 'List', 'iteration'],
    exercise: 'Add Grace to the List and print each name in uppercase inside the loop.',
  },
  {
    id: 'dart-loops-while',
    title: 'Repeat while a condition holds',
    explanation: 'while checks a bool condition before each iteration. It is useful when repetition depends on changing state rather than a fixed collection.',
    syntax: `while (condition) {
  ...
}`,
    code: `void main() {
  var remaining = 3;
  while (remaining > 0) {
    print(remaining);
    remaining--;
  }
  print('Go');
}`,
    output: '3\n2\n1\nGo',
    pitfall: 'Forgetting to update the state can create an infinite loop. Dart will not treat a nonzero integer as a true condition.',
    details: 'Each iteration reduces remaining, guaranteeing termination for this initial value. When it becomes zero the test fails. Starting at zero skips the body and prints only Go.',
    source: 'https://dart.dev/language/loops#while-and-do-while',
    keywords: ['while', 'condition', 'termination', 'countdown'],
    exercise: 'Start at zero and predict the output, then restore three and decrement by two.',
  },
  {
    id: 'dart-loops-do-while',
    title: 'Run at least once with do-while',
    explanation: 'do-while places the condition after the body, so the first iteration always runs. Later iterations happen only while the bool condition is true.',
    syntax: `do {
  ...
} while (condition);`,
    code: `void main() {
  var attempts = 0;
  do {
    attempts++;
    print('Attempt $attempts');
  } while (attempts < 1);
}`,
    output: 'Attempt 1',
    pitfall: 'The trailing semicolon is required. Do not use do-while when the operation must be skipped if the initial state is unsuitable.',
    details: 'The body increments attempts to one before the condition is tested, so the test is immediately false. This structure suits actions that must occur before their continuation condition can be assessed.',
    source: 'https://dart.dev/language/loops#while-and-do-while',
    keywords: ['do', 'while', 'attempt', 'post-test'],
    exercise: 'Change the limit to 3 and verify that three attempts are printed.',
  },
  {
    id: 'dart-loops-break-continue',
    title: 'Skip or stop iterations explicitly',
    explanation: 'continue skips the rest of the current iteration. break exits the nearest enclosing loop entirely and resumes after it.',
    syntax: `if (skip) continue;
if (stop) break;`,
    code: `void main() {
  for (final number in [1, 2, 3, 4, 5]) {
    if (number == 2) continue;
    if (number == 4) break;
    print(number);
  }
  print('Done');
}`,
    output: '1\n3\nDone',
    pitfall: 'return would exit the whole function. A return inside a forEach callback only exits that callback; use a loop when you need break or continue.',
    details: 'Two is skipped without ending iteration. Four ends the loop before it can print, so five is never visited. Done still runs after the break.',
    source: 'https://dart.dev/language/loops#break-and-continue',
    keywords: ['break', 'continue', 'return', 'forEach'],
    exercise: 'Move the break condition to 5 and predict which additional number is printed.',
  },
])
