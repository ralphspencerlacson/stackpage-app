import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "Lifecycle",
    "id": "flutter-lifecycle-dispose",
    "title": "Dispose controllers owned by a screen",
    "explanation": "Keep a controller for the lifetime of State and release its resources when the screen is removed.",
    "syntax": "@override void dispose() { controller.dispose(); super.dispose(); }",
    "output": "The character count updates as the draft changes.",
    "details": "State owns the controller. ValueListenableBuilder manages its own listener subscription; the screen still disposes the controller itself.",
    "pitfall": "After awaiting work, check mounted before updating State. Also cancel subscriptions and timers in dispose.",
    "exercise": "Add a clear button using controller.clear().",
    "source": "https://api.flutter.dev/flutter/widgets/State/dispose.html",
    "keywords": [
      "lifecycle",
      "dispose",
      "controller",
      "mounted"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  final controller = TextEditingController();\n\n  @override\n  void dispose() {\n    controller.dispose();\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: Padding(\n      padding: const EdgeInsets.all(24),\n      child: Column(children: [\n        TextField(controller: controller,\n          decoration: const InputDecoration(labelText: 'Draft')),\n        ValueListenableBuilder<TextEditingValue>(\n          valueListenable: controller,\n          builder: (context, value, child) =>\n              Text('Characters: ' + value.text.length.toString()),\n        ),\n      ]),\n    ),\n  );\n}",
    "context": "Replace lib/main.dart in a Flutter project with this complete example and run flutter run on a configured target.",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  }
]

