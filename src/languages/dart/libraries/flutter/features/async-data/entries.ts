import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "id": "flutter-async-future",
    "topic": "Async Data",
    "title": "Display loading and completion states",
    "explanation": "Use FutureBuilder to render a future's waiting, error, and successful states.",
    "syntax": "FutureBuilder<String>(future: message, builder: (context, snapshot) { /* return a widget */ })",
    "output": "A loading indicator appears, followed after about one second by Your reading list is ready.",
    "details": "The future is initialized once for this State instance. FutureBuilder rebuilds when the future completes.",
    "pitfall": "Creating the future in build can restart the work whenever the parent rebuilds.",
    "exercise": "Throw an exception inside the delayed callback to see the error state.",
    "source": "https://api.flutter.dev/flutter/widgets/FutureBuilder-class.html",
    "keywords": [
      "async",
      "future",
      "futurebuilder",
      "loading",
      "error"
    ],
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  late final Future<String> message;\n\n  @override\n  void initState() {\n    super.initState();\n    message = Future<String>.delayed(\n      const Duration(seconds: 1),\n      () => 'Your reading list is ready',\n    );\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: Center(\n        child: FutureBuilder<String>(\n          future: message,\n          builder: (context, snapshot) {\n            if (snapshot.hasError) return const Text('Could not load the list');\n            if (snapshot.connectionState != ConnectionState.done) {\n              return const CircularProgressIndicator();\n            }\n            return Text(snapshot.data ?? 'No message');\n          },\n        ),\n      ),\n    );\n  }\n}",
    "context": "In a Flutter project, replace lib/main.dart with this complete example and run flutter run on a configured device or browser. It also works in DartPad with Flutter support.",
    "compatibility": "Flutter stable with Dart 3 and Material 3 widgets; no additional packages."
  }
]

