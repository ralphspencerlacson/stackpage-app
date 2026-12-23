import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "id": "laravel-controllers-invokable",
    "topic": "Controllers",
    "title": "Move a request handler into a controller",
    "explanation": "Use an invokable controller for an endpoint with one responsibility.",
    "syntax": "Route::get('/status', StatusController::class);",
    "code": "<?php\n// app/Http/Controllers/StatusController.php\nnamespace App\\Http\\Controllers;\n\nuse Illuminate\\Http\\JsonResponse;\n\nclass StatusController extends Controller\n{\n    public function __invoke(): JsonResponse\n    {\n        return response()->json(['service' => 'Stackpage', 'ready' => true]);\n    }\n}\n\n// In routes/api.php (after its opening PHP tag):\n// use App\\Http\\Controllers\\StatusController;\n// use Illuminate\\Support\\Facades\\Route;\n// Route::get('/status', StatusController::class);",
    "context": "First enable API routes with php artisan install:api. Create the controller file shown, then add the uncommented imports and route from the final comments to routes/api.php.",
    "output": "GET /api/status returns {\"service\":\"Stackpage\",\"ready\":true}.",
    "details": "Laravel calls __invoke when the controller class is registered as the route handler. Controllers keep route files focused on URL mapping.",
    "pitfall": "The controller namespace must match its location under app/Http/Controllers.",
    "exercise": "Include an API version field in the response.",
    "source": "https://laravel.com/docs/13.x/controllers",
    "keywords": [
      "controller",
      "invoke",
      "response"
    ],
    "compatibility": "Laravel 13.x application with its required PHP runtime and Composer dependencies. Run these examples in a Laravel project."
  },
  {
    "id": "laravel-controllers-crud",
    "topic": "Controllers",
    "title": "Build a complete authenticated CRUD controller",
    "explanation": "Keep endpoint behavior in a class, inject Form Request classes for writes, and return explicit API resources. This example includes every file needed for a private tasks API.",
    "syntax": "public function store(StoreTaskRequest $request): JsonResponse\n{\n    $task = new Task($request->validated());\n    $task->user_id = $request->user()->id;\n    $task->save();\n    return (new TaskResource($task))->response()->setStatusCode(201);\n}",
    "codeFile": "app/Http/Controllers/Api/TaskController.php",
    "code": "<?php\nnamespace App\\Http\\Controllers\\Api;\n\nuse App\\Http\\Controllers\\Controller;\nuse App\\Http\\Requests\\StoreTaskRequest;\nuse App\\Http\\Requests\\UpdateTaskRequest;\nuse App\\Http\\Resources\\TaskResource;\nuse App\\Models\\Task;\nuse Illuminate\\Http\\JsonResponse;\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Http\\Resources\\Json\\AnonymousResourceCollection;\nuse Illuminate\\Http\\Response;\n\nclass TaskController extends Controller\n{\n    public function index(Request $request): AnonymousResourceCollection\n    {\n        $input = $request->validate([\n            'page' => ['sometimes', 'integer', 'min:1'],\n            'per_page' => ['sometimes', 'integer', 'between:1,50'],\n        ]);\n        $tasks = Task::where('user_id', $request->user()->id)\n            ->orderBy('id')\n            ->paginate((int) ($input['per_page'] ?? 10))\n            ->withQueryString();\n\n        return TaskResource::collection($tasks);\n    }\n\n    public function store(StoreTaskRequest $request): JsonResponse\n    {\n        $task = new Task($request->validated());\n        $task->user_id = $request->user()->id;\n        $task->save();\n\n        return (new TaskResource($task))->response()->setStatusCode(201);\n    }\n\n    public function show(Request $request, int $task): TaskResource\n    {\n        return new TaskResource($this->ownedTask($request, $task));\n    }\n\n    public function update(UpdateTaskRequest $request, int $task): TaskResource\n    {\n        $record = $this->ownedTask($request, $task);\n        $record->update($request->validated());\n\n        return new TaskResource($record);\n    }\n\n    public function destroy(Request $request, int $task): Response\n    {\n        $this->ownedTask($request, $task)->delete();\n\n        return response()->noContent();\n    }\n\n    private function ownedTask(Request $request, int $id): Task\n    {\n        return Task::where('user_id', $request->user()->id)->findOrFail($id);\n    }\n}",
    "files": {
      "routes/api.php": "<?php\nuse App\\Http\\Controllers\\Api\\TaskController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::pattern('task', '[0-9]+');\n\nRoute::prefix('v1')->name('api.v1.')->middleware('auth:sanctum')\n    ->group(function () {\n        Route::apiResource('tasks', TaskController::class);\n    });",
      "app/Http/Requests/StoreTaskRequest.php": "<?php\nnamespace App\\Http\\Requests;\n\nuse Illuminate\\Foundation\\Http\\FormRequest;\n\nclass StoreTaskRequest extends FormRequest\n{\n    public function authorize(): bool\n    {\n        return $this->user() !== null;\n    }\n\n    protected function prepareForValidation(): void\n    {\n        if (is_string($this->input('title'))) {\n            $this->merge(['title' => trim($this->input('title'))]);\n        }\n    }\n\n    public function rules(): array\n    {\n        return [\n            'title' => ['required', 'string', 'max:120'],\n            'completed' => ['sometimes', 'boolean'],\n        ];\n    }\n\n    public function messages(): array\n    {\n        return ['title.required' => 'Give the task a title.'];\n    }\n}",
      "app/Http/Requests/UpdateTaskRequest.php": "<?php\nnamespace App\\Http\\Requests;\n\nuse Illuminate\\Foundation\\Http\\FormRequest;\n\nclass UpdateTaskRequest extends FormRequest\n{\n    public function authorize(): bool\n    {\n        return $this->user() !== null;\n    }\n\n    protected function prepareForValidation(): void\n    {\n        if (is_string($this->input('title'))) {\n            $this->merge(['title' => trim($this->input('title'))]);\n        }\n    }\n\n    public function rules(): array\n    {\n        $presence = $this->isMethod('put') ? 'required' : 'sometimes';\n\n        return [\n            'title' => [$presence, 'required', 'string', 'max:120'],\n            'completed' => [$presence, 'boolean'],\n        ];\n    }\n}",
      "app/Models/Task.php": "<?php\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n\nclass Task extends Model\n{\n    protected $fillable = ['title', 'completed'];\n\n    protected function casts(): array\n    {\n        return ['completed' => 'boolean'];\n    }\n}",
      "app/Http/Resources/TaskResource.php": "<?php\nnamespace App\\Http\\Resources;\n\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Http\\Resources\\Json\\JsonResource;\n\nclass TaskResource extends JsonResource\n{\n    public function toArray(Request $request): array\n    {\n        return [\n            'id' => $this->id,\n            'title' => $this->title,\n            'completed' => $this->completed,\n        ];\n    }\n}",
      "database/migrations/2026_01_01_000001_create_tasks_table.php": "<?php\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration {\n    public function up(): void\n    {\n        Schema::create('tasks', function (Blueprint $table) {\n            $table->id();\n            $table->foreignId('user_id')->constrained()->cascadeOnDelete();\n            $table->string('title', 120);\n            $table->boolean('completed')->default(false);\n            $table->timestamps();\n        });\n    }\n\n    public function down(): void\n    {\n        Schema::dropIfExists('tasks');\n    }\n};"
    },
    "context": "In a fresh Laravel 13 project run php artisan install:api, then add these files and run php artisan migrate. The default users migration must run before the tasks migration. Keep or add the token routes from Authentication, add HasApiTokens to User, and obtain a token for a test user. If tasks already exists, use a suitable new migration instead. All task endpoints are under /api/v1/tasks.",
    "output": "POST {\"title\":\"Read a chapter\"} → 201 {\"data\":{\"id\":<new ID>,\"title\":\"Read a chapter\",\"completed\":false}}\nGET collection → 200 with data, links, meta\nPATCH item {\"completed\":true} → 200 with completed true\nPUT item must include title and completed\nDELETE item → 204\nNo bearer token → 401; invalid fields → 422; another user's task → 404",
    "details": "Request flow: API middleware authenticates; the Form Request authorizes and validates before the action; the controller assigns ownership from the current user; Eloquent persists data; TaskResource shapes the response. index and ownedTask both scope queries by user_id. client-provided user_id is never mass assigned. Route parameters use explicit owner-scoped lookups so another user's ID is not exposed.",
    "pitfall": "Do not copy only the controller and omit its imported request/resource classes. Do not use $request->all() for persistence or accept ownership from JSON.",
    "exercise": "Create two users with separate tokens, create one task each, and verify neither token can list, read, update, or delete the other user's task.",
    "source": "https://laravel.com/docs/13.x/controllers",
    "keywords": [
      "controller",
      "class",
      "crud",
      "store",
      "update",
      "destroy",
      "request",
      "resource",
      "ownership"
    ],
    "compatibility": "Laravel 13.x with Sanctum and its supported PHP runtime. Each file block belongs at the indicated project path."
  }
]
