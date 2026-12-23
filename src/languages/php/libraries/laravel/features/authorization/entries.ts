import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Authorization",
    "id": "laravel-authorization-policy",
    "title": "Authorize access to an owned note",
    "explanation": "Check record ownership separately from authentication using a policy.",
    "syntax": "Gate::authorize('view', $note);",
    "code": "<?php\n// app/Policies/NotePolicy.php\nnamespace App\\Policies;\n\nuse App\\Models\\Note;\nuse App\\Models\\User;\n\nclass NotePolicy\n{\n    public function view(User $user, Note $note): bool\n    {\n        return (int) $note->user_id === (int) $user->id;\n    }\n}\n\n// Replace the GET /notes/{note} handler in routes/api.php:\n// Route::get('/notes/{note}', function (\\App\\Models\\Note $note) {\n//     \\Illuminate\\Support\\Facades\\Gate::authorize('view', $note);\n//     return new \\App\\Http\\Resources\\NoteResource($note);\n// })->middleware('auth:sanctum');",
    "context": "Add a nullable user_id foreign key referencing users to notes in a new migration and assign test notes to users. Save NotePolicy at the conventional path for discovery. Register the route with the Route facade imported and send a bearer token.",
    "output": "An owner receives the resource; a different authenticated user receives 403.",
    "details": "Policies express record-level rules. Token abilities can add another restriction but do not replace ownership checks.",
    "pitfall": "Set ownership on the server when creating records; do not trust a user_id supplied by the client.",
    "exercise": "Add an update policy with the same ownership rule.",
    "source": "https://laravel.com/docs/13.x/authorization",
    "keywords": [
      "policy",
      "gate",
      "ownership",
      "403",
      "authorization"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

