import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "id": "laravel-eloquent-create",
    "topic": "Eloquent Models",
    "title": "Save and query a model",
    "explanation": "Represent a database row as an Eloquent model and select which attributes can be mass assigned.",
    "syntax": "Note::create(['title' => 'Read a chapter']);",
    "code": "<?php\n// app/Models/Note.php\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n\nclass Note extends Model\n{\n    protected $fillable = ['title'];\n}\n\n// Run in php artisan tinker:\n// $note = App\\Models\\Note::create(['title' => 'Read a chapter']);\n// App\\Models\\Note::whereKey($note->id)->value('title');",
    "context": "First run the notes migration from this guide. Save this model, open php artisan tinker, and run the two statements in the comments.",
    "output": "A note is saved; the value query returns Read a chapter.",
    "details": "Eloquent maps Note to the notes table and manages timestamps. The query uses the new record ID so existing notes do not affect the result.",
    "pitfall": "Do not pass arbitrary request input to create; validate it and keep the fillable list narrow.",
    "exercise": "Find the created note by ID and update its title.",
    "source": "https://laravel.com/docs/13.x/eloquent",
    "keywords": [
      "eloquent",
      "model",
      "create",
      "query",
      "fillable"
    ],
    "compatibility": "Laravel 13.x application with its required PHP runtime and Composer dependencies. Run these examples in a Laravel project."
  }
]

