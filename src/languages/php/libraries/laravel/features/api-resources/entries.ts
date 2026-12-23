import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "API Resources",
    "id": "laravel-resources-note",
    "title": "Define a stable response shape",
    "explanation": "Use a JSON resource to choose the fields exposed to clients.",
    "syntax": "return new NoteResource($note);",
    "code": "<?php\n// app/Http/Resources/NoteResource.php\nnamespace App\\Http\\Resources;\n\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Http\\Resources\\Json\\JsonResource;\n\nclass NoteResource extends JsonResource\n{\n    public function toArray(Request $request): array\n    {\n        return [\n            'id' => $this->id,\n            'title' => $this->title,\n            'created_at' => $this->created_at?->toISOString(),\n        ];\n    }\n}\n\n// routes/api.php:\n// use App\\Models\\Note;\n// use App\\Http\\Resources\\NoteResource;\n// use Illuminate\\Support\\Facades\\Route;\n// Route::get('/notes/{note}', fn (Note $note) => new NoteResource($note));",
    "context": "Run php artisan make:resource NoteResource and replace the generated class. Requires the Note model and a saved row. Register the uncommented route, then GET /api/notes/1 using an existing ID.",
    "output": "A data object contains id, title, and created_at; a missing model ID returns 404.",
    "details": "Resources decouple the API contract from model storage. Route model binding loads the note before the handler runs.",
    "pitfall": "Model binding finds a record but does not authorize access to it; apply a policy for private records.",
    "exercise": "Add a body field only after adding its database column.",
    "source": "https://laravel.com/docs/13.x/eloquent-resources",
    "keywords": [
      "resource",
      "json",
      "serialization",
      "response"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

