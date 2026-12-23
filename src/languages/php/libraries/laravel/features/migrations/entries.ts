import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "id": "laravel-migrations-notes",
    "topic": "Migrations",
    "title": "Create a table with a reversible migration",
    "explanation": "Describe database schema changes in versioned PHP files.",
    "syntax": "Schema::create('notes', function (Blueprint $table) { $table->id(); $table->string('title'); $table->timestamps(); });",
    "code": "<?php\n// database/migrations/<timestamp>_create_notes_table.php\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration {\n    public function up(): void\n    {\n        Schema::create('notes', function (Blueprint $table) {\n            $table->id();\n            $table->string('title', 120);\n            $table->timestamps();\n        });\n    }\n\n    public function down(): void\n    {\n        Schema::dropIfExists('notes');\n    }\n};",
    "context": "In a local Laravel project with a configured database, run php artisan make:migration create_notes_table, replace the generated file with this code, then run php artisan migrate.",
    "output": "The database has a notes table with id, title, created_at, and updated_at columns.",
    "details": "up applies the change; down describes its reversal. A rollback of this migration drops the table and its data.",
    "pitfall": "Do not edit an already deployed migration to change existing installations; create another migration.",
    "exercise": "Create a new migration adding a nullable text body column.",
    "source": "https://laravel.com/docs/13.x/migrations",
    "keywords": [
      "migration",
      "schema",
      "database",
      "table"
    ],
    "compatibility": "Laravel 13.x application with its required PHP runtime and Composer dependencies. Run these examples in a Laravel project."
  }
]

