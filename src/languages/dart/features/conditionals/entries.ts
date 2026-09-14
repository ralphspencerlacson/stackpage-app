import { defineEntries } from '../../content'

export const entries = defineEntries('Conditionals', [
  {
    id: 'dart-conditionals-if',
    title: 'Branch with if and else',
    explanation: 'if executes a block when its bool condition is true. else if tests another condition only after earlier branches failed; else handles what remains.',
    syntax: `if (condition) {
  ...
} else if (other) {
  ...
} else {
  ...
}`,
    code: `void main() {
  final score = 75;
  if (score >= 90) {
    print('Excellent');
  } else if (score >= 60) {
    print('Pass');
  } else {
    print('Try again');
  }
}`,
    output: 'Pass',
    pitfall: 'Conditions must be bool. if (score) and if (text) are invalid; Dart has no JavaScript truthiness.',
    details: '75 fails the first comparison and passes the second, so exactly one block runs. Put the most restrictive threshold first or a broader earlier branch may capture values intended for a later branch.',
    source: 'https://dart.dev/language/branches#if',
    keywords: ['if', 'else', 'bool', 'branch'],
    exercise: 'Test boundary values 59, 60, 89, and 90 and predict their labels.',
  },
  {
    id: 'dart-conditionals-ternary',
    title: 'Choose a value with a conditional expression',
    explanation: 'The ternary operator chooses one of two expressions using a bool condition. Unlike an if statement, it produces a value that can initialize a variable.',
    syntax: 'condition ? valueIfTrue : valueIfFalse',
    code: `void main() {
  final count = 1;
  final label = count == 1 ? 'item' : 'items';
  print('$count $label');
}`,
    output: '1 item',
    pitfall: 'Only the selected expression is evaluated. Avoid nested ternaries for complex decisions; if/else is usually easier to read.',
    details: 'The equality test returns true and selects the singular string. Both alternatives are String values, so label is inferred as String. This operator checks a condition; ?? instead checks whether a value is null.',
    source: 'https://dart.dev/language/operators#conditional-expressions',
    keywords: ['ternary', '?:', 'conditional expression'],
    exercise: 'Set count to 0 and then 2, checking that both select items.',
  },
  {
    id: 'dart-conditionals-switch-statement',
    title: 'Dispatch using a switch statement',
    explanation: 'A switch statement matches a value against cases. Dart 3 ends a non-empty case automatically, so ordinary cases do not need break.',
    syntax: `switch (value) {
  case pattern:
    statements;
  default:
    statements;
}`,
    code: `void main() {
  final command = 'save';
  switch (command) {
    case 'open':
      print('Opening');
    case 'save':
      print('Saving');
    default:
      print('Unknown command');
  }
}`,
    output: 'Saving',
    pitfall: 'Do not assume JavaScript fall-through. After the save case runs, Dart does not also run default.',
    details: 'The switch evaluates command once and selects its matching constant pattern. default catches unmatched commands. Empty cases can share a body, but non-empty cases here are independent.',
    source: 'https://dart.dev/language/branches#switch-statements',
    keywords: ['switch', 'case', 'default', 'Dart 3'],
    exercise: 'Add a close case, then test an unknown command to exercise default.',
  },
  {
    id: 'dart-conditionals-switch-expression',
    title: 'Return a value from a switch expression',
    explanation: 'Dart 3 switch expressions map matching patterns to values. Relational patterns can describe ranges, and the wildcard _ provides a final fallback.',
    syntax: `final result = switch (value) {
  pattern => expression,
  _ => fallback
};`,
    code: `void main() {
  final score = 82;
  final grade = switch (score) {
    >= 90 => 'A',
    >= 60 => 'Pass',
    _ => 'Retry',
  };
  print(grade);
}`,
    output: 'Pass',
    pitfall: 'A switch expression must cover every possible input. Its arms use => and commas, not case labels and statement blocks.',
    details: 'The first matching arm wins. 82 is below 90 but at least 60, so grade receives Pass. The wildcard makes the expression exhaustive even for negative scores; validate input separately if those are invalid.',
    source: 'https://dart.dev/language/branches#switch-expressions',
    keywords: ['switch expression', 'pattern', 'exhaustive', 'wildcard'],
    exercise: 'Insert a >= 80 arm before >= 60 and verify which arm now matches.',
  },
  {
    id: 'dart-conditionals-guard',
    title: 'Exit early to handle missing input',
    explanation: 'A guard clause returns before the main work when input is unsuitable. Checking null and returning lets Dart promote the remaining local value to a non-nullable type.',
    syntax: `if (value == null) {
  return;
}`,
    code: `void greet(String? name) {
  if (name == null) {
    print('Missing name');
    return;
  }
  print('Hello, \${name.toUpperCase()}');
}

void main() {
  greet(null);
  greet('Ada');
}`,
    output: 'Missing name\nHello, ADA',
    pitfall: 'return exits the current function, not the entire program. A non-null string can still be empty or whitespace and may need separate validation.',
    details: 'The null call ends before the method access. On the other path, name must be String, so no ! assertion is needed. The second call still runs because returning from greet gives control back to main.',
    source: 'https://dart.dev/null-safety/understanding-null-safety#reachability-analysis',
    keywords: ['guard clause', 'return', 'promotion', 'null check'],
    exercise: 'Add a second guard for name.trim().isEmpty and test whitespace input.',
  },
])
