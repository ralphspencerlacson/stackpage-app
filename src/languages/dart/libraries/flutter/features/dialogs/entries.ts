import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "Dialogs",
    "id": "flutter-dialog-result",
    "title": "Await a confirmation dialog result",
    "explanation": "Return a value when closing a dialog and act only on explicit confirmation.",
    "syntax": "final confirmed = await showDialog<bool>(context: context, builder: ...);",
    "output": "Cancel leaves the draft intact. Discard replaces the button with Draft discarded.",
    "details": "Dismissing the dialog without an action returns null. The result is checked after awaiting it.",
    "pitfall": "Use the dialog's context when popping it, and check mounted before changing the underlying screen.",
    "exercise": "Add a button that creates a fresh local draft.",
    "source": "https://api.flutter.dev/flutter/material/showDialog.html",
    "keywords": [
      "dialog",
      "confirmation",
      "result",
      "modal"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  bool hasDraft = true;\n\n  Future<void> discard() async {\n    final confirmed = await showDialog<bool>(\n      context: context,\n      builder: (dialogContext) => AlertDialog(\n        title: const Text('Discard draft?'),\n        content: const Text('This clears the local demo draft.'),\n        actions: [\n          TextButton(onPressed: () => Navigator.pop(dialogContext, false),\n            child: const Text('Cancel')),\n          FilledButton(onPressed: () => Navigator.pop(dialogContext, true),\n            child: const Text('Discard')),\n        ],\n      ),\n    );\n    if (!mounted || confirmed != true) return;\n    setState(() => hasDraft = false);\n  }\n\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: Center(child: hasDraft\n      ? FilledButton(onPressed: discard, child: const Text('Discard draft'))\n      : const Text('Draft discarded')),\n  );\n}",
    "context": "Replace lib/main.dart in a Flutter project with this complete example and run flutter run on a configured target.",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  }
]

