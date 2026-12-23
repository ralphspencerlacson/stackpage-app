import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "id": "flutter-widgets-compose",
    "topic": "Widgets",
    "title": "Compose a screen from widgets",
    "explanation": "Describe an interface by nesting widgets and extract reusable pieces into a StatelessWidget.",
    "syntax": "const Scaffold(body: Center(child: Greeting(name: 'Mia')))",
    "output": "Welcome, Mia appears in the center of the screen.",
    "details": "The final name field is configuration supplied by the parent. build returns the widget tree for that configuration.",
    "pitfall": "Keep side effects out of build; Flutter may call it repeatedly.",
    "exercise": "Render a second Greeting in a Column.",
    "source": "https://docs.flutter.dev/ui",
    "keywords": [
      "widget",
      "stateless",
      "composition",
      "build"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatelessWidget {\n  const Example({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return const Scaffold(\n      body: Center(child: Greeting(name: 'Mia')),\n    );\n  }\n}\n\nclass Greeting extends StatelessWidget {\n  const Greeting({super.key, required this.name});\n  final String name;\n  @override\n  Widget build(BuildContext context) => Text('Welcome, ' + name);\n}",
    "context": "In a Flutter project, replace lib/main.dart with this complete example and run flutter run on a configured device or browser. It also works in DartPad with Flutter support.",
    "compatibility": "Flutter stable with Dart 3 and Material 3 widgets; no additional packages."
  }
]

