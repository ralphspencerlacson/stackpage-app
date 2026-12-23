import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "Pagination",
    "id": "flutter-pagination-api",
    "title": "Load the next page without duplicating requests",
    "explanation": "Append a bounded page of Laravel results and stop when next_page_url is null.",
    "syntax": "final hasMore = json['next_page_url'] != null;",
    "context": "Add http, set API_BASE_URL, and use Laravel's Pagination lesson with at least 15 demo notes. This sample targets its public local-demo endpoint; add your session header when protecting it.",
    "output": "The first ten notes load. Load more appends the next page; the button disappears after the last page.",
    "details": "The page counter advances only after success, so retry requests the failed page. The busy guard prevents overlapping appends.",
    "pitfall": "Reset both page and items when filters change. Offset pagination can shift if the server dataset changes.",
    "exercise": "Add a refresh action that resets pagination before fetching page one.",
    "source": "https://docs.flutter.dev/cookbook/networking/fetch-data",
    "keywords": [
      "pagination",
      "api",
      "load more",
      "retry",
      "page"
    ],
    "code": "import 'package:flutter/material.dart';\nimport 'dart:convert';\nimport 'package:http/http.dart' as http;\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  final client = http.Client();\n  final titles = <String>[];\n  int page = 1;\n  bool busy = false;\n  bool hasMore = true;\n  String? error;\n\n  @override\n  void initState() {\n    super.initState();\n    loadMore();\n  }\n\n  Future<void> loadMore() async {\n    if (busy || !hasMore) return;\n    setState(() { busy = true; error = null; });\n    try {\n      const base = String.fromEnvironment('API_BASE_URL');\n      final uri = Uri.parse(base + '/api/notes').replace(\n        queryParameters: {'page': page.toString(), 'per_page': '10'},\n      );\n      final response = await client.get(uri, headers: {\n        'Accept': 'application/json',\n      }).timeout(const Duration(seconds: 10));\n      if (response.statusCode != 200) throw Exception('Page request failed');\n      final json = jsonDecode(response.body) as Map<String, dynamic>;\n      final incoming = (json['data'] as List).map(\n        (item) => (item as Map<String, dynamic>)['title'] as String,\n      ).toList();\n      if (!mounted) return;\n      setState(() {\n        titles.addAll(incoming);\n        page++;\n        hasMore = json['next_page_url'] != null;\n      });\n    } catch (_) {\n      if (mounted) setState(() => error = 'Could not load this page');\n    } finally {\n      if (mounted) setState(() => busy = false);\n    }\n  }\n\n  @override\n  void dispose() {\n    client.close();\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: Column(children: [\n      Expanded(child: ListView.builder(\n        itemCount: titles.length,\n        itemBuilder: (context, index) => ListTile(title: Text(titles[index])),\n      )),\n      if (error != null) Text(error!),\n      if (hasMore) FilledButton(\n        onPressed: busy ? null : loadMore,\n        child: Text(busy ? 'Loading...' : error != null ? 'Retry' : 'Load more'),\n      ),\n      if (!hasMore) const Text('All notes loaded'),\n    ]),\n  );\n}",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  }
]

