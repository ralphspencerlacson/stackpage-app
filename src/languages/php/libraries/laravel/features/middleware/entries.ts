import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Middleware",
    "id": "laravel-middleware-json",
    "title": "Add a response header through middleware",
    "explanation": "Apply cross-cutting API behavior around a request handler.",
    "syntax": "return $next($request)->header('X-API-Version', '1');",
    "code": "<?php\n// app/Http/Middleware/ApiVersion.php\nnamespace App\\Http\\Middleware;\n\nuse Closure;\nuse Illuminate\\Http\\Request;\nuse Symfony\\Component\\HttpFoundation\\Response;\n\nclass ApiVersion\n{\n    public function handle(Request $request, Closure $next): Response\n    {\n        $response = $next($request);\n        $response->headers->set('X-API-Version', '1');\n        return $response;\n    }\n}\n\n// Apply in routes/api.php:\n// Route::get('/version', fn () => ['version' => 1])\n//     ->middleware(\\App\\Http\\Middleware\\ApiVersion::class);",
    "context": "Create the middleware file and register the uncommented route with the Route facade imported. GET /api/version and inspect response headers.",
    "output": "The JSON response includes an X-API-Version: 1 header.",
    "details": "Using the middleware class directly avoids needing an alias. Code before next runs before the route; code after it can modify the response.",
    "pitfall": "Always return the response after calling the next handler.",
    "exercise": "Apply this middleware to a group of two API routes.",
    "source": "https://laravel.com/docs/13.x/middleware",
    "keywords": [
      "middleware",
      "header",
      "pipeline",
      "response"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

