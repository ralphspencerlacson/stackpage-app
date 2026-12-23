import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Caching",
    "id": "laravel-cache-summary",
    "title": "Cache an expensive aggregate",
    "explanation": "Reuse a computed result for a short period instead of querying on every request.",
    "syntax": "Cache::remember('notes:count', 60, fn () => Note::count())",
    "code": "<?php\n// routes/api.php\nuse App\\Models\\Note;\nuse Illuminate\\Support\\Facades\\Cache;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/note-stats', function () {\n    $count = Cache::remember('demo:notes:count', 60, fn () => Note::count());\n    return response()->json(['data' => ['count' => $count]]);\n});",
    "context": "Requires the notes table and a configured cache store. For database caching, migrate its cache tables. GET /api/note-stats in your local demo application.",
    "output": "The first request computes a note count; later requests reuse it for up to 60 seconds.",
    "details": "Invalidate the key with Cache::forget after writes when immediate freshness matters. Scope keys by user or tenant for private aggregates.",
    "pitfall": "A global cache key must not cache a response whose contents depend on the current user.",
    "exercise": "Insert a note and compare the response before and after forgetting the key.",
    "source": "https://laravel.com/docs/13.x/cache",
    "keywords": [
      "cache",
      "ttl",
      "remember",
      "invalidate"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

