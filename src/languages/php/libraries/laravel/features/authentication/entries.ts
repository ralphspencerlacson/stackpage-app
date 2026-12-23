import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Authentication",
    "id": "laravel-authentication-token",
    "title": "Issue a Sanctum token for a mobile client",
    "explanation": "Validate credentials and exchange them for a bearer token with an explicit expiry.",
    "syntax": "$user->createToken($data['device_name'], ['notes:read'], now()->addDays(7))->plainTextToken;",
    "code": "<?php\n// routes/api.php\nuse App\\Models\\User;\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Hash;\nuse Illuminate\\Support\\Facades\\Route;\nuse Illuminate\\Validation\\ValidationException;\n\nRoute::post('/tokens', function (Request $request) {\n    $data = $request->validate([\n        'email' => ['required', 'email'],\n        'password' => ['required', 'string'],\n        'device_name' => ['required', 'string', 'max:80'],\n    ]);\n    $user = User::where('email', $data['email'])->first();\n    if (!$user || !Hash::check($data['password'], $user->password)) {\n        throw ValidationException::withMessages([\n            'email' => ['The credentials are incorrect.'],\n        ]);\n    }\n    return response()->json([\n        'token' => $user->createToken(\n            $data['device_name'], ['notes:read'], now()->addDays(7)\n        )->plainTextToken,\n    ], 201);\n})->middleware('throttle:5,1');",
    "context": "Install Sanctum and migrate. Add Laravel\\Sanctum\\HasApiTokens to the User model's traits. Create a test user with a hashed password. POST /api/tokens with email, password, and device_name in JSON and Accept: application/json.",
    "output": "Valid credentials return HTTP 201 with a token. Invalid credentials return 422; excessive attempts return 429.",
    "details": "This is the bearer-token flow for a native client. Present the returned token in the Authorization header over HTTPS. It is shown only at creation.",
    "pitfall": "Never log tokens or passwords. A same-site browser SPA uses Sanctum's cookie flow instead of this mobile-token example.",
    "exercise": "Change the expiry to one day and verify the token record.",
    "source": "https://laravel.com/docs/13.x/sanctum",
    "keywords": [
      "auth",
      "sanctum",
      "login",
      "token",
      "mobile",
      "bearer"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  },
  {
    "topic": "Authentication",
    "id": "laravel-authentication-revoke",
    "title": "Read the current user and revoke a token",
    "explanation": "Protect endpoints with Sanctum and end a mobile session by deleting its current token.",
    "syntax": "Route::middleware('auth:sanctum')->group(function () { /* routes */ });",
    "code": "<?php\n// routes/api.php\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::middleware('auth:sanctum')->group(function () {\n    Route::get('/me', fn (Request $request) => response()->json([\n        'data' => [\n            'id' => $request->user()->id,\n            'name' => $request->user()->name,\n        ],\n    ]));\n    Route::delete('/tokens/current', function (Request $request) {\n        $request->user()->currentAccessToken()->delete();\n        return response()->noContent();\n    });\n});",
    "context": "Use the token issued in the previous lesson. Send Authorization: Bearer <token> and Accept: application/json to GET /api/me, then DELETE /api/tokens/current. This logout route is for personal access tokens.",
    "output": "GET returns the user's ID and name. DELETE returns 204; reusing the revoked token then returns 401.",
    "details": "Deleting the current token logs out that device only. The Flutter Authentication lesson reads the same /api/me response.",
    "pitfall": "This delete operation assumes a personal access token; do not use it as session-cookie logout.",
    "exercise": "Issue two device tokens and verify revoking one leaves the other valid.",
    "source": "https://laravel.com/docs/13.x/sanctum",
    "keywords": [
      "logout",
      "revoke",
      "sanctum",
      "me",
      "401"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

