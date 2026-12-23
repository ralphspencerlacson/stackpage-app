import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "id": "laravel-validation-form",
    "topic": "Validation",
    "title": "Validate a JSON request body",
    "explanation": "Accept JSON input, validate its shape, and return a 422 error response when fields fail validation.",
    "syntax": "$data = $request->validate(['title' => ['required', 'string', 'max:120']]);",
    "code": "<?php\n// routes/api.php\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::post('/notes/validate', function (Request $request) {\n    $data = $request->validate([\n        'title' => ['required', 'string', 'max:120'],\n        'tags' => ['sometimes', 'array', 'max:5'],\n        'tags.*' => ['string', 'max:30'],\n    ]);\n\n    return response()->json(['data' => $data]);\n});",
    "context": "Enable API routing, then POST /api/notes/validate with Accept: application/json and Content-Type: application/json. Use {\"title\":\"Reading list\",\"tags\":[\"books\"]} as the body.",
    "output": "Valid input returns a data object. An empty title returns HTTP 422 with message and errors.title.",
    "details": "Only validated fields reach the response. Wildcard rules check each array item. This endpoint demonstrates validation without writing to the database.",
    "pitfall": "Send Accept: application/json so validation failures use JSON rather than a browser redirect.",
    "exercise": "Add an optional body string limited to 500 characters.",
    "source": "https://laravel.com/docs/13.x/validation",
    "keywords": [
      "validation",
      "json",
      "422",
      "request",
      "array"
    ],
    "compatibility": "Laravel 13.x application with its required PHP runtime and Composer dependencies. Run these examples in a Laravel project."
  }
]

