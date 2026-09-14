import { defineEntries } from '../../content'

export const entries = defineEntries('Classes and Objects', [
  {
    id: 'dart-objects-class',
    title: 'Create class instances with typed fields',
    explanation: 'A class defines a type with fields and behavior. Its constructor creates instances and initializes their state; initializing formals such as this.name assign constructor arguments to fields.',
    syntax: `class Person {
  final String name;
  Person(this.name);
}`,
    code: `class Person {
  final String name;
  int age;

  Person(this.name, this.age);
}

void main() {
  final person = Person('Ada', 30);
  person.age++;
  print('\${person.name}: \${person.age}');
}`,
    output: 'Ada: 31',
    pitfall: 'Dart instances do not accept arbitrary new properties like JavaScript objects. All non-nullable fields must be initialized, and a final field cannot be reassigned.',
    details: 'The constructor initializes both fields before use. The person binding is final, but age is a mutable field. new is optional and normally omitted. Printing fields gives meaningful output without relying on the default instance toString.',
    source: 'https://dart.dev/language/classes#instance-variables',
    keywords: ['class', 'instance', 'field', 'constructor', 'this'],
    exercise: 'Add a final String city field and update the constructor and printed summary.',
  },
  {
    id: 'dart-objects-methods',
    title: 'Expose behavior through methods and getters',
    explanation: 'Instance methods work with an object\'s fields. A getter computes a property-like value and is read without parentheses.',
    syntax: `ReturnType method() {
  ...
}
ReturnType get property => expression;`,
    code: `class Counter {
  int value = 0;

  void increment() {
    value++;
  }

  bool get isEven => value.isEven;
}

void main() {
  final counter = Counter();
  counter.increment();
  print(counter.value);
  print(counter.isEven);
}`,
    output: '1\nfalse',
    pitfall: 'Read counter.isEven, not counter.isEven(). A getter can compute on every access; it is not automatically cached.',
    details: 'With no declared constructor, this class receives a default unnamed constructor. Its field initializer supplies zero. increment mutates that instance, and the getter derives parity from its current state.',
    source: 'https://dart.dev/language/methods#getters-and-setters',
    keywords: ['method', 'getter', 'get', 'instance state'],
    exercise: 'Call increment twice and verify that value becomes 2 and isEven becomes true.',
  },
  {
    id: 'dart-objects-constructors',
    title: 'Use named parameters and constant constructors',
    explanation: 'A constructor can take required named parameters for clear call sites. A const constructor allows constant instances when all instance fields are final and its other constant-constructor requirements are met.',
    syntax: 'const Point({required this.x, required this.y});',
    code: `class Point {
  final int x;
  final int y;

  const Point({required this.x, required this.y});
  const Point.origin() : x = 0, y = 0;
}

void main() {
  const point = Point(x: 2, y: 3);
  const origin = Point.origin();
  print('\${point.x}, \${point.y}');
  print('\${origin.x}, \${origin.y}');
}`,
    output: '2, 3\n0, 0',
    pitfall: 'A named constructor such as Point.origin is different from named parameters such as x:. A const constructor can also be invoked without const using runtime arguments.',
    details: 'Initializing formals fill the first instance fields. The origin constructor uses an initializer list after the colon. The const bindings create constant contexts, so the constructor calls are implicitly constant here.',
    source: 'https://dart.dev/language/constructors#constant-constructors',
    keywords: ['const constructor', 'named constructor', 'required', 'initializer list'],
    exercise: 'Add a const Point.unit() constructor initializing both coordinates to 1.',
  },
  {
    id: 'dart-objects-maps',
    title: 'Distinguish Maps from class instances',
    explanation: 'A Map<K, V> stores key-value entries, while a class instance exposes declared fields and methods. A brace literal with key: value pairs creates a Map, not a JavaScript-style object literal.',
    syntax: `final counts = <String, int>{'books': 2};
counts['books'];`,
    code: `void main() {
  final counts = <String, int>{'books': 2};
  counts['pens'] = 3;
  print(counts['books']);
  print(counts['pads'] ?? 0);
  for (final entry in counts.entries) {
    print('\${entry.key}: \${entry.value}');
  }
}`,
    output: '2\n0\nbooks: 2\npens: 3',
    pitfall: 'Use counts[\'books\'], not counts.books. Map lookup returns V? even for non-nullable V because a key may be missing; containsKey distinguishes missing keys when null values are permitted.',
    details: 'The literal creates an insertion-ordered Map with String keys and int values. Assigning pens inserts an entry. entries yields MapEntry objects with key and value properties. Use a class for a fixed domain model and a Map for keyed data.',
    source: 'https://dart.dev/language/collections#maps',
    keywords: ['Map', 'MapEntry', 'key', 'value', 'object literal', 'containsKey'],
    exercise: 'Use containsKey to test pads, then insert it and verify the iteration order.',
  },
  {
    id: 'dart-objects-copy-identity',
    title: 'Copy Maps without assuming objects are cloned',
    explanation: 'Assignment shares an object reference. A Map spread copies entries into a new Map, but referenced objects remain shared. identical tests whether two references designate the same object.',
    syntax: `final alias = map;
final copy = {...map};
identical(a, b);`,
    code: `class Box {
  int value;
  Box(this.value);
}

void main() {
  final original = <String, Box>{'item': Box(1)};
  final alias = original;
  final copy = {...original};
  copy['item']!.value = 9;
  copy['extra'] = Box(2);
  print(identical(original, alias));
  print(identical(original, copy));
  print(original['item']!.value);
  print(original.containsKey('extra'));
}`,
    output: 'true\nfalse\n9\nfalse',
    pitfall: 'A Map spread is not a general class-instance clone. The ! assertions are justified by the known inserted item key here, but arbitrary lookups need null checks instead.',
    details: 'The outer Maps differ, so inserting extra changes only copy. Both item entries still point to the same Box, so mutating its field is visible in original. User-defined classes inherit identity equality unless == is overridden; value equality also needs a consistent hashCode.',
    source: 'https://api.dart.dev/dart-core/identical.html',
    keywords: ['Map copy', 'spread', 'identity', 'identical', 'shallow copy', 'object'],
    exercise: 'Create a new Box for every entry while copying and verify changing the copied item no longer affects original.',
  },
])
