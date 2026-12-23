import { lessons, reference, type Lesson } from './catalog'

const groups: Record<string, [string, string, string][]> = {
  'Laravel Artisan': [
    ['php artisan route:list --path=api -v', 'Inspect API routes', 'Check the verb, URI, action and middleware before debugging a 404 or 405.'],
    ['php artisan make:model Product -m', 'Generate a model and migration', 'Edit the generated migration before applying it.'],
    ['php artisan make:controller Api/ProductController --api', 'Generate a CRUD controller', 'Add an apiResource registration to expose the actions.'],
    ['php artisan make:request StoreProductRequest', 'Generate validation rules', 'Check authorize() and rules() before injecting the class.'],
    ['php artisan make:resource ProductResource', 'Shape a JSON response', 'Choose the public fields in toArray().'],
    ['php artisan migrate:status', 'Inspect migrations', 'Check which changes are pending on the selected connection.'],
    ['php artisan test --filter=TaskApiTest', 'Run one test class', 'Use a dedicated testing database.'],
  ],
  Composer: [
    ['composer install','Install locked dependencies','Use the committed lockfile when setting up an existing project.'],
    ['composer show --direct','List direct packages','Inspect installed versions before choosing an upgrade.'],
    ['composer dump-autoload','Rebuild autoload maps','Check namespace and file case first if a class cannot be found.'],
    ['composer validate','Check package metadata','Check composer.json and lockfile consistency.'],
  ],
  Flutter: [
    ['flutter doctor -v','Diagnose the toolchain','Inspect individual SDK and device checks.'],
    ['flutter devices','List targets','Use the reported device ID with flutter run -d.'],
    ['flutter pub add http','Add the HTTP client','Run from the project containing pubspec.yaml.'],
    ['flutter run --dart-define=API_BASE_URL=https://api.example.com','Configure the API host','Replace the host and restart the app to apply a build definition.'],
    ['flutter test test/task_screen_test.dart','Run a widget test','Check the test file path relative to the project root.'],
    ['flutter analyze','Review static diagnostics','Fix the first type error before chasing dependent diagnostics.'],
  ],
  Dart: [
    ['dart format --output=none --set-exit-if-changed lib','Check formatting','Returns a nonzero status when files need formatting.'],
    ['dart analyze','Check types','Run in the package root after fetching dependencies.'],
    ['dart run bin/main.dart','Run a CLI program','Choose the entry file that declares main().'],
  ],
  Git: [
    ['git status --short','Inspect local changes','The first column represents the index and the second the working tree.'],
    ['git diff --staged','Review staged changes','Compare the next commit with HEAD.'],
    ['git log --oneline -10','Read recent history','Use a short commit ID with git show for details.'],
    ['git switch -c feature/tasks','Start a feature branch','Creates a branch at the current commit and switches to it.'],
  ],
  'Node packages': [
    ['npm ci','Reproduce a locked install','Requires a matching package-lock.json and replaces local node_modules.'],
    ['npm run build','Build an npm project','Runs the build script defined in package.json.'],
    ['pnpm install --frozen-lockfile','Install with pnpm','Fails if the lockfile needs updating.'],
    ['yarn install --immutable','Install with modern Yarn','Uses Yarn 2+ and refuses lockfile changes.'],
  ],
  Docker: [
    ['docker compose ps','Inspect services','Check container status and published ports.'],
    ['docker compose logs --tail=100 api','Read recent API logs','Replace api with the Compose service name.'],
    ['docker compose up -d','Start the project','Creates or recreates services in the current Compose project.'],
  ],
  Linux: [
    ['pwd','Show the working directory','Check where relative paths resolve.'],
    ['df -h','Check filesystem space','Inspect the mount containing the application data.'],
    ['tail -n 50 storage/logs/laravel.log','Inspect recent log lines','Use the configured log path if the application writes elsewhere.'],
  ],
  SQL: [
    ['SELECT id, title FROM tasks WHERE completed = FALSE ORDER BY id LIMIT 10;', 'Find unfinished tasks','A deterministic order keeps the first ten records predictable.'],
    ['SELECT user_id, COUNT(*) AS total FROM tasks GROUP BY user_id;', 'Count tasks per owner','Each row represents one owner.'],
    ['SELECT u.id, COUNT(t.id) FROM users u LEFT JOIN tasks t ON t.user_id = u.id GROUP BY u.id;', 'Include owners without tasks','COUNT(t.id) excludes missing right-side rows.'],
  ],
}
const entries: Lesson[] = Object.entries(groups).flatMap(([topic, rows]) =>
  lessons('command', topic === 'SQL' ? 'sql' : 'bash', rows.map(([code, title, hint]) =>
    [topic, title, hint, code, '', ''])))
export const commands = reference('commands', 'Commands', 'Find and copy terminal commands and SQL queries.', entries)
