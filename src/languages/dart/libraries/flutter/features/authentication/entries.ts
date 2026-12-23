import type { FlutterEntry } from '../../content'

export const entries: FlutterEntry[] = [
  {
    "topic": "Authentication",
    "id": "flutter-authentication-token",
    "title": "Log in and call an authenticated API",
    "explanation": "Exchange credentials for a Sanctum token, then attach it to a protected request.",
    "syntax": "headers: {'Accept': 'application/json', 'Authorization': 'Bearer ' + token}",
    "context": "Add http and configure API_BASE_URL to your HTTPS Laravel host. Complete both Laravel Authentication lessons and create a test user. Replace lib/main.dart and run on a native Flutter target.",
    "output": "Valid credentials display the user's name. Sign out revokes the current token. A rejected or expired token requires signing in again.",
    "details": "The demo keeps the token only in memory. For persistent native sessions, use platform-backed secure storage and clear it on logout; do not use ordinary preferences. Browser SPA authentication needs a separate cookie/CORS design.",
    "pitfall": "Do not embed credentials or bearer tokens in source code, logs, or build-time constants.",
    "exercise": "Move the token and request methods into a session service shared by multiple screens.",
    "source": "https://docs.flutter.dev/cookbook/networking/authenticated-requests",
    "keywords": [
      "auth",
      "sanctum",
      "login",
      "logout",
      "bearer",
      "token"
    ],
    "code": "import 'package:flutter/material.dart';\nimport 'dart:convert';\nimport 'package:http/http.dart' as http;\n\nvoid main() => runApp(const MaterialApp(home: Example()));\n\nclass Example extends StatefulWidget {\n  const Example({super.key});\n  @override\n  State<Example> createState() => _ExampleState();\n}\n\nclass _ExampleState extends State<Example> {\n  final email = TextEditingController();\n  final password = TextEditingController();\n  final client = http.Client();\n  String? token;\n  String status = 'Sign in';\n  bool busy = false;\n  static const base = String.fromEnvironment('API_BASE_URL');\n\n  Future<void> signIn() async {\n    if (busy) return;\n    setState(() => busy = true);\n    try {\n      final response = await client.post(\n        Uri.parse(base + '/api/tokens'),\n        headers: {'Accept': 'application/json', 'Content-Type': 'application/json'},\n        body: jsonEncode({\n          'email': email.text.trim(),\n          'password': password.text,\n          'device_name': 'Flutter demo',\n        }),\n      ).timeout(const Duration(seconds: 10));\n      if (!mounted) return;\n      if (response.statusCode != 201) {\n        setState(() => status = 'Sign in failed: ' + response.statusCode.toString());\n        return;\n      }\n      final value = (jsonDecode(response.body) as Map<String, dynamic>)['token'];\n      if (value is! String) throw const FormatException('Missing token');\n      token = value;\n      password.clear();\n      final profile = await client.get(\n        Uri.parse(base + '/api/me'),\n        headers: {'Accept': 'application/json', 'Authorization': 'Bearer ' + value},\n      ).timeout(const Duration(seconds: 10));\n      if (!mounted) return;\n      if (profile.statusCode == 401) {\n        token = null;\n        setState(() => status = 'Session expired. Sign in again.');\n      } else if (profile.statusCode == 200) {\n        final data = (jsonDecode(profile.body) as Map<String, dynamic>)['data']\n            as Map<String, dynamic>;\n        setState(() => status = 'Welcome, ' + data['name'].toString());\n      } else {\n        setState(() => status = 'Profile request failed');\n      }\n    } catch (_) {\n      if (mounted) setState(() => status = 'Connection failed. Try again.');\n    } finally {\n      if (mounted) setState(() => busy = false);\n    }\n  }\n\n  Future<void> signOut() async {\n    final current = token;\n    if (current == null || busy) return;\n    setState(() => busy = true);\n    try {\n      final response = await client.delete(\n        Uri.parse(base + '/api/tokens/current'),\n        headers: {'Accept': 'application/json', 'Authorization': 'Bearer ' + current},\n      ).timeout(const Duration(seconds: 10));\n      if (!mounted) return;\n      if (response.statusCode == 204 || response.statusCode == 401) {\n        setState(() { token = null; status = 'Signed out'; });\n      } else {\n        setState(() => status = 'Could not revoke session. Try again.');\n      }\n    } catch (_) {\n      if (mounted) setState(() => status = 'Connection failed. Retry sign out.');\n    } finally {\n      if (mounted) setState(() => busy = false);\n    }\n  }\n\n  @override\n  void dispose() {\n    email.dispose();\n    password.dispose();\n    client.close();\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    body: Padding(\n      padding: const EdgeInsets.all(24),\n      child: ListView(children: [\n        TextField(controller: email, decoration: const InputDecoration(labelText: 'Email')),\n        TextField(controller: password, obscureText: true,\n          decoration: const InputDecoration(labelText: 'Password')),\n        FilledButton(onPressed: busy || token != null ? null : signIn,\n          child: const Text('Sign in')),\n        TextButton(onPressed: busy || token == null ? null : signOut,\n          child: const Text('Sign out')),\n        Text(status),\n      ]),\n    ),\n  );\n}",
    "compatibility": "Flutter stable with Dart 3 and Material 3. Install any packages specified in the run instructions; widget tests use flutter_test from the SDK."
  }
]

