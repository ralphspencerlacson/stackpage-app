import type { LaravelEntry } from '../../content'

export const entries: LaravelEntry[] = [
  {
    "topic": "Queues",
    "id": "laravel-queues-job",
    "title": "Dispatch work to a queue worker",
    "explanation": "Move background processing out of an API request using a queued job.",
    "syntax": "RecordNoteActivity::dispatch($noteId)->afterCommit();",
    "code": "<?php\n// app/Jobs/RecordNoteActivity.php\nnamespace App\\Jobs;\n\nuse Illuminate\\Contracts\\Queue\\ShouldQueue;\nuse Illuminate\\Foundation\\Queue\\Queueable;\nuse Illuminate\\Support\\Facades\\Log;\n\nclass RecordNoteActivity implements ShouldQueue\n{\n    use Queueable;\n\n    public int $tries = 3;\n\n    public function __construct(public int $noteId) {}\n\n    public function handle(): void\n    {\n        Log::info('Note activity recorded', ['note_id' => $this->noteId]);\n    }\n}\n\n// Tinker:\n// App\\Jobs\\RecordNoteActivity::dispatch(1)->afterCommit();",
    "context": "Set QUEUE_CONNECTION=database and migrate the jobs tables. Save this job, run php artisan queue:work in a terminal, and dispatch it from Tinker.",
    "output": "The worker processes the job and records the note ID in the configured log.",
    "details": "afterCommit delays dispatch until an active transaction commits. Configure retries and inspect failed jobs when work throws.",
    "pitfall": "Jobs may run more than once; make real side effects idempotent. The sync driver executes immediately rather than in a worker.",
    "exercise": "Dispatch a second note ID and inspect the worker output.",
    "source": "https://laravel.com/docs/13.x/queues",
    "keywords": [
      "queue",
      "job",
      "worker",
      "background",
      "retry"
    ],
    "compatibility": "Laravel 13.x API project with API routes enabled. Framework, database, and service setup are described in the run instructions."
  }
]

