import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "Local Storage",
    "id": "flutter-storage-preferences",
    "title": "Persist a non-sensitive preference",
    "explanation": "Read and write a small UI preference with shared_preferences.",
    "syntax": "await preferences.setBool('compact', value);",
    "context": "Run flutter pub add shared_preferences, replace lib/main.dart, and run on a supported Flutter target. Toggle the setting, then restart the app.",
    "output": "The compact preference is restored on the next launch.",
    "details": "The asynchronous preferences API avoids a local cache. This is suitable for small preferences, not relational or critical data.",
    "pitfall": "Do not store passwords or access tokens in shared preferences.",
    "exercise": "Add a persisted sort-order string.",
    "source": "https://docs.flutter.dev/cookbook/persistence/key-value",
    "keywords": [
      "storage",
      "preferences",
      "persist",
      "settings"
    ],
    "code": "import 'package:flutter/material.dart';\nimport 'package:shared_preferences/shared_preferences.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  final preferences = SharedPreferencesAsync();\n  bool compact = false;\n  bool ready = false;\n  bool saving = false;\n  String message = '';\n\n  @override\n  void initState() {\n    super.initState();\n    load();\n  }\n\n  Future<void> load() async {\n    try {\n      final saved = await preferences.getBool('compact') ?? false;\n      if (mounted) setState(() { compact = saved; ready = true; });\n    } catch (_) {\n      if (mounted) setState(() { ready = true; message = 'Could not read preference'; });\n    }\n  }\n\n  Future<void> save(bool value) async {\n    setState(() => saving = true);\n    try {\n      await preferences.setBool('compact', value);\n      if (mounted) setState(() { compact = value; message = 'Saved'; });\n    } catch (_) {\n      if (mounted) setState(() => message = 'Could not save preference');\n    } finally {\n      if (mounted) setState(() => saving = false);\n    }\n  }\n\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: Column(children: [\n      SwitchListTile(\n        title: const Text('Compact list'),\n        value: compact,\n        onChanged: ready && !saving ? save : null,\n      ),\n      Text(message),\n    ]),\n  );\n}",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  }
]

