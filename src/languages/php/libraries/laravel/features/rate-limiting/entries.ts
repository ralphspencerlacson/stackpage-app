import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Rate Limiting",
    "id": "laravel-rate-limiting",
    "title": "Throttle API requests by user or IP",
    "explanation": "Define a named rate limiter and attach it to a route.",
    "syntax": "Limit::perMinute(60)->by($request->user()?->id ?? $request->ip())",
    "code": "<?php\n// Add inside AppServiceProvider::boot():\n\\Illuminate\\Support\\Facades\\RateLimiter::for(\n    'notes-api',\n    fn (\\Illuminate\\Http\\Request $request) =>\n        \\Illuminate\\Cache\\RateLimiting\\Limit::perMinute(60)\n            ->by($request->user()?->id ?? $request->ip())\n);\n\n// routes/api.php:\n// Route::get('/limited', fn () => ['ok' => true])\n//     ->middleware(['auth:sanctum', 'throttle:notes-api']);",
    "context": "Put the limiter registration inside the existing AppServiceProvider boot method. Register the route with the Route facade imported and request /api/limited with a Sanctum token.",
    "output": "Requests within the limit succeed; exceeding it returns 429 with retry information.",
    "details": "Authenticated callers get separate buckets keyed by user ID. The fallback IP key also supports applying the limiter to public routes.",
    "pitfall": "Use a shared cache backend when multiple application servers must enforce one limit.",
    "exercise": "Lower the limit locally and observe the Retry-After header.",
    "source": "https://laravel.com/docs/13.x/routing#rate-limiting",
    "keywords": [
      "throttle",
      "429",
      "rate",
      "retry"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

