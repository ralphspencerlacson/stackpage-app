import { lessons, reference } from './catalog'

const pairs: Record<string, [string, string, string, string, string][]> = {
  Laravel: [
    ['find vs first','Find by primary key','Task::find(7);','Read the first matching row',"Task::where('completed', false)->orderBy('id')->first();"],
    ['get vs all','Apply filters before loading',"Task::where('completed', true)->get();",'Load every visible record in a small table','Task::all();'],
    ['hasOne vs belongsTo','User has one profile','return $this->hasOne(Profile::class);','Profile holds user_id','return $this->belongsTo(User::class);'],
    ['with vs load','Fetch relations with the initial query',"User::with('tasks')->get();",'Load relations on retrieved models',"$users->load('tasks');"],
    ['resource vs apiResource','Include create and edit form routes',"Route::resource('tasks', TaskController::class);",'Only register API actions',"Route::apiResource('tasks', TaskController::class);"],
    ['PUT vs PATCH','Replace all writable fields',"$this->putJson('/api/v1/tasks/7', ['title'=>'Read','completed'=>true]);",'Send only changed fields',"$this->patchJson('/api/v1/tasks/7', ['completed'=>false]);"],
    ['Gates vs policies','Check a general ability',"Gate::authorize('view-dashboard');",'Delegate a model action to its policy',"Gate::authorize('update', $task);"],
  ],
  Flutter: [
    ['Stateless vs Stateful','Render configuration','class Heading extends StatelessWidget { /* build */ }','Own changing local state','class Counter extends StatefulWidget { /* createState */ }'],
    ['Expanded vs Flexible','Require the allocated width','Expanded(child: label)','Allow a smaller child','Flexible(child: label)'],
    ['Future vs Stream','Wait for one result','final page = await api.list();','Observe a series of events','await for (final item in events) { print(item); }'],
    ['Row vs Wrap','Keep children on one line','Row(children: chips)','Flow onto new lines','Wrap(spacing: 8, children: chips)'],
    ['HTTP vs Dio','Inject a lightweight HTTP client','final client = http.Client();','Configure interceptors on Dio','final dio = Dio()..interceptors.add(interceptor);'],
    ['Provider vs Riverpod','Read from the widget tree with provider','final cart = context.watch<Cart>();','Subscribe with a Riverpod ref','final cart = ref.watch(cartProvider);'],
    ['Hot reload vs restart','Preserve current widget state during UI edits','r','Re-run main and initialize state again','R'],
  ],
  JavaScript: [
    ['let vs const','Allow reassignment','let page = 1; page++;','Keep a stable binding','const limit = 10;'],
    ['map vs forEach','Build a transformed array','const ids = tasks.map(t => t.id);','Perform a side effect for each item','tasks.forEach(t => console.log(t.id));'],
    ['Loose vs strict equality','Compare after coercion',"0 == '0' // true",'Compare without type coercion',"0 === '0' // false"],
    ['Async await vs promise chains','Use sequential control flow','const user = await loadUser();','Compose promise handlers','loadUser().then(render).catch(report);'],
    ['null vs undefined','Represent an intentional absence','const selected = null;','Observe an absent key','const value = ({}).missing;'],
    ['Spread vs rest','Expand values','const copy = [...tasks];','Collect remaining values','const [first, ...others] = tasks;'],
    ['Objects vs Maps','Represent a record with named fields',"const task = { title: 'Read' };",'Associate values with arbitrary keys',"const labels = new Map([[task, 'Today']]);"],
  ],
}
export const comparisons = reference('compare', 'Comparisons', 'Compare two approaches and see when each fits.',
  Object.entries(pairs).flatMap(([topic, rows]) => lessons('compare', topic === 'Laravel' ? 'php' : topic === 'Flutter' ? 'dart' : 'javascript',
    rows.map(([title, left, a, right, b]) => [topic, title, left + '. ' + right + '.', a, '', '', b]))
    .map((entry, index) => ({ ...entry, context: rows[index][1], details: rows[index][3], syntax: entry.code + '\n' + entry.practical }))))
