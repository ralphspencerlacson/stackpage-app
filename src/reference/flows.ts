import type { Lesson } from './catalog'
import { laravel } from '../languages/php/libraries/laravel'
import { flutter } from '../languages/dart/libraries/flutter'

const login = laravel.entries.find(entry => entry.id === 'laravel-authentication-token')!
const upload = laravel.entries.find(entry => entry.id === 'laravel-uploads-avatar')!
const pagination = flutter.entries.find(entry => entry.id === 'flutter-pagination-api')!

function flow(id: string, title: string, request: string, explanation: string, server: string,
  mobile: string, browser: string, output: string, pitfall: string, related: string[]): Lesson[] {
  return ['Flutter','React'].map(client => ({
    id: 'flow-' + client.toLowerCase() + '-' + id, topic: 'Laravel + ' + client, title,
    explanation, context: 'Use this route in routes/api.php with API routing enabled. ' +
      (client === 'Flutter' ? 'Client fragment for an async method with http.Client client, HTTPS origin base, dart:convert and package:http as http.'
        : 'Client fragment for an async React event handler with a same-origin Laravel API.'),
    syntax: request.split('\n')[0], practical: request, output, pitfall, related,
    mode: client === 'Flutter' ? 'dart' : 'jsx',
    codeFile: client === 'Flutter' ? 'Flutter · async handler' : 'React · async handler',
    code: client === 'Flutter' ? mobile : browser, files: { 'routes/api.php': server },
  }))
}

