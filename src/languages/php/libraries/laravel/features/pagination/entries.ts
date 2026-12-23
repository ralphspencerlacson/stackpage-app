import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Pagination",
    "id": "laravel-pagination-notes",
    "title": "Return bounded pages of results",
    "explanation": "Use Laravel pagination to return records with navigation metadata.",
    "syntax": "return Note::orderBy('id')->paginate(10);",
    "code": "<?php\n// routes/api.php\nuse App\\Models\\Note;\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/notes', function (Request $request) {\n    $input = $request->validate([\n        'per_page' => ['sometimes', 'integer', 'between:1,50'],\n        'page' => ['sometimes', 'integer', 'min:1'],\n    ]);\n    return Note::query()->orderBy('id')\n        ->paginate((int) ($input['per_page'] ?? 10))\n        ->withQueryString();\n});",
    "context": "Replace the earlier GET /notes route with this version. Seed several notes, then GET /api/notes?per_page=2&page=1.",
    "output": "JSON contains data, current_page, last_page, total, and next_page_url. The final page has a null next_page_url.",
    "details": "Stable ordering makes page traversal predictable for a static dataset. This response matches the Flutter Pagination lesson.",
    "pitfall": "Offset pages may shift during concurrent inserts. Consider cursor pagination for rapidly changing feeds.",
    "exercise": "Request page two and verify its IDs differ from page one.",
    "source": "https://laravel.com/docs/13.x/pagination",
    "keywords": [
      "pagination",
      "page",
      "limit",
      "next_page_url"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

