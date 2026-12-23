import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "Animations",
    "id": "flutter-animation-implicit",
    "title": "Animate a property change implicitly",
    "explanation": "Let AnimatedContainer interpolate between old and new layout and color values.",
    "syntax": "AnimatedContainer(duration: const Duration(milliseconds: 250), width: expanded ? 240 : 120)",
    "output": "Toggle smoothly changes the rectangle's width and color unless reduced animation is requested.",
    "details": "Implicit animation manages its controller internally. Use explicit controllers when timing or sequencing needs direct control.",
    "pitfall": "Keep animated dimensions within available constraints to avoid overflow on small screens.",
    "exercise": "Animate borderRadius using a BoxDecoration instead of color.",
    "source": "https://docs.flutter.dev/cookbook/animation/animated-container",
    "keywords": [
      "animation",
      "implicit",
      "animatedcontainer",
      "motion"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  bool expanded = false;\n\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: Center(child: Column(\n      mainAxisSize: MainAxisSize.min,\n      children: [\n        AnimatedContainer(\n          duration: MediaQuery.of(context).disableAnimations\n              ? Duration.zero : const Duration(milliseconds: 250),\n          curve: Curves.easeInOut,\n          width: expanded ? 240 : 120,\n          height: 120,\n          color: expanded ? Colors.teal : Colors.indigo,\n        ),\n        FilledButton(\n          onPressed: () => setState(() => expanded = !expanded),\n          child: const Text('Toggle'),\n        ),\n      ],\n    )),\n  );\n}",
    "context": "Replace lib/main.dart in a Flutter project with this complete example and run flutter run on a configured target.",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  }
]

