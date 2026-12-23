import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "id": "laravel-relationships-notebooks",
    "topic": "Relationships",
    "title": "Connect a notebook to its notes",
    "explanation": "Define both sides of a one-to-many relationship with a foreign key on the child table.",
    "syntax": "return $this->hasMany(Note::class);",
    "code": "<?php\n// app/Models/Notebook.php\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\nuse Illuminate\\Database\\Eloquent\\Relations\\HasMany;\n\nclass Notebook extends Model\n{\n    protected $fillable = ['name'];\n\n    public function notes(): HasMany\n    {\n        return $this->hasMany(Note::class);\n    }\n}\n\n// Add to the Note model:\n// public function notebook(): \\Illuminate\\Database\\Eloquent\\Relations\\BelongsTo\n// {\n//     return $this->belongsTo(Notebook::class);\n// }\n//\n// In Tinker:\n// $book = App\\Models\\Notebook::create(['name' => 'Reading']);\n// $book->notes()->create(['title' => 'Chapter one']);\n// $book->notes()->pluck('title');",
    "context": "Requires the Note model. First migrate a notebooks table with id, name, and timestamps, then add nullable notebook_id to notes using $table->foreignId('notebook_id')->nullable()->constrained(). Add the models and run the Tinker statements.",
    "output": "The new notebook owns one note; pluck returns a collection containing Chapter one.",
    "details": "Creating through notes() fills notebook_id automatically. Use Notebook::with('notes')->get() when reading several notebooks and their notes.",
    "pitfall": "The notebooks table must exist before adding its foreign key to notes.",
    "exercise": "Create a second note through the relationship and check the count.",
    "source": "https://laravel.com/docs/13.x/eloquent-relationships",
    "keywords": [
      "relationship",
      "hasMany",
      "belongsTo",
      "foreign key",
      "eager loading"
    ],
    "compatibility": "Laravel 13.x application with its required PHP runtime and Composer dependencies. Run these examples in a Laravel project."
  }
]

