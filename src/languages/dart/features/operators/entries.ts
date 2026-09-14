import { defineEntries } from '../../content'

export const entries = defineEntries('Operators', [
  {
    id: 'dart-operators-arithmetic',
    title: 'Distinguish division, truncation, and modulo',
    explanation: '/ performs division with a double result. ~/ divides and truncates toward zero. % computes a non-negative Euclidean modulo for these integer operands.',
    syntax: `a / b;
a ~/ b;
a % b;`,
    code: `void main() {
  print(7 / 2);
  print(7 ~/ 2);
  print(-7 ~/ 2);
  print(-7 % 2);
}`,
    output: '3.5\n3\n-3\n1',
    pitfall: '~/ is not floor division for negative results, and Dart % differs from JavaScript remainder for negative dividends.',
    details: 'Truncating -3.5 toward zero gives -3. Modulo with divisor 2 gives a result in the interval from zero inclusive to two exclusive. Avoid zero divisors; different numeric operations have different failure or infinity behavior.',
    source: 'https://dart.dev/language/operators#arithmetic-operators',
    keywords: ['/', '~/', '%', 'division', 'modulo'],
    exercise: 'Predict the four results for 9 and -9 with divisor 4 before running.',
  },
  {
    id: 'dart-operators-comparison',
    title: 'Compare values without coercion',
    explanation: 'Comparison operators return bool. == asks for equality, != negates equality, and relational operators compare ordered values such as numbers.',
    syntax: `a == b;
a != b;
a >= b;`,
    code: `void main() {
  Object number = 3;
  Object text = '3';
  print(number == text);
  print(3 == 3.0);
  print(4 >= 3);
}`,
    output: 'false\ntrue\ntrue',
    pitfall: 'There is no === operator. == does not parse strings, and classes may define their own equality; ordinary Lists do not compare elements structurally.',
    details: 'The string and number remain different values. Numeric equality can be true across int and double for the same numeric value. For object identity use identical rather than assuming every == implementation checks identity.',
    source: 'https://dart.dev/language/operators#equality-and-relational-operators',
    keywords: ['==', '!=', 'comparison', 'equality'],
    exercise: 'Compare two separately created lists containing 1 and explain the false result.',
  },
  {
    id: 'dart-operators-logical',
    title: 'Combine bool conditions with short-circuiting',
    explanation: '&& requires both conditions to be true; || requires at least one. They evaluate the right side only when needed. ! negates a bool.',
    syntax: `conditionA && conditionB;
conditionA || conditionB;
!condition;`,
    code: `bool checkStock() {
  print('Checked stock');
  return true;
}

void main() {
  bool signedIn = false;
  print(signedIn && checkStock());
  print(!signedIn || checkStock());
}`,
    output: 'false\ntrue',
    pitfall: 'These operators require bool operands and produce bool results, not JavaScript-style truthy values or selected operand values.',
    details: 'Neither expression calls checkStock: false already decides &&, and true already decides ||. Short-circuiting can guard an unsafe operation, but avoid hiding essential side effects on the right side.',
    source: 'https://dart.dev/language/operators#logical-operators',
    keywords: ['&&', '||', '!', 'short-circuit', 'bool'],
    exercise: 'Set signedIn to true and predict where Checked stock appears.',
  },
  {
    id: 'dart-operators-null-aware',
    title: 'Provide null-aware access and defaults',
    explanation: '?. accesses a member only when the receiver is non-null. ?? selects a fallback for null. ??= assigns a default only if the existing value is null.',
    syntax: `value?.member;
value ?? fallback;
value ??= fallback;`,
    code: `void display(String? name) {
  print(name?.length ?? 0);
  name ??= 'Guest';
  print(name);
}

void main() {
  display(null);
  display('');
}`,
    output: '0\nGuest\n0\n',
    pitfall: 'Null-aware defaults do not replace an empty string, false, or zero. The last print emits an empty line because an empty string is present.',
    details: 'For null, ?. produces null instead of calling length, then ?? supplies zero. ??= updates the local parameter, not a variable in the caller. For empty text length is zero and the text is preserved.',
    source: 'https://dart.dev/language/operators#conditional-expressions',
    keywords: ['?.', '??', '??=', 'null-aware'],
    exercise: 'Call display with Ada and predict both lines. Replace the final print with brackets around the name to expose empty text.',
  },
  {
    id: 'dart-operators-cascade',
    title: 'Apply several operations with a cascade',
    explanation: 'A cascade uses .. to perform multiple operations on the same receiver. The whole cascade evaluates to that receiver, regardless of each method return value.',
    syntax: 'receiver..operation()..property = value;',
    code: `void main() {
  final numbers = <int>[]
    ..add(3)
    ..add(1)
    ..sort();
  print(numbers);
}`,
    output: '[1, 3]',
    pitfall: 'This is not ordinary method chaining: List.add and sort return void. With single dots their return values cannot serve as the next List receiver.',
    details: 'The empty List is created once, receives both additions, and is sorted in place. The final variable receives that List, not the result of sort. Cascades mutate their receiver; they do not automatically copy it.',
    source: 'https://dart.dev/language/operators#cascade-notation',
    keywords: ['cascade', '..', 'mutation', 'receiver'],
    exercise: 'Add 2 in the cascade and verify the sorted list becomes [1, 2, 3].',
  },
])
