import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-branch-by-range',
    topic: 'Control Flow',
    title: 'Choose a message for a score',
    explanation: 'Use if, else if, and else to choose one action. Check the highest score first because only the first matching branch runs.',
    context: 'Run this whole example on its own in a plain modern browser console or Node.js; no setup is needed. Output shows only console.log lines, not console prompts or evaluation results.',
    code: `const score = 86;
if (score >= 90) { // if checks a condition; >= means at least.
  console.log('Excellent');
} else if (score >= 60) { // Try this condition only if the first was false.
  console.log('Pass');
} else { // Run this block if neither condition was true.
  console.log('Try again');
}`,
    output: 'Pass',
    pitfall: 'Checking score >= 60 first would label even a score of 95 as Pass. Keep the highest cutoff first, and use else if rather than separate if statements to choose just one message.',
    details: '1. score starts at 86. 2. 86 >= 90 is false, so the Excellent block is skipped. 3. 86 >= 60 is true, so the next block prints Pass. 4. The else block is skipped because a branch already matched. Each pair of braces { } groups the statements for one branch.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else',
  },
  {
    id: 'javascript-loop-values',
    topic: 'Control Flow',
    title: 'Skip a score and stop the loop',
    explanation: 'for...of reads each value in a list in order. In this example, -1 means a missing score to skip and 0 is a signal to stop reading scores.',
    context: 'Run this whole example on its own in a plain modern browser console or Node.js; no setup is needed. Output shows only console.log lines, not console prompts or evaluation results.',
    code: `const scores = [80, -1, 90, 0, 70]; // Square brackets create an array (a list).
for (const score of scores) { // Read one score on each turn of the loop.
  if (score === -1) {
    continue; // Skip the rest of this turn and move to the next score.
  }
  if (score === 0) {
    break; // Stop the whole loop.
  }
  console.log(score);
}`,
    output: '80\n90',
    pitfall: 'continue skips only the current turn; break stops all remaining turns. Here, 0 is a chosen stop signal, so this rule would not suit a list where 0 is a valid score.',
    details: '1. The loop reads 80, neither if condition matches, and it prints 80. 2. It reads -1; continue skips console.log. 3. It reads 90 and prints 90. 4. It reads 0; break ends the loop before logging. 5. The final score, 70, is never read. Use for...of, not for...in, to read array values.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of',
  },
]
