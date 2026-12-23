import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "API Setup",
    "id": "laravel-api-setup",
    "title": "Enable stateless API routes",
    "explanation": "Register a health endpoint in the API route file and request a JSON response.",
    "syntax": "Route::get('/health', fn () => response()->json(['ok' => true]));",
    "code": "<?php\n// routes/api.php\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/health', function () {\n    return response()->json(['ok' => true]);\n});",
    "context": "In a Laravel 13 project, run php artisan install:api, then php artisan migrate for Sanctum's token table. Add this route and run php artisan serve. GET http://127.0.0.1:8000/api/health with Accept: application/json.",
    "output": "HTTP 200 with {\"ok\":true}.",
    "details": "The API route file receives the /api prefix. install:api installs Sanctum and creates the route file. Subsequent lessons use this setup.",
    "pitfall": "Do not add /api inside every route path; Laravel already prefixes this file.",
    "exercise": "Add a version field to the health response.",
    "source": "https://laravel.com/docs/13.x/routing",
    "keywords": [
      "setup",
      "api",
      "install:api",
      "json",
      "health"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

