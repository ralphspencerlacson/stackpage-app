import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "id": "laravel-testing-response",
    "topic": "Testing",
    "title": "Test an HTTP response",
    "explanation": "Exercise an application route through Laravel's test client and assert its status and JSON data.",
    "syntax": "$this->getJson('/api/status')->assertOk()->assertJson(['ready' => true]);",
    "code": "<?php\n// tests/Feature/StatusTest.php\nnamespace Tests\\Feature;\n\nuse Tests\\TestCase;\n\nclass StatusTest extends TestCase\n{\n    public function test_status_is_ready(): void\n    {\n        $this->getJson('/api/status')\n            ->assertOk()\n            ->assertJson([\n                'service' => 'Stackpage',\n                'ready' => true,\n            ]);\n    }\n}",
    "context": "First enable API routes with php artisan install:api. Register the /status controller route from this guide, save this test, and run php artisan test --filter=StatusTest.",
    "output": "The status test passes when /api/status returns HTTP 200 and the expected JSON fields.",
    "details": "The test boots the application and sends a simulated request. No separately running development server is required.",
    "pitfall": "Extend Tests\\TestCase so Laravel boots; PHPUnit's base class alone does not provide the application client.",
    "exercise": "Change the expected service name and confirm the test fails.",
    "source": "https://laravel.com/docs/13.x/http-tests",
    "keywords": [
      "test",
      "http",
      "assertion",
      "json",
      "phpunit"
    ],
    "compatibility": "Laravel 13.x application with its required PHP runtime and Composer dependencies. Run these examples in a Laravel project."
  },
  {
    "id": "laravel-testing-crud",
    "topic": "Testing",
    "title": "Test CRUD, validation, and record ownership",
    "explanation": "Test the API contract through HTTP calls, including a false boolean update and requests for another user's record.",
    "syntax": "$this->postJson('/api/v1/tasks', ['title' => 'Read'])->assertCreated();\n$this->patchJson('/api/v1/tasks/'.$id, ['completed' => false])->assertOk();",
    "codeFile": "tests/Feature/TaskApiTest.php",
    "code": "<?php\nnamespace Tests\\Feature;\n\nuse App\\Models\\Task;\nuse App\\Models\\User;\nuse Illuminate\\Foundation\\Testing\\RefreshDatabase;\nuse Laravel\\Sanctum\\Sanctum;\nuse Tests\\TestCase;\n\nclass TaskApiTest extends TestCase\n{\n    use RefreshDatabase;\n\n    public function test_guest_cannot_list_tasks(): void\n    {\n        $this->getJson('/api/v1/tasks')->assertUnauthorized();\n    }\n\n    public function test_owner_can_create_update_and_delete(): void\n    {\n        $user = User::factory()->create();\n        Sanctum::actingAs($user);\n\n        $created = $this->postJson('/api/v1/tasks', [\n            'title' => '  Read  ',\n            'completed' => true,\n            'user_id' => 999,\n        ])->assertCreated()->assertJsonPath('data.title', 'Read');\n\n        $id = $created->json('data.id');\n        $this->assertDatabaseHas('tasks', ['id' => $id, 'user_id' => $user->id]);\n\n        $this->patchJson('/api/v1/tasks/'.$id, ['completed' => false])\n            ->assertOk()\n            ->assertJsonPath('data.completed', false)\n            ->assertJsonPath('data.title', 'Read');\n\n        $this->deleteJson('/api/v1/tasks/'.$id)->assertNoContent();\n        $this->assertDatabaseMissing('tasks', ['id' => $id]);\n    }\n\n    public function test_invalid_input_returns_field_errors(): void\n    {\n        Sanctum::actingAs(User::factory()->create());\n        $this->postJson('/api/v1/tasks', ['title' => ''])\n            ->assertUnprocessable()->assertJsonValidationErrors(['title']);\n    }\n\n    public function test_other_users_records_are_not_exposed(): void\n    {\n        $owner = User::factory()->create();\n        $task = new Task(['title' => 'Private']);\n        $task->user_id = $owner->id;\n        $task->save();\n\n        Sanctum::actingAs(User::factory()->create());\n        $this->getJson('/api/v1/tasks')->assertOk()->assertJsonCount(0, 'data');\n        $this->getJson('/api/v1/tasks/'.$task->id)->assertNotFound();\n        $this->patchJson('/api/v1/tasks/'.$task->id, ['title' => 'Changed'])\n            ->assertNotFound();\n        $this->deleteJson('/api/v1/tasks/'.$task->id)->assertNotFound();\n        $this->assertDatabaseHas('tasks', ['id' => $task->id, 'title' => 'Private']);\n    }\n}",
    "context": "First add all files from the complete TaskController lesson. Add HasApiTokens to User and save this test. Configure a separate test database in phpunit.xml or .env.testing, then run php artisan test --filter=TaskApiTest. RefreshDatabase resets database state for the tests.",
    "output": "Four tests verify guest rejection, create/update/delete behavior, title validation, and isolation between users.",
    "details": "Sanctum::actingAs supplies authentication without a login request, so these tests target task behavior rather than token issuance. assertJsonPath checks the serialized boolean type, while database assertions check ownership and persistence.",
    "pitfall": "Never point RefreshDatabase tests at a development or production database containing data you want to keep.",
    "exercise": "Add a test proving an incomplete PUT fails and a complete PUT updates both fields.",
    "source": "https://laravel.com/docs/13.x/http-tests",
    "keywords": [
      "test",
      "crud",
      "ownership",
      "422",
      "boolean",
      "sanctum"
    ],
    "compatibility": "Laravel 13.x with Sanctum and its supported PHP runtime. Each file block belongs at the indicated project path."
  }
]
