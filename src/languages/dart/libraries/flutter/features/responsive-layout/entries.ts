import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "Responsive Layout",
    "id": "flutter-responsive-breakpoint",
    "title": "Adapt a layout to available width",
    "explanation": "Choose a local layout using parent constraints rather than a device-name check.",
    "syntax": "LayoutBuilder(builder: (context, constraints) => constraints.maxWidth >= 600 ? wide : narrow)",
    "output": "Narrow windows show one column; widths of at least 600 logical pixels show three.",
    "details": "LayoutBuilder responds to the actual space assigned to this subtree. Test text scaling as well as window width.",
    "pitfall": "Avoid treating phone/tablet labels as fixed widths; split windows and desktop resizing change available space.",
    "exercise": "Add a two-column breakpoint at 450 logical pixels.",
    "source": "https://docs.flutter.dev/ui/adaptive-responsive/general",
    "keywords": [
      "responsive",
      "adaptive",
      "breakpoint",
      "layoutbuilder",
      "grid"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatelessWidget {\n  const Example({super.key});\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    appBar: AppBar(title: const Text('Adaptive notes')),\n    body: LayoutBuilder(\n      builder: (context, constraints) {\n        final wide = constraints.maxWidth >= 600;\n        return GridView.count(\n          crossAxisCount: wide ? 3 : 1,\n          childAspectRatio: wide ? 2 : 4,\n          padding: const EdgeInsets.all(16),\n          crossAxisSpacing: 12,\n          mainAxisSpacing: 12,\n          children: List.generate(6, (index) => Card(\n            child: Center(child: Text('Note ' + (index + 1).toString())),\n          )),\n        );\n      },\n    ),\n  );\n}",
    "context": "Replace lib/main.dart in a Flutter project with this complete example and run flutter run on a configured target.",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  }
]

