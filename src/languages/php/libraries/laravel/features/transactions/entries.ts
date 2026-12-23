import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Transactions",
    "id": "laravel-transactions-atomic",
    "title": "Save related changes atomically",
    "explanation": "Commit multiple writes together or roll them all back if an exception occurs.",
    "syntax": "DB::transaction(function () { /* related writes */ });",
    "code": "<?php\n// Run the statements below in php artisan tinker (omit the PHP tag).\nuse App\\Models\\Notebook;\nuse Illuminate\\Support\\Facades\\DB;\n\n$book = DB::transaction(function () {\n    $book = Notebook::create(['name' => 'API study']);\n    $book->notes()->create(['title' => 'Learn transactions']);\n    return $book;\n});\n\n$book->notes()->count();",
    "context": "Complete the Notebook and Note relationship lesson and migrations, then run these statements in Tinker.",
    "output": "A notebook and its note are saved together; count returns 1.",
    "details": "An uncaught exception inside the callback rolls back both writes. Dispatch jobs after commit when they depend on these records.",
    "pitfall": "Avoid network calls inside a transaction; they can keep database locks open unnecessarily.",
    "exercise": "Throw an exception after creating the notebook and confirm no notebook is saved.",
    "source": "https://laravel.com/docs/13.x/database",
    "keywords": [
      "transaction",
      "atomic",
      "rollback",
      "commit"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

