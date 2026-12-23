import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "Models",
    "id": "flutter-models-json",
    "title": "Decode API data into a typed model",
    "explanation": "Convert a decoded JSON map into a Dart value with explicit field validation.",
    "syntax": "final note = Note.fromJson(jsonDecode(body)['data'] as Map<String, dynamic>);",
    "output": "Read a chapter appears on screen.",
    "details": "The model validates its contract at the decoding boundary. The data envelope matches the Laravel resource lesson.",
    "pitfall": "Do not scatter unchecked dynamic field access throughout widgets.",
    "exercise": "Add an optional body property and test a payload where it is absent.",
    "source": "https://docs.flutter.dev/data-and-backend/serialization/json",
    "keywords": [
      "model",
      "json",
      "decode",
      "serialization",
      "type"
    ],
    "code": "import 'package:flutter/material.dart';\nimport 'dart:convert';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Note {\n  const Note({required this.id, required this.title});\n  final int id;\n  final String title;\n\n  factory Note.fromJson(Map<String, dynamic> json) {\n    if (json['id'] is! int || json['title'] is! String) {\n      throw const FormatException('Invalid note response');\n    }\n    return Note(id: json['id'] as int, title: json['title'] as String);\n  }\n}\n\nclass Example extends StatelessWidget {\n  const Example({super.key});\n  @override\n  Widget build(BuildContext context) {\n    final json = jsonDecode('{\"data\":{\"id\":1,\"title\":\"Read a chapter\"}}')\n        as Map<String, dynamic>;\n    final note = Note.fromJson(json['data'] as Map<String, dynamic>);\n    return Scaffold(body: Center(child: Text(note.title)));\n  }\n}",
    "context": "Replace lib/main.dart in a Flutter project with this complete example and run flutter run on a configured target.",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  },
  {
    "id": "flutter-models-resource-page",
    "topic": "Models",
    "title": "Model single resources and paginated collections",
    "explanation": "Define separate classes for one record and a page so widgets do not need to understand Laravel's data and links envelopes.",
    "syntax": "final page = TaskPage.fromJson(jsonDecode(responseBody) as Map<String, dynamic>);",
    "codeFile": "lib/main.dart",
    "code": "import 'dart:convert';\nimport 'package:flutter/material.dart';\nimport 'task.dart';\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatelessWidget {\n  const Example({super.key});\n  @override\n  Widget build(BuildContext context) {\n    final body = jsonDecode(\n      '{\"data\":[{\"id\":7,\"title\":\"Read\",\"completed\":false}],'\n      '\"links\":{\"next\":null},\"meta\":{\"current_page\":1}}'\n    ) as Map<String, dynamic>;\n    final page = TaskPage.fromJson(body);\n    return Scaffold(body: Center(child: Text(\n      page.tasks.first.title + ' | has more: ' + page.hasMore.toString(),\n    )));\n  }\n}",
    "files": {
      "lib/task.dart": "class Task {\n  const Task({required this.id, required this.title, required this.completed});\n  final int id;\n  final String title;\n  final bool completed;\n\n  factory Task.fromJson(Map<String, dynamic> json) {\n    if (json['id'] is! int || json['title'] is! String || json['completed'] is! bool) {\n      throw const FormatException('Invalid task');\n    }\n    return Task(\n      id: json['id'] as int,\n      title: json['title'] as String,\n      completed: json['completed'] as bool,\n    );\n  }\n}\n\nclass TaskPage {\n  const TaskPage({required this.tasks, required this.hasMore});\n  final List<Task> tasks;\n  final bool hasMore;\n\n  factory TaskPage.fromJson(Map<String, dynamic> json) {\n    final data = json['data'];\n    final links = json['links'];\n    if (data is! List || links is! Map<String, dynamic>) {\n      throw const FormatException('Invalid paginated response');\n    }\n    return TaskPage(\n      tasks: data.map((item) => Task.fromJson(item as Map<String, dynamic>)).toList(),\n      hasMore: links['next'] != null,\n    );\n  }\n}"
    },
    "context": "Save lib/main.dart and lib/task.dart in a Flutter project. This example uses a local JSON fixture and needs no server or package.",
    "output": "Read | has more: false appears. A wrong id type or missing completed field causes a FormatException.",
    "details": "Task validates record fields. TaskPage validates the collection container and maps each record through Task.fromJson. The model intentionally ignores extra response fields, allowing additive API metadata changes.",
    "pitfall": "Do not treat a bare paginator's next_page_url and a resource collection's links.next as the same contract; match the endpoint you actually call.",
    "exercise": "Add a second record and a non-null links.next value, then render the count and next-page state.",
    "source": "https://docs.flutter.dev/data-and-backend/serialization/json",
    "keywords": [
      "model",
      "class",
      "factory",
      "fromJson",
      "pagination",
      "resource"
    ],
    "compatibility": "Flutter stable with Dart 3. Install http where specified; tests use flutter_test. Save each file block at the indicated path."
  }
]
