import { flows } from './flows'
import { laravel } from '../languages/php/libraries/laravel'
import { flutter } from '../languages/dart/libraries/flutter'
import { reference, type Lesson } from './catalog'

const backend = laravel.entries.find(e => e.id === 'laravel-controllers-crud')!
const mobile = flutter.entries.find(e => e.id === 'flutter-http-service-crud')!
const reactClient = `// src/tasks.js
export function taskClient(token) {
  return async function request(path = '', method = 'GET', body) {
    const response = await fetch('/api/v1/tasks' + path, {
      method,
      headers: {
        Accept: 'application/json',
        Authorization: 'Bearer ' + token,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (response.status === 204) return;
    const json = await response.json();
    if (!response.ok) {
      const message = response.status === 401 ? 'Sign in again'
        : json.errors?.title?.[0] ?? json.message ?? 'Request failed';
      throw new Error(message);
    }
    return json;
  };
}`
const reactScreen = `import { useState } from 'react';
import { taskClient } from './tasks';

export default function App() {
  const [token, setToken] = useState('');
  const [page, setPage] = useState(null);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const request = taskClient(token);

  async function run(action) {
    if (busy) return;
    setBusy(true);
    setError('');
    try { await action(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function load(number) {
    setPage(await request('?page=' + number));
  }

  return <main>
    <h1>Tasks</h1>
    <fieldset disabled={busy}>
      <label>Test token <input type="password" value={token}
        onChange={e => { setToken(e.target.value); setPage(null); }} /></label>
      <button disabled={!token} onClick={() => run(() => load(1))}>Load</button>
      {page && <>
        <form onSubmit={e => {
          e.preventDefault();
          run(async () => {
            const { data } = await request('', 'POST', { title });
            setTitle('');
            setPage({ ...page, data: [...page.data, data] });
          });
        }}>
          <label>Title <input value={title} onChange={e => setTitle(e.target.value)} /></label>
          <button>Add</button>
        </form>
        {page.data.map(task => <div key={task.id}>
          <label><input type="checkbox" checked={task.completed}
            onChange={() => run(async () => {
              const { data } = await request('/' + task.id, 'PATCH',
                { completed: !task.completed });
              setPage({ ...page, data: page.data.map(t => t.id === data.id ? data : t) });
            })} />{task.title}</label>
          <button onClick={() => run(async () => {
            await request('/' + task.id, 'DELETE');
            setPage({ ...page, data: page.data.filter(t => t.id !== task.id) });
          })}>Delete</button>
        </div>)}
        <button disabled={!page.links.prev}
          onClick={() => run(() => load(page.meta.current_page - 1))}>Previous</button>
        <button disabled={!page.links.next}
          onClick={() => run(() => load(page.meta.current_page + 1))}>Next</button>
      </>}
    </fieldset>
    {error && <p role="alert">{error}</p>}
  </main>;
}`

const steps = [
  ['list','Load the first page','GET /api/v1/tasks?page=1','api.list()',"request('?page=1')",'200 · data is an array, links.next is a URL or null, meta.current_page is 1.','index filters by the authenticated user before paginating. Read links.next to decide whether another page exists.'],
  ['create','Create a task','POST /api/v1/tasks\n{"title":"Read"}',"api.create('Read')","request('', 'POST', { title: 'Read' })",'201 · data contains an ID, title and completed flag.','StoreTaskRequest validates the title. The controller assigns user_id. Append the returned record only after success.'],
  ['validate','Display validation errors','POST /api/v1/tasks\n{"title":""}',"api.create('')","request('', 'POST', { title: '' })",'422 · errors.title[0] contains the field message.','The request class rejects the empty title before the controller runs. Keep the form open and preserve user input.'],
  ['toggle','Mark a task incomplete','PATCH /api/v1/tasks/7\n{"completed":false}','api.update(7, completed: false)',"request('/7', 'PATCH', { completed: false })",'200 · data.completed is false and the title stays unchanged.','Replace 7 with your task ID. UpdateTaskRequest accepts missing fields on PATCH. Replace the matching row by ID.'],
  ['delete','Delete a task','DELETE /api/v1/tasks/7','api.delete(7)',"request('/7', 'DELETE')",'204 · empty response. The row disappears.','Use a disposable task ID. The controller checks ownership first. Skip JSON decoding on 204.'],
  ['expired','Recover from a revoked token','GET /api/v1/tasks','api.list()', 'request()','401 · request rejected. Sign in again.','Revoke the current token using the Laravel Authentication lesson. Discard stale credentials and old user data before reconnecting.'],
]
export const fullStack = reference('full-stack', 'Full Stack', 'Trace requests from Flutter or React through a Laravel API.',
  [...flows, ...['Flutter','React'].flatMap(client => steps.map(([id,title,request,dart,js,output,details]): Lesson => {
    const native = client === 'Flutter'
    return {
      id: 'stack-' + client.toLowerCase() + '-' + id, topic: 'Laravel + ' + client, title,
      explanation: details, syntax: 'await ' + (native ? dart : js) + ';', mode: native ? 'dart' : 'jsx',
      context: 'Start with the Laravel CRUD controller and Sanctum token lessons linked below. Use Accept: application/json and a bearer token. ' +
        (native ? 'Add http and run flutter run --dart-define=API_BASE_URL=https://your-host. Connect with a test token.' :
          'Use a Vite React project with /api proxied to Laravel or served on the same origin. Enter a disposable test token in memory and select Load.'),
      codeFile: native ? mobile.codeFile : 'src/App.jsx', code: native ? mobile.code : reactScreen,
      files: { ...(native ? mobile.files : { 'src/tasks.js': reactClient }), [backend.codeFile!]: backend.code, ...backend.files },
      practical: request, output, details: 'The example uses a test token. The client displays local changes until you reload the current page. Refresh pagination after writes if totals must be exact.',
      pitfall: 'Use the resource collection envelope for this endpoint. A plain paginator has different pagination keys.',
      exercise: 'Repeat this request as a second user and check that private records stay isolated.',
      related: ['laravel-controllers-crud','laravel-authentication-token','laravel-authentication-revoke', native ? 'flutter-http-service-crud' : 'laravel-testing-crud'],
    }
  }))])
