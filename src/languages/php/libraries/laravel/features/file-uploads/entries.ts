import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "File Uploads",
    "id": "laravel-uploads-avatar",
    "title": "Validate and store an uploaded image",
    "explanation": "Receive multipart data and store a validated file on a private disk.",
    "syntax": "$path = $request->file('avatar')->store('avatars', 'local');",
    "code": "<?php\n// routes/api.php\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::post('/avatar', function (Request $request) {\n    $request->validate([\n        'avatar' => ['required', 'image', 'max:2048'],\n    ]);\n    $path = $request->file('avatar')->store('avatars', 'local');\n    return response()->json(['data' => ['path' => $path]], 201);\n})->middleware('auth:sanctum');",
    "context": "Send POST /api/avatar with a bearer token, Accept: application/json, and a multipart avatar file. Let your HTTP client generate the multipart Content-Type boundary.",
    "output": "A valid image up to 2 MB returns 201 with its generated storage path; invalid input returns 422.",
    "details": "The local disk keeps the file private. Persist its path with the owning user before building an authenticated download endpoint.",
    "pitfall": "A storage path is not a public URL. Do not expose private files by linking the whole disk.",
    "exercise": "Store the path on the authenticated user's profile after adding a suitable database column.",
    "source": "https://laravel.com/docs/13.x/filesystem",
    "keywords": [
      "upload",
      "multipart",
      "image",
      "storage",
      "file"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

