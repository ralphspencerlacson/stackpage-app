import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "id": "flutter-layout-expanded",
    "topic": "Layout",
    "title": "Share row space with Expanded",
    "explanation": "Use padding and flexible children to lay out content within the parent's width.",
    "syntax": "Row(children: [Expanded(child: Text('Reading list')), Icon(Icons.book)])",
    "output": "A Library app bar sits above padded text and a book icon. The text wraps when space is narrow.",
    "details": "Expanded assigns the remaining row width to the text after the icon and gap are measured.",
    "pitfall": "Place Expanded inside a Row, Column, or Flex; it requires flex layout parent data.",
    "exercise": "Add a second Expanded child with flex: 2 and compare widths.",
    "source": "https://docs.flutter.dev/ui/layout",
    "keywords": [
      "layout",
      "row",
      "expanded",
      "padding",
      "constraints"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatelessWidget {\n  const Example({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('Library')),\n      body: const Padding(\n        padding: EdgeInsets.all(24),\n        child: Row(\n          crossAxisAlignment: CrossAxisAlignment.start,\n          children: [\n            Expanded(child: Text('A reading list for a quiet weekend')),\n            SizedBox(width: 16),\n            Icon(Icons.menu_book),\n          ],\n        ),\n      ),\n    );\n  }\n}",
    "context": "In a Flutter project, replace lib/main.dart with this complete example and run flutter run on a configured device or browser. It also works in DartPad with Flutter support.",
    "compatibility": "Flutter stable with Dart 3 and Material 3 widgets; no additional packages."
  }
]

