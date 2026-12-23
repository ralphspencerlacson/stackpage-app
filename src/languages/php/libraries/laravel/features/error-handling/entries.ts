import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Error Handling",
    "id": "laravel-errors-json",
    "title": "Return JSON errors consistently for API paths",
    "explanation": "Configure API exceptions to render as JSON even when a client forgets its Accept header.",
    "syntax": "$exceptions->shouldRenderJsonWhen(fn (Request $request, Throwable $e) => $request->is('api/*') || $request->expectsJson());",
    "code": "<?php\n// Inside the existing withExceptions callback in bootstrap/app.php:\n$exceptions->shouldRenderJsonWhen(\n    fn (\\Illuminate\\Http\\Request $request, \\Throwable $exception) =>\n        $request->is('api/*') || $request->expectsJson()\n);\n\n// Test route in routes/api.php:\n// Route::get('/missing-demo', fn () => abort(404, 'Note not found.'));",
    "context": "Add the configuration inside withExceptions(function (Exceptions $exceptions): void { ... }) in bootstrap/app.php. Import the Route facade for the test route. GET /api/missing-demo without an Accept header.",
    "output": "HTTP 404 with a JSON message of Note not found.",
    "details": "This selects the response format while preserving Laravel's exception status codes. Keep APP_DEBUG=false in deployed environments.",
    "pitfall": "Do not turn every exception into HTTP 200; clients need the status code to distinguish failure.",
    "exercise": "Test 403 and 422 responses from earlier lessons.",
    "source": "https://laravel.com/docs/13.x/errors",
    "keywords": [
      "exception",
      "json",
      "error",
      "404",
      "status"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

