import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "id": "flutter-state-counter",
    "topic": "State",
    "title": "Update local state with setState",
    "explanation": "Store changing UI values in a State object and request a rebuild when they change.",
    "syntax": "setState(() => count++);",
    "output": "The button starts at Pages read: 0 and increments on each tap.",
    "details": "The widget remains immutable; its associated State object holds count across rebuilds.",
    "pitfall": "The setState callback must be synchronous. Complete asynchronous work before updating state and check mounted if needed.",
    "exercise": "Add a reset button that sets count to zero.",
    "source": "https://api.flutter.dev/flutter/widgets/State/setState.html",
    "keywords": [
      "state",
      "setState",
      "counter",
      "stateful"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  int count = 0;\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: Center(\n        child: FilledButton(\n          onPressed: () => setState(() => count++),\n          child: Text('Pages read: ' + count.toString()),\n        ),\n      ),\n    );\n  }\n}",
    "context": "In a Flutter project, replace lib/main.dart with this complete example and run flutter run on a configured device or browser. It also works in DartPad with Flutter support.",
    "compatibility": "Flutter stable with Dart 3 and Material 3 widgets; no additional packages."
  }
]

