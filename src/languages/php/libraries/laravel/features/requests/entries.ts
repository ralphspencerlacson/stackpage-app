import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Requests",
    "id": "laravel-requests-query",
    "title": "Read and validate query parameters",
    "explanation": "Normalize filtering inputs before using them in a database query.",
    "syntax": "$filters = $request->validate(['q' => ['nullable', 'string', 'max:80']]);",
    "code": "<?php\n// routes/api.php\nuse App\\Models\\Note;\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/notes', function (Request $request) {\n    $filters = $request->validate([\n        'q' => ['nullable', 'string', 'max:80'],\n    ]);\n    $query = Note::query();\n    if (!empty($filters['q'])) {\n        $query->where('title', 'like', '%'.$filters['q'].'%');\n    }\n    return response()->json([\n        'data' => $query->orderBy('id')->limit(50)->get(['id', 'title']),\n    ]);\n});",
    "context": "Requires the notes migration and Note model from the database lessons. For a local demo, register this route and GET /api/notes?q=chapter with Accept: application/json.",
    "output": "A data array contains up to 50 matching note IDs and titles; no matches produces an empty array.",
    "details": "The query builder binds values. This starter endpoint reads a shared demo dataset; user-owned data needs an authenticated ownership scope.",
    "pitfall": "Never accept an arbitrary column name or raw SQL fragment from a query string.",
    "exercise": "Add a validated minimum ID filter.",
    "source": "https://laravel.com/docs/13.x/requests",
    "keywords": [
      "query",
      "filter",
      "request",
      "search"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  },
  {
    "id": "laravel-requests-store-class",
    "topic": "Requests",
    "title": "Create a Form Request class for POST validation",
    "explanation": "Put input normalization, rules, authorization, and validation messages in a dedicated class instead of repeating them in route callbacks.",
    "syntax": "public function store(StoreTaskRequest $request) { $data = $request->validated(); }",
    "codeFile": "app/Http/Requests/StoreTaskRequest.php",
    "code": "<?php\nnamespace App\\Http\\Requests;\n\nuse Illuminate\\Foundation\\Http\\FormRequest;\n\nclass StoreTaskRequest extends FormRequest\n{\n    public function authorize(): bool\n    {\n        return $this->user() !== null;\n    }\n\n    protected function prepareForValidation(): void\n    {\n        if (is_string($this->input('title'))) {\n            $this->merge(['title' => trim($this->input('title'))]);\n        }\n    }\n\n    public function rules(): array\n    {\n        return [\n            'title' => ['required', 'string', 'max:120'],\n            'completed' => ['sometimes', 'boolean'],\n        ];\n    }\n\n    public function messages(): array\n    {\n        return ['title.required' => 'Give the task a title.'];\n    }\n}",
    "files": {
      "app/Http/Controllers/Api/PreviewTaskController.php": "<?php\nnamespace App\\Http\\Controllers\\Api;\n\nuse App\\Http\\Controllers\\Controller;\nuse App\\Http\\Requests\\StoreTaskRequest;\nuse Illuminate\\Http\\JsonResponse;\n\nclass PreviewTaskController extends Controller\n{\n    public function __invoke(StoreTaskRequest $request): JsonResponse\n    {\n        return response()->json(['data' => $request->validated()]);\n    }\n}",
      "routes/api.php": "<?php\nuse App\\Http\\Controllers\\Api\\PreviewTaskController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::post('/v1/task-preview', PreviewTaskController::class)\n    ->middleware('auth:sanctum');"
    },
    "context": "Generate the class with php artisan make:request StoreTaskRequest or create the file shown. Add the preview controller and route; API routing and a valid Sanctum token are required. POST /api/v1/task-preview with JSON and Accept: application/json. This preview does not need a tasks table.",
    "output": "{\"title\":\"  Read  \",\"completed\":false,\"user_id\":999} becomes {\"data\":{\"title\":\"Read\",\"completed\":false}}. Blank titles return 422 with errors.title and the custom message.",
    "details": "Laravel resolves a type-hinted Form Request before entering the action. prepareForValidation trims only string input so wrong types still fail validation. authorize controls whether this request may proceed; rules validates its fields. validated returns fields covered by the rules. Extra fields are not automatically rejected, but are excluded from the validated data.",
    "pitfall": "A Form Request that returns false from authorize blocks the controller with 403. Authentication still belongs in middleware; ownership checks need a policy or an owner-scoped query.",
    "exercise": "Add a nullable description string and return it only through validated().",
    "source": "https://laravel.com/docs/13.x/validation#form-request-validation",
    "keywords": [
      "FormRequest",
      "class",
      "rules",
      "authorize",
      "prepareForValidation",
      "validated",
      "post"
    ],
    "compatibility": "Laravel 13.x with Sanctum and its supported PHP runtime. Each file block belongs at the indicated project path."
  },
  {
    "id": "laravel-requests-update-class",
    "topic": "Requests",
    "title": "Distinguish partial PATCH input from complete PUT input",
    "explanation": "Use a separate update request so omitted PATCH fields stay unchanged while PUT requires the full writable representation.",
    "syntax": "$presence = $this->isMethod('put') ? 'required' : 'sometimes';\nreturn ['completed' => [$presence, 'boolean']];",
    "codeFile": "app/Http/Requests/UpdateTaskRequest.php",
    "code": "<?php\nnamespace App\\Http\\Requests;\n\nuse Illuminate\\Foundation\\Http\\FormRequest;\n\nclass UpdateTaskRequest extends FormRequest\n{\n    public function authorize(): bool\n    {\n        return $this->user() !== null;\n    }\n\n    protected function prepareForValidation(): void\n    {\n        if (is_string($this->input('title'))) {\n            $this->merge(['title' => trim($this->input('title'))]);\n        }\n    }\n\n    public function rules(): array\n    {\n        $presence = $this->isMethod('put') ? 'required' : 'sometimes';\n\n        return [\n            'title' => [$presence, 'required', 'string', 'max:120'],\n            'completed' => [$presence, 'boolean'],\n        ];\n    }\n}",
    "files": {
      "app/Http/Controllers/Api/PreviewUpdateTaskController.php": "<?php\nnamespace App\\Http\\Controllers\\Api;\n\nuse App\\Http\\Controllers\\Controller;\nuse App\\Http\\Requests\\UpdateTaskRequest;\nuse Illuminate\\Http\\JsonResponse;\n\nclass PreviewUpdateTaskController extends Controller\n{\n    public function __invoke(UpdateTaskRequest $request): JsonResponse\n    {\n        return response()->json(['data' => $request->validated()]);\n    }\n}",
      "routes/api.php": "<?php\nuse App\\Http\\Controllers\\Api\\PreviewUpdateTaskController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::match(['put', 'patch'], '/v1/task-update-preview', PreviewUpdateTaskController::class)\n    ->middleware('auth:sanctum');"
    },
    "context": "Add these files and use a Sanctum token. Send JSON to /api/v1/task-update-preview with PATCH or PUT. The complete CRUD controller uses the same request class for real updates.",
    "output": "PATCH {\"completed\":false} succeeds and validates only completed. PATCH {\"title\":\"\"} fails. PUT {\"completed\":false} fails because title is required. PUT {\"title\":\"Read\",\"completed\":false} succeeds.",
    "details": "sometimes skips rules for a field absent from the payload. required rejects a present empty title. No default completed value is merged here: defaulting a missing PATCH field would overwrite existing state. boolean validates accepted boolean representations; a JSON client should send true or false.",
    "pitfall": "Do not use array_filter on validated update data: it would discard false and prevent clearing a boolean flag.",
    "exercise": "Submit an empty PATCH object and decide whether your API should treat it as a no-op or add an explicit empty-update rule.",
    "source": "https://laravel.com/docs/13.x/validation#validating-when-present",
    "keywords": [
      "FormRequest",
      "patch",
      "put",
      "sometimes",
      "partial",
      "boolean",
      "update"
    ],
    "compatibility": "Laravel 13.x with Sanctum and its supported PHP runtime. Each file block belongs at the indicated project path."
  }
]
