import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "id": "flutter-navigation-push",
    "topic": "Navigation",
    "title": "Open a detail screen and go back",
    "explanation": "Push a MaterialPageRoute onto the navigator and pop it to return to the previous screen.",
    "syntax": "Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => const Detail()));",
    "output": "Open book displays Book details. Back to books returns to the first screen.",
    "details": "Each route owns a screen. MaterialApp provides the Navigator used by these descendant build contexts.",
    "pitfall": "Use a context below MaterialApp to find its Navigator. More complex deep-linking apps need a routing design beyond this two-screen example.",
    "exercise": "Pass a book title into Detail and show it in the app bar.",
    "source": "https://docs.flutter.dev/cookbook/navigation/navigation-basics",
    "keywords": [
      "navigation",
      "route",
      "push",
      "pop",
      "screen"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatelessWidget {\n  const Example({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('Books')),\n      body: Center(\n        child: FilledButton(\n          onPressed: () => Navigator.of(context).push(\n            MaterialPageRoute<void>(builder: (_) => const Detail()),\n          ),\n          child: const Text('Open book'),\n        ),\n      ),\n    );\n  }\n}\n\nclass Detail extends StatelessWidget {\n  const Detail({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('Book details')),\n      body: Center(\n        child: TextButton(\n          onPressed: () => Navigator.of(context).pop(),\n          child: const Text('Back to books'),\n        ),\n      ),\n    );\n  }\n}",
    "context": "In a Flutter project, replace lib/main.dart with this complete example and run flutter run on a configured device or browser. It also works in DartPad with Flutter support.",
    "compatibility": "Flutter stable with Dart 3 and Material 3 widgets; no additional packages."
  }
]