export const flows = [
  ...flow('register','Register a new user','POST /api/register\nJSON · name, email, password, password_confirmation',
    'Collect the four fields in a map named fields. Validate the confirmation on the server and return only the new ID.',
    `<?php
use App\\Models\\User;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Hash;
use Illuminate\\Support\\Facades\\Route;

Route::post('/register', function (Request $request) {
    $data = $request->validate([
        'name' => 'required|string|max:100',
        'email' => 'required|email|max:255|unique:users,email',
        'password' => 'required|string|min:12|confirmed',
    ]);
    $user = new User();
    $user->name = $data['name'];
    $user->email = $data['email'];
    $user->password = Hash::make($data['password']);
    $user->save();
    return response()->json(['data' => ['id' => $user->id]], 201);
})->middleware('throttle:5,1');`,
    `final response = await client.post(Uri.parse(base + '/api/register'),
  headers: {'Accept':'application/json','Content-Type':'application/json'},
  body: jsonEncode(fields));
final result = jsonDecode(response.body);
if (response.statusCode == 422) return result['errors'];
if (response.statusCode != 201) throw Exception('Registration failed');
return result['data'];`,
    `const response = await fetch('/api/register', {
  method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  body: JSON.stringify(fields)
});
const result = await response.json();
if (response.status === 422) return result.errors;
if (!response.ok) throw Error('Registration failed');
return result.data;`,
    '201 returns the new ID. A duplicate email or mismatched password confirmation returns 422.',
    'Keep a unique index on email. Registration does not itself issue a session.', ['laravel-authentication-token']),
  ...flow('login','Exchange credentials for a test session','POST /api/tokens\nJSON · email, password, device_name',
    'Use the Sanctum token endpoint with HasApiTokens on User and migrated token tables. This example connects the test clients to the private task endpoints.',
    login.code,
    `final response = await client.post(Uri.parse(base + '/api/tokens'),
  headers: {'Accept':'application/json','Content-Type':'application/json'},
  body: jsonEncode({'email':email,'password':password,'device_name':'Flutter'}));
if (response.statusCode != 201) throw Exception('Sign in failed');
return jsonDecode(response.body)['token'] as String;`,
    `const response = await fetch('/api/tokens', {
  method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password, device_name: 'Demo' })
});
if (response.status !== 201) throw Error('Sign in failed');
const { token } = await response.json();
setToken(token);`,
    '201 returns the token once. Use it in Authorization: Bearer on subsequent requests.',
    'Keep the demo token in memory only. Use Sanctum cookie authentication for a first-party browser SPA.', ['laravel-authentication-token','flutter-authentication-token']),
  ...flow('search','Search and filter tasks','GET /api/v1/search?q=read&completed=0',
    'Filter the signed-in user’s records before pagination. Supply token and a search string named query. Clear old page state when the query changes.',
    `<?php
use App\\Models\\Task;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Route;

Route::get('/v1/search', function (Request $request) {
    $filters = $request->validate([
        'q' => 'nullable|string|max:80',
        'completed' => 'sometimes|boolean',
    ]);
    $tasks = Task::where('user_id', $request->user()->id);
    if (isset($filters['q'])) {
        $tasks->where('title', 'like', '%'.$filters['q'].'%');
    }
    if (isset($filters['completed'])) {
        $tasks->where('completed', $request->boolean('completed'));
    }
    return $tasks->select('id','title','completed')->orderBy('id')->paginate(10)->withQueryString();
})->middleware('auth:sanctum');`,
    `final uri = Uri.parse(base + '/api/v1/search').replace(
  queryParameters: {'q': query, 'completed':'0'});
final response = await client.get(uri, headers: {
  'Authorization':'Bearer ' + token, 'Accept':'application/json'});
if (response.statusCode != 200) throw Exception('Search failed');
return jsonDecode(response.body)['data'];`,
    `const params = new URLSearchParams({ q: query, completed: '0' });
const response = await fetch('/api/v1/search?' + params, {
  headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' }
});
if (!response.ok) throw Error('Search failed');
return (await response.json()).data;`,
    '200 returns matching unfinished tasks and next_page_url. No matches returns an empty data array.',
    'A percent or underscore in a LIKE query acts as a wildcard. Ignore stale responses when typing quickly.', ['laravel-controllers-crud','flutter-pagination-api']),
  ...flow('upload','Upload a profile image','POST /api/avatar\nmultipart/form-data · avatar',
    'Send a selected image as multipart data. Supply a test token, Flutter image bytes or a browser File named file.',
    upload.code,
    `final request = http.MultipartRequest('POST', Uri.parse(base + '/api/avatar'))
  ..headers.addAll({'Authorization':'Bearer ' + token,'Accept':'application/json'})
  ..files.add(http.MultipartFile.fromBytes('avatar', bytes, filename:'avatar.jpg'));
final response = await http.Response.fromStream(await client.send(request));
if (response.statusCode != 201) throw Exception('Upload failed');
return jsonDecode(response.body)['data']['path'];`,
    `const body = new FormData();
body.append('avatar', file);
const response = await fetch('/api/avatar', {
  method: 'POST', body, headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' }
});
if (response.status !== 201) throw Error('Upload failed');
return (await response.json()).data.path;`,
    '201 returns a private storage path. A non-image or oversized file fails validation.',
    'Allow the client to generate the multipart boundary. A stored path is not a public URL.', ['laravel-uploads-avatar']),
  { ...pagination, id: 'flow-flutter-scroll', topic: 'Laravel + Flutter', title: 'Trigger pagination near the list boundary',
    mode: 'dart', codeFile: 'lib/main.dart',
    code: `import 'package:flutter/material.dart';
import 'dart:convert';
import 'package:http/http.dart' as http;

void main() => runApp(const MaterialApp(home: Example()));

class Example extends StatefulWidget {
  const Example({super.key});
  @override
  State<Example> createState() => _ExampleState();
}

class _ExampleState extends State<Example> {
  final client = http.Client();
  final titles = <String>[];
  int page = 1;
  bool busy = false;
  bool hasMore = true;
  String? error;

  @override
  void initState() {
    super.initState();
    loadMore();
  }

  Future<void> loadMore() async {
    if (busy || !hasMore) return;
    setState(() { busy = true; error = null; });
    try {
      const base = String.fromEnvironment('API_BASE_URL');
      final uri = Uri.parse(base + '/api/notes').replace(
        queryParameters: {'page': page.toString(), 'per_page': '10'},
      );
      final response = await client.get(uri, headers: {
        'Accept': 'application/json',
      }).timeout(const Duration(seconds: 10));
      if (response.statusCode != 200) throw Exception('Page request failed');
      final json = jsonDecode(response.body) as Map<String, dynamic>;
      final incoming = (json['data'] as List).map(
        (item) => (item as Map<String, dynamic>)['title'] as String,
      ).toList();
      if (!mounted) return;
      setState(() {
        titles.addAll(incoming);
        page++;
        hasMore = json['next_page_url'] != null;
      });
    } catch (_) {
      if (mounted) setState(() => error = 'Could not load this page');
    } finally {
      if (mounted) setState(() => busy = false);
    }
  }

  @override
  void dispose() {
    client.close();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Column(children: [
      Expanded(child: NotificationListener<ScrollNotification>(
        onNotification: (event) {
          if (event.metrics.extentAfter < 240 && !busy && hasMore && error == null) {
            WidgetsBinding.instance.addPostFrameCallback((_) {
              if (mounted) loadMore();
            });
          }
          return false;
        },
        child: ListView.builder(
        itemCount: titles.length,
        itemBuilder: (context, index) => ListTile(title: Text(titles[index])),
      ))),
      if (error != null) Text(error!),
      if (hasMore) FilledButton(
        onPressed: busy ? null : loadMore,
        child: Text(busy ? 'Loading...' : error != null ? 'Retry' : 'Load more'),
      ),
      if (!hasMore) const Text('All notes loaded'),
    ]),
  );
}`,
    explanation: 'Request the next page as the user approaches the end of the list. Keep the manual button for short lists and retries.',
    output: 'Scrolling within 240 logical pixels of the end schedules another page if available. Failures leave a retry button.',
    practical: 'GET /api/notes?page=2&per_page=10', related: ['laravel-pagination-notes','flutter-pagination-api'],
    files: { 'routes/api.php': laravel.entries.find(entry => entry.id === 'laravel-pagination-notes')!.code } } as Lesson,
]
