import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "id": "flutter-lists-builder",
    "topic": "Lists",
    "title": "Build a scrolling list lazily",
    "explanation": "Create visible rows on demand with ListView.builder instead of constructing every row at once.",
    "syntax": "ListView.builder(itemCount: 100, itemBuilder: (context, index) => Text('Item ' + index.toString()))",
    "output": "A scrollable queue shows Book 1 through Book 100.",
    "details": "The builder receives each requested index. itemCount sets the list boundary.",
    "pitfall": "A vertical ListView inside a Column usually needs Expanded to give it a bounded height.",
    "exercise": "Use ListView.separated to add dividers between rows.",
    "source": "https://docs.flutter.dev/cookbook/lists/long-lists",
    "keywords": [
      "list",
      "scroll",
      "builder",
      "lazy",
      "listtile"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatelessWidget {\n  const Example({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('Reading queue')),\n      body: ListView.builder(\n        itemCount: 100,\n        itemBuilder: (context, index) => ListTile(\n          leading: const Icon(Icons.book_outlined),\n          title: Text('Book ' + (index + 1).toString()),\n        ),\n      ),\n    );\n  }\n}",
    "context": "In a Flutter project, replace lib/main.dart with this complete example and run flutter run on a configured device or browser. It also works in DartPad with Flutter support.",
    "compatibility": "Flutter stable with Dart 3 and Material 3 widgets; no additional packages."
  }
]

