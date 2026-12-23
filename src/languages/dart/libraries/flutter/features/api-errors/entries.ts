import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "API Errors",
    "id": "flutter-api-validation",
    "title": "Map Laravel validation errors to form feedback",
    "explanation": "Read a 422 errors map separately from transport failures and other HTTP statuses.",
    "syntax": "if (response.statusCode == 422) { /* read errors.title */ }",
    "context": "Add the http package and run with API_BASE_URL as in HTTP Requests. Register Laravel's POST /api/notes/validate endpoint. This is a validation-only demo, so no token is required.",
    "output": "An empty title shows the server's validation error beneath the field. Valid text displays Title accepted.",
    "details": "The HTTP status selects the parsing path. The submit button is disabled while work is pending, and mounted protects updates after navigation.",
    "pitfall": "Do not show raw stack traces or assume an HTML proxy error has Laravel's JSON shape.",
    "exercise": "Handle HTTP 429 with a dedicated retry-later message.",
    "source": "https://docs.flutter.dev/cookbook/networking/fetch-data",
    "keywords": [
      "422",
      "validation",
      "errors",
      "form",
      "retry"
    ],
    "code": "import 'package:flutter/material.dart';\nimport 'dart:convert';\nimport 'package:http/http.dart' as http;\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  final title = TextEditingController();\n  final client = http.Client();\n  bool busy = false;\n  String? error;\n  String message = '';\n\n  Future<void> submit() async {\n    if (busy) return;\n    setState(() { busy = true; error = null; message = ''; });\n    try {\n      const base = String.fromEnvironment('API_BASE_URL');\n      final response = await client.post(\n        Uri.parse(base + '/api/notes/validate'),\n        headers: {'Accept': 'application/json', 'Content-Type': 'application/json'},\n        body: jsonEncode({'title': title.text}),\n      ).timeout(const Duration(seconds: 10));\n      if (!mounted) return;\n      if (response.statusCode == 422) {\n        final json = jsonDecode(response.body) as Map<String, dynamic>;\n        final errors = json['errors'] as Map<String, dynamic>;\n        setState(() => error = (errors['title'] as List?)?.first.toString()\n            ?? 'Check your input');\n      } else if (response.statusCode == 200) {\n        setState(() => message = 'Title accepted');\n      } else {\n        setState(() => message = 'Request failed: ' + response.statusCode.toString());\n      }\n    } catch (_) {\n      if (mounted) setState(() => message = 'Unable to submit. Try again.');\n    } finally {\n      if (mounted) setState(() => busy = false);\n    }\n  }\n\n  @override\n  void dispose() {\n    title.dispose();\n    client.close();\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: Padding(\n      padding: const EdgeInsets.all(24),\n      child: Column(children: [\n        TextField(controller: title, decoration: InputDecoration(\n          labelText: 'Title', errorText: error)),\n        FilledButton(onPressed: busy ? null : submit, child: const Text('Check')),\n        Text(message),\n      ]),\n    ),\n  );\n}",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  }
]

