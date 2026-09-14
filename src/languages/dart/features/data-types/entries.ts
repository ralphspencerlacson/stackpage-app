import { defineEntries } from '../../content'

export const entries = defineEntries('Data Types', [
  {
    id: 'dart-data-types-numbers',
    title: 'Choose int, double, or num',
    explanation: 'int represents integers and double represents floating-point numbers. num is their shared supertype, useful when a binding should accept either kind of number.',
    syntax: `int count = 3;
double price = 2.5;
num value = count;`,
    code: `void main() {
  int count = 3;
  double price = 2.5;
  num value = count;
  value = price;
  print(count * price);
  print(value);
}`,
    output: '7.5\n2.5',
    pitfall: 'Dart does not have one JavaScript-style number type. Floating-point arithmetic can round, and native versus web integer ranges differ.',
    details: 'Multiplying by a double produces a double here. Declaring value as num allows reassignment from int to double; var value = count would infer int instead. Use explicit conversions when an API requires an int.',
    source: 'https://dart.dev/language/built-in-types#numbers',
    keywords: ['num', 'int', 'double', 'numeric types'],
    exercise: 'Set count to 4 and predict the product. Try assigning price to an int variable and inspect the type error.',
  },
  {
    id: 'dart-data-types-nullable',
    title: 'Represent absence with a nullable type',
    explanation: 'Types exclude null by default. Add ? when absence is a valid value, then check for null before using members that require a present value.',
    syntax: `String? name;
if (name != null) {
  ...
}`,
    code: `void showName(String? name) {
  if (name == null) {
    print('No name');
  } else {
    print(name.toUpperCase());
  }
}

void main() {
  showName(null);
  showName('Ada');
}`,
    output: 'No name\nADA',
    pitfall: 'Dart has null, not JavaScript undefined. The ! assertion is not a check that makes missing data safe; it throws if the value is null.',
    details: 'The else branch proves this parameter is not null, so flow analysis promotes it from String? to String. The method call is then statically safe without a cast or assertion.',
    source: 'https://dart.dev/null-safety/understanding-null-safety#flow-analysis',
    keywords: ['nullable', 'null', 'promotion', 'sound null safety'],
    exercise: 'Call showName with an empty string and explain why it differs from null.',
  },
  {
    id: 'dart-data-types-object-dynamic',
    title: 'Prefer checked Object? to unchecked dynamic',
    explanation: 'Object? can hold any value including null while requiring type checks before specialized operations. dynamic also accepts any value but defers many operation checks to runtime.',
    syntax: `Object? value = expression;
if (value is Type) {
  ...
}`,
    code: `void describe(Object? value) {
  if (value is String) {
    print(value.length);
  } else {
    print('Not text');
  }
}

void main() {
  describe('Dart');
  describe(null);
  dynamic message = 'hello';
  print(message.toUpperCase());
}`,
    output: '4\nNot text\nHELLO',
    pitfall: 'Changing the dynamic message to an int makes the method call fail at runtime. dynamic is not automatic conversion or a safer form of var.',
    details: 'The is check both tests and promotes value to String. Object without ? excludes null. With dynamic the analyzer permits the call without proving the method exists, so use it only at boundaries that truly require it.',
    source: 'https://dart.dev/language/type-system#the-benefits-of-soundness',
    keywords: ['Object?', 'dynamic', 'is', 'type promotion'],
    exercise: 'Change message to Object and see why a type check is needed before calling toUpperCase.',
  },
  {
    id: 'dart-data-types-runtime',
    title: 'Test runtime types with is',
    explanation: 'A static type describes permitted operations in source code; the object also has a runtime type. Use is for subtype checks instead of comparing runtimeType text.',
    syntax: `value is Type;
value is! Type;
value.runtimeType;`,
    code: `void inspect(Object value) {
  print(value is String);
  print(value is num);
  print(value is! bool);
}

void main() {
  inspect('Dart');
  inspect(3);
}`,
    output: 'true\nfalse\ntrue\nfalse\ntrue\ntrue',
    pitfall: 'runtimeType is useful for debugging, but its displayed name is not a portable API contract. Dart has neither typeof nor === operators.',
    details: 'The parameter is statically Object, yet each check examines the actual value. An int satisfies num because int is a subtype of num. runtimeType returns a Type object, not a JavaScript typeof category string.',
    source: 'https://dart.dev/language/operators#type-test-operators',
    keywords: ['is', 'is!', 'runtimeType', 'static type', 'subtype'],
    exercise: 'Inspect true and 2.5. Optionally print runtimeType for debugging, but do not branch on its text.',
  },
  {
    id: 'dart-data-types-conversion',
    title: 'Convert and parse explicitly',
    explanation: 'Parsing interprets text as a number. tryParse returns null for invalid text, letting you choose a fallback rather than catch a parsing exception.',
    syntax: `int.tryParse(text);
double.parse(text);
value.toString();`,
    code: `void main() {
  final count = int.tryParse('12') ?? 0;
  final invalid = int.tryParse('twelve');
  final price = double.parse('2.5');
  print(count + 1);
  print(invalid);
  print(price.toStringAsFixed(2));
}`,
    output: '13\nnull\n2.50',
    pitfall: 'A cast such as text as int does not parse text. parse throws FormatException on invalid input; a zero fallback may hide invalid data if zero is meaningful.',
    details: 'tryParse produces int?, and ?? substitutes zero only for null. toStringAsFixed returns formatted text, not a more precise number. Dart does not implicitly coerce numeric strings during arithmetic.',
    source: 'https://api.dart.dev/dart-core/int/tryParse.html',
    keywords: ['parse', 'tryParse', 'conversion', 'FormatException'],
    exercise: 'Parse an invalid count and print a validation message instead of silently using zero.',
  },
])
