import { defineEntries } from '../../content'

export const entries = defineEntries('Strings', [
  {
    id: 'dart-strings-interpolation',
    title: 'Insert values with interpolation',
    explanation: 'Dart interpolates $name for a simple identifier and dollar-brace expressions for calculations or member access. Both single- and double-quoted strings support interpolation.',
    syntax: `'Hello, $name';
'Total: \${price * count}';`,
    code: `void main() {
  final name = 'Ada';
  final count = 3;
  print('Hello, $name');
  print('Next: \${count + 1}');
}`,
    output: 'Hello, Ada\nNext: 4',
    pitfall: 'Dart does not use backtick template literals. Use braces for expressions such as ${name.length}; $name.length would interpolate only name.',
    details: 'Interpolation converts each inserted value to text via its string representation. The calculation runs before its result is inserted. It is clearer than trying to add a number directly to a String, which Dart does not implicitly allow.',
    source: 'https://dart.dev/language/built-in-types#strings',
    keywords: ['String', 'interpolation', '$', '${}', 'toString'],
    exercise: 'Print the name and its length using one interpolated string.',
  },
  {
    id: 'dart-strings-literals',
    title: 'Choose escaped, raw, or multiline literals',
    explanation: 'Ordinary literals interpret escape sequences. Prefix r for raw text that preserves backslashes and dollar signs. Triple quotes allow a literal to span multiple lines.',
    syntax: `'line\\nline';
r'C:\\temp';
'''multiple lines''';`,
    code: `void main() {
  print('one\\ntwo');
  print(r'C:\\temp\\notes');
  print('''red
blue''');
}`,
    output: 'one\ntwo\nC:\\temp\\notes\nred\nblue',
    pitfall: 'Raw strings also disable interpolation. Indentation and newlines inside triple-quoted strings can become part of the value.',
    details: 'The first print contains an escaped newline, the second preserves the path exactly, and the third includes a literal newline. Choose a quote style that avoids unnecessary escaping of quotes in your text.',
    source: 'https://dart.dev/language/built-in-types#strings',
    keywords: ['raw string', 'escape', 'multiline', 'triple quotes'],
    exercise: 'Add a dollar sign followed by a variable name to the raw string and verify it remains literal.',
  },
  {
    id: 'dart-strings-immutable',
    title: 'Transform text without mutating it',
    explanation: 'Strings are immutable. Methods such as trim, toUpperCase, and replaceAll return string results rather than editing the original value.',
    syntax: `text.trim().toUpperCase();
text.replaceAll(from, to);`,
    code: `void main() {
  final original = '  hello dart  ';
  final cleaned = original.trim().toUpperCase();
  print('[$original]');
  print(cleaned.replaceAll('DART', 'ADA'));
}`,
    output: '[  hello dart  ]\nHELLO ADA',
    pitfall: 'Ignoring a transformation result leaves your binding unchanged. trim removes leading and trailing whitespace, not spaces between words.',
    details: 'cleaned stores the uppercase trimmed result. replaceAll produces another result used directly by print. The bracketed original confirms that its spaces and lowercase letters remain intact.',
    source: 'https://api.dart.dev/dart-core/String-class.html',
    keywords: ['immutable', 'trim', 'toUpperCase', 'replaceAll'],
    exercise: 'Replace HELLO with HI and print cleaned afterward to verify it was not modified.',
  },
  {
    id: 'dart-strings-search-split',
    title: 'Search, split, and join text',
    explanation: 'contains tests for a match, indexOf returns its starting index or -1, split creates a List<String>, and join combines iterable elements into text.',
    syntax: `text.contains(pattern);
text.indexOf(pattern);
text.split(separator);
parts.join(separator);`,
    code: `void main() {
  final text = 'red,green,blue';
  final parts = text.split(',');
  print(text.contains('green'));
  print(text.indexOf('purple'));
  print(parts[1]);
  print(parts.join(' | '));
}`,
    output: 'true\n-1\ngreen\nred | green | blue',
    pitfall: 'A missing search result is -1, not null. Simple split is not a CSV parser: it does not understand quoted separators.',
    details: 'The comma separator is removed between the resulting elements. Index one selects the second element because indexing starts at zero. join inserts its separator only between elements and leaves the List unchanged.',
    source: 'https://api.dart.dev/dart-core/String/split.html',
    keywords: ['contains', 'indexOf', 'split', 'join', 'List<String>'],
    exercise: 'Search for green with indexOf and verify that its starting index is 4.',
  },
  {
    id: 'dart-strings-unicode',
    title: 'Distinguish code units from Unicode code points',
    explanation: 'String.length counts UTF-16 code units, not visible characters. runes exposes Unicode code points, so a supplementary code point counts once there but twice in length.',
    syntax: `text.length;
text.runes.length;
text.substring(start, end);`,
    code: `void main() {
  final text = 'A\\u{1F600}';
  print(text.length);
  print(text.runes.length);
  print(text.substring(0, 1));
}`,
    output: '3\n2\nA',
    pitfall: 'Even runes does not count user-perceived grapheme clusters: combined accents and multi-code-point emoji can still count more than once. Arbitrary substring offsets may split a surrogate pair.',
    details: 'A uses one code unit; the escaped smiling face uses two. substring takes code-unit offsets and excludes the end offset. For user-visible character handling, the separate characters package is appropriate, but this standalone example needs no package.',
    source: 'https://dart.dev/language/built-in-types#runes-and-grapheme-clusters',
    keywords: ['Unicode', 'UTF-16', 'runes', 'length', 'substring'],
    exercise: 'Replace the text with e followed by \\u0301 and compare code-point count with the single displayed accented letter.',
  },
])
