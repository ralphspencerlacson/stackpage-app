import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "id": "flutter-themes-colors",
    "topic": "Theming",
    "title": "Share colors through ThemeData",
    "explanation": "Configure a theme above a widget subtree and read its color scheme from descendant contexts.",
    "syntax": "ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal))",
    "output": "Reading room appears above a headline using a teal-derived primary color.",
    "details": "The Builder supplies a context below the Theme. For an app-wide theme, supply the same ThemeData to MaterialApp.theme.",
    "pitfall": "A context above a Theme cannot read that newly introduced theme.",
    "exercise": "Switch the seed color to Colors.deepOrange.",
    "source": "https://docs.flutter.dev/cookbook/design/themes",
    "keywords": [
      "theme",
      "colors",
      "material",
      "typography"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatelessWidget {\n  const Example({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return Theme(\n      data: ThemeData(\n        colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal),\n        useMaterial3: true,\n      ),\n      child: Builder(\n        builder: (context) => Scaffold(\n          appBar: AppBar(title: const Text('Reading room')),\n          body: Center(\n            child: Text(\n              'A shared color palette',\n              style: Theme.of(context).textTheme.headlineSmall?.copyWith(\n                color: Theme.of(context).colorScheme.primary,\n              ),\n            ),\n          ),\n        ),\n      ),\n    );\n  }\n}",
    "context": "In a Flutter project, replace lib/main.dart with this complete example and run flutter run on a configured device or browser. It also works in DartPad with Flutter support.",
    "compatibility": "Flutter stable with Dart 3 and Material 3 widgets; no additional packages."
  }
]

