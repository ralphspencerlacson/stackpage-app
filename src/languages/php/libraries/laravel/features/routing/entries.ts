import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "id": "laravel-routing-named",
    "topic": "Routing",
    "title": "Define a named route with a parameter",
    "explanation": "Map a GET request to a response and give the route a reusable name.",
    "syntax": "Route::get('/hello/{name}', fn (string $name) => ['message' => \"Hello, $name\"])->name('hello');",
    "code": "<?php\n// routes/api.php\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/hello/{name}', function (string $name) {\n    return response()->json(['message' => \"Hello, $name\"]);\n})->name('hello');\n\n// Generate the URL elsewhere: route('hello', ['name' => 'Mia']);",
    "context": "First enable API routes with php artisan install:api. Add this route to routes/api.php in a Laravel application, run php artisan serve, and visit /api/hello/Mia.",
    "output": "GET /api/hello/Mia returns {\"message\":\"Hello, Mia\"}.",
    "details": "The route parameter is passed to the callback. The route name lets links survive changes to the URL pattern.",
    "pitfall": "Do not use GET routes to change stored data.",
    "exercise": "Add a second route named farewell that returns Goodbye.",
    "source": "https://laravel.com/docs/13.x/routing",
    "keywords": [
      "route",
      "get",
      "parameter",
      "named route",
      "json"
    ],
    "compatibility": "Laravel 13.x application with its required PHP runtime and Composer dependencies. Run these examples in a Laravel project."
  },
  {
    "id": "laravel-routing-http-verbs",
    "topic": "Routing",
    "title": "Map GET, POST, PUT, PATCH, and DELETE to class methods",
    "explanation": "Declare one route per operation: read a collection or item, create a record, update fields, and delete a record. The HTTP method selects the action even when the URL is the same.",
    "syntax": "Route::get('/tasks', [TaskController::class, 'index']);\nRoute::post('/tasks', [TaskController::class, 'store']);\nRoute::get('/tasks/{task}', [TaskController::class, 'show']);\nRoute::put('/tasks/{task}', [TaskController::class, 'update']);\nRoute::patch('/tasks/{task}', [TaskController::class, 'update']);\nRoute::delete('/tasks/{task}', [TaskController::class, 'destroy']);",
    "codeFile": "routes/api.php",
    "code": "<?php\nuse App\\Http\\Controllers\\Api\\TaskController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::pattern('task', '[0-9]+');\n\nRoute::prefix('v1')->middleware('auth:sanctum')->group(function () {\n    Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');\n    Route::post('/tasks', [TaskController::class, 'store'])->name('tasks.store');\n    Route::get('/tasks/{task}', [TaskController::class, 'show'])->name('tasks.show');\n    Route::put('/tasks/{task}', [TaskController::class, 'update']);\n    Route::patch('/tasks/{task}', [TaskController::class, 'update'])->name('tasks.update');\n    Route::delete('/tasks/{task}', [TaskController::class, 'destroy'])->name('tasks.destroy');\n});",
    "context": "Use the complete TaskController project in Controllers → Build a complete authenticated CRUD controller. Replace its apiResource registration with this explicit route file. Send Accept: application/json and Authorization: Bearer <token>; JSON writes also need Content-Type: application/json.",
    "output": "GET /api/v1/tasks → 200, paginated data\nPOST /api/v1/tasks {\"title\":\"Read routing\"} → 201, new task\nGET /api/v1/tasks/{id} → 200, one task\nPATCH /api/v1/tasks/{id} {\"completed\":true} → 200, updated task\nPUT /api/v1/tasks/{id} {\"title\":\"Read routing\",\"completed\":false} → 200\nDELETE /api/v1/tasks/{id} → 204, no body\nUse the ID returned by POST; missing or other users' IDs return 404.",
    "details": "GET reads without mutating. POST creates a new identity. This example defines PATCH as a partial update and PUT as replacement of both writable fields through UpdateTaskRequest. Laravel routes both methods to update but does not impose those validation rules for you. DELETE returns no JSON body.",
    "pitfall": "Register either these explicit routes or apiResource for this path, not both. Never make a GET route perform a delete.",
    "exercise": "Run php artisan route:list --path=api/v1/tasks, then compare a PATCH body containing one field with an incomplete PUT body.",
    "source": "https://laravel.com/docs/13.x/routing",
    "keywords": [
      "get",
      "post",
      "put",
      "patch",
      "delete",
      "verbs",
      "controller",
      "crud"
    ],
    "compatibility": "Laravel 13.x with Sanctum and its supported PHP runtime. Each file block belongs at the indicated project path."
  },
  {
    "id": "laravel-routing-api-resource",
    "topic": "Routing",
    "title": "Register all API CRUD routes with apiResource",
    "explanation": "Generate the standard collection and item routes with one declaration instead of maintaining the method mappings individually.",
    "syntax": "Route::apiResource('tasks', TaskController::class);",
    "codeFile": "routes/api.php",
    "code": "<?php\nuse App\\Http\\Controllers\\Api\\TaskController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::pattern('task', '[0-9]+');\n\nRoute::prefix('v1')->name('api.v1.')->middleware('auth:sanctum')\n    ->group(function () {\n        Route::apiResource('tasks', TaskController::class);\n    });",
    "context": "Use the complete TaskController example in Controllers and this route file. Run php artisan route:list --path=api/v1/tasks to inspect the generated routes.",
    "output": "GET|HEAD /api/v1/tasks → index\nPOST /api/v1/tasks → store\nGET|HEAD /api/v1/tasks/{task} → show\nPUT|PATCH /api/v1/tasks/{task} → update\nDELETE /api/v1/tasks/{task} → destroy",
    "details": "apiResource generates five controller actions with conventional names; it does not generate controller code or database logic. Use ->only(['index', 'show']) for a read-only resource, or ->except(['destroy']) to omit deletion. Route::resource also registers create/edit form routes; apiResource omits those for an API.",
    "pitfall": "There is no built-in Route::web() registration method. routes/web.php is a route file with web middleware; this guide uses routes/api.php. Route::any matches methods at one URL, while apiResource creates the CRUD URL/method set.",
    "exercise": "Make a read-only resource by adding ->only(['index', 'show']) and inspect route:list again.",
    "source": "https://laravel.com/docs/13.x/controllers#api-resource-routes",
    "keywords": [
      "apiResource",
      "resource",
      "all routes",
      "crud",
      "web",
      "only",
      "except"
    ],
    "compatibility": "Laravel 13.x with Sanctum and its supported PHP runtime. Each file block belongs at the indicated project path."
  },
  {
    "id": "laravel-routing-groups",
    "topic": "Routing",
    "title": "Group prefixes, middleware, and controller actions",
    "explanation": "Apply shared URL segments and authentication once, then declare related actions inside a controller group.",
    "syntax": "Route::prefix('v1')->middleware('auth:sanctum')->group(function () { /* routes */ });",
    "codeFile": "routes/api.php",
    "code": "<?php\nuse App\\Http\\Controllers\\Api\\TaskController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::prefix('v1')->name('api.v1.')->middleware('auth:sanctum')\n    ->group(function () {\n        Route::controller(TaskController::class)->group(function () {\n            Route::get('/tasks', 'index')->name('tasks.index');\n            Route::post('/tasks', 'store')->name('tasks.store');\n            Route::patch('/tasks/{task}', 'update')\n                ->whereNumber('task')->name('tasks.update');\n        });\n    });",
    "context": "Use the TaskController project, choosing this route set instead of its apiResource declaration. Send a bearer token. Generate a URL with route('api.v1.tasks.update', ['task' => 1]).",
    "output": "Three routes are registered beneath /api/v1. Each uses Sanctum; the PATCH route requires a numeric task parameter.",
    "details": "prefix changes URLs, name prefixes route names, middleware adds request processing, and controller lets route actions use method-name strings. These settings serve different purposes and can be combined.",
    "pitfall": "A URL prefix does not provide authorization. Keep ownership checks inside the controller or policy as well as authentication middleware.",
    "exercise": "Add a named DELETE route in the controller group.",
    "source": "https://laravel.com/docs/13.x/routing#route-groups",
    "keywords": [
      "group",
      "prefix",
      "middleware",
      "controller",
      "name"
    ],
    "compatibility": "Laravel 13.x with Sanctum and its supported PHP runtime. Each file block belongs at the indicated project path."
  },
  {
    "id": "laravel-routing-match-any",
    "topic": "Routing",
    "title": "Match selected methods or every method at one URL",
    "explanation": "Use match for an explicit method list, or any when one handler intentionally accepts all supported request methods.",
    "syntax": "Route::match(['get', 'post'], '/echo', $handler);\nRoute::any('/probe', $handler);",
    "codeFile": "routes/api.php",
    "code": "<?php\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::match(['get', 'post'], '/echo', function (Request $request) {\n    return response()->json([\n        'method' => $request->method(),\n        'message' => $request->input('message', 'Hello'),\n    ]);\n});\n\nRoute::any('/probe', function (Request $request) {\n    return response()->json(['method' => $request->method()]);\n});",
    "context": "Enable API routing and add these diagnostic routes locally. GET /api/echo?message=Hi, POST JSON to /api/echo, or PATCH /api/probe. These handlers echo input and do not write data.",
    "output": "GET /api/echo?message=Hi returns {\"method\":\"GET\",\"message\":\"Hi\"}. POST reports POST. PATCH /api/probe reports PATCH. PATCH /api/echo returns 405.",
    "details": "any refers to HTTP methods at one path, not every URL in the app. HEAD responses do not include a body. Prefer explicit methods for normal CRUD actions.",
    "pitfall": "Specific-method routes should precede any/match routes when sharing a path. Do not let a broad method match make a mutating action callable through GET.",
    "exercise": "Change match to accept only POST and PATCH and verify GET is rejected.",
    "source": "https://laravel.com/docs/13.x/routing#available-router-methods",
    "keywords": [
      "match",
      "any",
      "all methods",
      "405",
      "route"
    ],
    "compatibility": "Laravel 13.x with Sanctum and its supported PHP runtime. Each file block belongs at the indicated project path."
  }
]
