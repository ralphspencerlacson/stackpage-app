import { defineEntries } from '../../content'

export const entries = defineEntries('Lists', [
  {
    id: 'dart-arrays-list',
    title: 'Use Dart List<T> for indexed sequences',
    explanation: 'This Lists topic covers Dart List<T>, the ordered, zero-indexed collection type. T specifies the element type; this is not a JavaScript Array or a bag of arbitrary properties.',
    syntax: `List<int> values = <int>[1, 2];
values[index];`,
    code: `void main() {
  List<int> scores = <int>[10, 20, 30];
  print(scores[0]);
  scores[1] = 25;
  print(scores.length);
  print(scores);
}`,
    output: '10\n3\n[10, 25, 30]',
    pitfall: 'Valid indices run from zero to length - 1. Assigning beyond the end throws RangeError; Dart Lists do not grow by writing a distant index or create sparse holes.',
    details: 'List<int> restricts elements to non-null integers. The literal creates a growable List, while indexed assignment replaces an existing element without changing its length. Use List<int?> when null is a meaningful element.',
    source: 'https://dart.dev/language/collections#lists',
    keywords: ['Lists', 'List<T>', 'List<int>', 'index', 'length'],
    exercise: 'Read the last value using scores.length - 1, then add a nullable List containing an int and null.',
  },
  {
    id: 'dart-arrays-growable',
    title: 'Add and remove growable List elements',
    explanation: 'Growable Lists support add, addAll, insert, and removal methods. remove deletes the first matching value, whereas removeAt deletes by index and returns the removed element.',
    syntax: `list.add(value);
list.insert(index, value);
list.remove(value);
list.removeAt(index);`,
    code: `void main() {
  final items = <String>['book'];
  items.add('pen');
  items.insert(1, 'pad');
  print(items.remove('book'));
  print(items.removeAt(0));
  print(items);
}`,
    output: 'true\npad\n[pen]',
    pitfall: 'Dart uses add, not push. A final binding does not prevent mutation, but fixed-length and unmodifiable Lists reject operations that their contracts forbid.',
    details: 'After insertion the sequence is book, pad, pen. remove reports success as bool. removeAt returns pad and shifts later elements left. List.filled creates a fixed-length List by default: elements may change, but its length may not.',
    source: 'https://api.dart.dev/dart-core/List-class.html',
    keywords: ['add', 'insert', 'remove', 'removeAt', 'growable', 'fixed-length'],
    exercise: 'Append two values with addAll and remove the last with removeLast, printing its returned value.',
  },
  {
    id: 'dart-arrays-lazy',
    title: 'Materialize lazy where and map results',
    explanation: 'where filters elements and map transforms them, but both return lazy Iterables rather than new Lists. toList iterates the pipeline now and stores the resulting elements.',
    syntax: 'list.where((value) => condition).map((value) => result).toList();',
    code: `void main() {
  final numbers = <int>[1, 2, 3];
  final doubledEvens = numbers
      .where((number) => number.isEven)
      .map((number) => number * 2);
  numbers.add(4);
  final snapshot = doubledEvens.toList();
  numbers.add(6);
  print(snapshot);
  print(doubledEvens.toList());
}`,
    output: '[4, 8]\n[4, 8, 12]',
    pitfall: 'Unlike JavaScript Array.map/filter, these operations are lazy and can run again on each iteration. Avoid side effects in callbacks and do not mutate the source during iteration.',
    details: 'Building the pipeline performs no filtering yet. The first toList sees the added four. The stored snapshot does not gain twelve later, but iterating the lazy pipeline again sees six in the source.',
    source: 'https://api.dart.dev/dart-core/Iterable/map.html',
    keywords: ['where', 'map', 'lazy', 'Iterable', 'toList'],
    exercise: 'Materialize the pipeline before adding four and predict how the snapshot changes.',
  },
  {
    id: 'dart-arrays-copy',
    title: 'Separate aliases from shallow List copies',
    explanation: 'Assigning a List to another variable creates an alias, not a copy. A spread literal creates a new outer List, but nested objects remain shared references.',
    syntax: `final alias = original;
final copy = [...original];`,
    code: `void main() {
  final original = <List<int>>[
    [1],
  ];
  final alias = original;
  final copy = [...original];
  alias.add([2]);
  copy[0].add(9);
  print(original);
  print(copy);
}`,
    output: '[[1, 9], [2]]\n[[1, 9]]',
    pitfall: 'Spread and toList are shallow copies, not recursive clones. List.unmodifiable also does not make mutable nested objects deeply immutable.',
    details: 'alias.add changes the same outer List as original, while copy keeps one element. That one element references the shared inner List, so adding nine appears through both outer collections.',
    source: 'https://dart.dev/language/collections#spread-elements',
    keywords: ['copy', 'spread', 'alias', 'shallow copy', 'nested List'],
    exercise: 'Copy each inner List with original.map((row) => [...row]).toList() and verify later inner edits are independent.',
  },
  {
    id: 'dart-arrays-collection-control',
    title: 'Build Lists with collection if and for',
    explanation: 'Collection if conditionally includes elements, while collection for generates elements from an Iterable. These constructs work inside a List literal without separate add calls.',
    syntax: '<T>[if (condition) value, for (final item in source) expression]',
    code: `void main() {
  final signedIn = true;
  final names = <String>['Ada', 'Lin'];
  final labels = <String>[
    'Home',
    if (signedIn) 'Profile',
    for (final name in names) 'Hello, $name',
  ];
  print(labels);
}`,
    output: '[Home, Profile, Hello, Ada, Hello, Lin]',
    pitfall: 'A false collection if omits the element; it does not insert null. This literal is built eagerly, unlike a lazy Iterable.map pipeline.',
    details: 'Elements are appended in literal order. The bool controls Profile, then the loop inserts one greeting per name. Every inserted element must fit the List<String> element type.',
    source: 'https://dart.dev/language/collections#control-flow-elements',
    keywords: ['collection if', 'collection for', 'List literal', 'eager'],
    exercise: 'Set signedIn to false and add an else element Guest to the collection if.',
  },
])
